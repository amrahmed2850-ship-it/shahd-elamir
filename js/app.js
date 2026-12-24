import { MOODS, WHATSAPP, PRODUCTS } from './data.js?v=2612241446';
import { num, money, priceOf, add, summary, message } from './order.js?v=2612241446';
import { esc, img, productUrl, catUrl } from './render.js?v=2612241446';

const $ = s => document.querySelector(s);
const X = '<button class="x" type="button" data-close aria-label="إغلاق"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
const cDlg = $('#cart');

const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* التصفح الخاص: السلة بتفضل لحد ما الصفحة تتقفل */ } };
let cart = read('shado-cart', []);
if (!Array.isArray(cart)) cart = [];
let who = read('shado-who', {});

/* ---------- الهيرو: لون وزخارف ومنتجات بيتبدّلوا مع الستايل ---------- */
function heroStage() {
  const stage = $('#stage'), hero = $('.hero');
  const scenes = [...stage.children], backs = [...hero.querySelectorAll('.back')], buttons = [...$('#moods').children];
  let now = 0;
  const show = i => {
    now = i; hero.style.setProperty('--bg', MOODS[i].bg); hero.style.setProperty('--fg', MOODS[i].ink); hero.style.setProperty('--hot', MOODS[i].hot);
    backs.forEach((s, j) => s.classList.toggle('on', i === j));
    scenes.forEach((s, j) => { s.classList.toggle('on', i === j); s.inert = i !== j; });
    buttons.forEach((b, j) => b.setAttribute('aria-pressed', i === j));
  };
  // بيتغيّر لوحده لحد أول لمسة، وبيقف لو الماوس عليه أو الصفحة مش ظاهرة
  const timer = matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : setInterval(() => {
    if (!document.hidden && !hero.matches(':hover') && scrollY < hero.offsetHeight) show((now + 1) % MOODS.length);
  }, 4500);
  const stop = () => clearInterval(timer);
  hero.addEventListener('pointerdown', stop); hero.addEventListener('focusin', stop);
  buttons.forEach((b, i) => { b.onclick = () => { stop(); show(i); }; });
}

/* ---------- صفحة المنتج ---------- */
function productPage(p) {
  const strip = $('.strip'), thumbs = [...document.querySelectorAll('[data-to]')];
  const behavior = matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', go = i => strip.scrollTo({ left: -i * strip.clientWidth, behavior });
  thumbs.forEach((t, i) => { t.onclick = () => go(i); });
  let at = -1;
  const mark = () => {
    const i = Math.round(Math.abs(strip.scrollLeft) / strip.clientWidth); if (i === at) return;
    at = i; thumbs.forEach((t, j) => t.setAttribute('aria-current', i === j));
    // الصورة المصغّرة بتاعة اللي ظاهر تفضل باينة لو الصور كتير
    const t = thumbs[i], box = t?.parentElement; if (!box) return;
    const a = t.getBoundingClientRect(), b = box.getBoundingClientRect(); box.scrollBy({ left: a.left + a.width / 2 - b.left - b.width / 2, behavior });
  };
  strip.onscroll = mark; mark();
  const form = $('.info form');
  arabicErrors(form);
  form.onchange = e => {
    if (e.target.name !== 'opt') return;
    $('#p-price').textContent = money(priceOf(p, e.target.value));
    if (e.target.dataset.img) go(+e.target.dataset.img);
  };
  form.onsubmit = e => {
    e.preventDefault();
    const f = new FormData(form), asks = {};
    for (const a of p.asks ?? []) { const v = f.get(a.k).trim(); if (v) asks[a.k] = v; }
    const blank = (p.asks ?? []).find(a => a.req && !asks[a.k]);
    if (blank) { form.elements[blank.k].value = ''; form.reportValidity(); return; }
    cart = add(cart, { id: p.id, opt: f.get('opt'), asks, qty: 1 });
    saveCart(); open('#cart');
  };
}

// رسايل الخطأ بالعربي بدل لغة المتصفح
function arabicErrors(form) {
  form.addEventListener('invalid', e => { const t = e.target; t.setCustomValidity(t.validity.valueMissing ? 'اكتبي الخانة دي الأول' : t.title); }, true);
  form.addEventListener('input', e => e.target.setCustomValidity(''));
}

/* ---------- السلة ---------- */
function saveCart() {
  write('shado-cart', cart);
  const n = summary(cart, PRODUCTS).count, c = $('#count');
  c.hidden = !n; c.textContent = num(n);
}
function openCart() {
  const s = summary(cart, PRODUCTS);
  const f = (k, ph, type = 'text', req = true, auto = '') => `<label class="field"><span>${k}${req ? '' : ' <small>اختياري</small>'}</span><input name="${k}" type="${type}" value="${esc(who[k] ?? '')}" placeholder="${ph}" maxlength="200" autocomplete="${auto}" ${type === 'tel' ? 'inputmode="tel" pattern="[+0-9٠-٩ \\-]{8,20}" title="اكتبي رقم موبايل صحيح"' : ''} ${req ? 'required' : ''}></label>`;
  cDlg.innerHTML = `${X}<h2 id="cart-h">السلة</h2>
  ${!s.lines.length ? '<p>السلة لسه فاضية. اختاري حاجة تشبهك وضيفيها هنا.</p><button class="btn" type="button" data-close>ارجعي للمنتجات</button>' : `
  <ul class="lines">${s.lines.map((l, i) => `<li>${img(l.p.options?.list.find(o => o.name === l.opt)?.img ?? l.p.imgs[0], '', '')}
    <div><strong><a href="${productUrl(l.p)}"><bdi>${esc(l.p.name)}</bdi></a></strong>${[l.opt, ...Object.values(l.asks)].filter(Boolean).map(v => `<small><bdi>${esc(v)}</bdi></small>`).join('')}
    <span class="price${l.price == null ? ' ask' : ''}">${money(l.price == null ? null : l.price * l.qty)}</span>
    <div class="qty"><button type="button" data-q="1" data-i="${i}" aria-label="زوّدي ${esc(l.p.name)}">+</button><span>${num(l.qty)}</span><button type="button" data-q="-1" data-i="${i}" aria-label="قللي ${esc(l.p.name)}" ${l.qty > 1 ? '' : 'disabled'}>−</button>
    <button class="rm" type="button" data-q="${-l.qty}" data-i="${i}" aria-label="شيلي ${esc(l.p.name)} من السلة">شيليها</button></div></div></li>`).join('')}</ul>
  <form><div><h3>بيانات التوصيل</h3><p class="hint">هيفتحلك واتساب والرسالة مكتوبة جاهزة، راجعيها وابعتيها.</p></div>${f('الاسم', 'اسمك', 'text', true, 'name')}${f('الموبايل', '01xxxxxxxxx', 'tel', true, 'tel')}${f('العنوان', 'المحافظة، المنطقة، الشارع', 'text', true, 'street-address')}${f('ملاحظات', 'هدية؟ مستعجلة؟ اكتبيلي', 'text', false)}
  <div class="buy"><p>${s.total && s.open ? 'مجموع القطع اللي سعرها معروف' : 'المجموع'} <b>${s.total ? money(s.total) : 'على واتساب'}</b><small>${s.open ? `الشحن وسعر ${s.total ? 'باقي ' : ''}القطع بيتأكدوا على واتساب.` : 'الشحن بيتأكد على واتساب.'}</small></p>
  <button class="btn" type="submit">ابعتي الطلب على واتساب</button></div></form>`}`;
  cDlg.querySelectorAll('[data-q]').forEach(b => { b.onclick = () => {
    const line = s.lines[+b.dataset.i], real = cart.find(l => l.id === line.id && l.opt === line.opt && JSON.stringify(l.asks) === JSON.stringify(line.asks));
    real.qty += +b.dataset.q; cart = cart.filter(l => l.qty > 0); saveCart(); openCart();
    // السلة بتترسم من جديد، فنرجّع الفوكس لنفس الزرار
    (cDlg.querySelector(`[data-q="${b.dataset.q}"][data-i="${b.dataset.i}"]:enabled`) ?? cDlg.querySelector('[data-close]')).focus();
  }; });
  const form = cDlg.querySelector('form');
  if (form) {
    arabicErrors(form);
    form.oninput = () => { who = Object.fromEntries(new FormData(form)); write('shado-who', who); };
    form.onsubmit = e => {
      e.preventDefault();
      who = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()]));
      // السلة بتفضل زي ما هي: مفيش طريقة نعرف بيها إن الرسالة اتبعتت فعلًا
      window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message(s, who))}`, '_blank', 'noopener');
    };
  }
  if (!cDlg.open) cDlg.showModal();
}

/* ---------- زر الرجوع في الموبايل بيقفل السلة ---------- */
function route() {
  if (location.hash === '#cart') openCart(); else if (cDlg.open) cDlg.close();
}
function close() {
  if (history.state?.in) history.back();
  else { history.replaceState(null, '', location.pathname + location.search); route(); }
}
const open = hash => { history.pushState({ in: 1 }, '', hash); route(); };

document.addEventListener('click', e => {
  if (e.target.closest('[data-cart]')) open('#cart');
  else if (e.target.closest('[data-close]') || e.target === cDlg) close();
});
cDlg.addEventListener('cancel', e => { e.preventDefault(); close(); });
addEventListener('popstate', route);
// الرجوع لصفحة محفوظة في الذاكرة: السلة ممكن تكون اتغيّرت في صفحة تانية
addEventListener('pageshow', e => { if (e.persisted) { cart = read('shado-cart', []); saveCart(); route(); } });

// روابط قديمة: product.html?p= و category.html?c=
const q = new URLSearchParams(location.search), old = q.get('p') ? productUrl({ id: q.get('p') }) : q.get('c') && catUrl(q.get('c'));
if (old && /^[\w-]+\.html$/.test(old)) location.replace(old);
const product = PRODUCTS.find(p => p.id === $('#main').dataset.p);
if ($('#stage')) heroStage(); else if (product) productPage(product);
saveCart(); route();
