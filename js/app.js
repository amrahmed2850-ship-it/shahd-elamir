import { WHATSAPP, SECTIONS, CATEGORIES, MOODS, REVIEWS, PRODUCTS } from './data.js?v=2612240217';
import { num, money, priceOf, add, summary, message } from './order.js?v=2612240217';

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const img = (n, alt = '', extra = 'loading="lazy"') => `<img src="img/${n}.webp" alt="${esc(alt)}" ${extra}>`;
const X = '<button class="x" type="button" data-close aria-label="إغلاق"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
const cDlg = $('#cart'), main = $('#main');

const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* التصفح الخاص: السلة بتفضل لحد ما الصفحة تتقفل */ } };
let cart = read('shado-cart', []);
if (!Array.isArray(cart)) cart = [];
let who = read('shado-who', {});

/* ---------- أجزاء مشتركة بين الصفحات ---------- */
const catOf = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));
const sectionOf = Object.fromEntries(SECTIONS.map(s => [s.id, s]));
const visible = PRODUCTS.filter(p => !p.hidden);
const inSection = id => visible.filter(p => catOf[p.cat].section === id);
const productUrl = p => 'product.html?p=' + p.id;
const catUrl = id => 'category.html' + (id ? '?c=' + id : '');

const fromPrice = p => (p.options?.list.some(o => o.price > p.price) ? 'من ' : '') + money(p.price);
// الجملة الإنجليزي في اسم المنتج بتنزل السطر كلها على بعضها
const cardName = p => `<bdi>${esc(p.name).replace(/[A-Za-z][A-Za-z ]+[A-Za-z]/, '<span class="en" dir="ltr">$&</span>')}</bdi>`;
const card = p => `<li><a class="card" href="${productUrl(p)}">
  <span class="pic${catOf[p.cat].section === 'planners' ? '' : ' tall'}">${img(p.imgs[0], p.name)}</span>
  <strong>${cardName(p)}</strong><span class="price${p.price == null ? ' ask' : ''}">${fromPrice(p)}</span></a></li>`;
// slide: على الموبايل بيبقى صف واحد بيتحرك يمين وشمال
const grid = (list, cols = 4, slide) => `<ul class="grid${slide ? ' slide' : ''}" style="--cols:${cols}">${list.map(card).join('')}</ul>`;
const catList = list => list.map(c => `<li><a href="${catUrl(c.id)}">${img('icons/category-' + c.id)}<span>${c.name}</span></a></li>`).join('');
// بانر القسم: banners/cat-<id>-desktop.jpg و -mobile.jpg
const catPic = (c, load) => `<source media="(max-width:700px)" srcset="banners/cat-${c.id}-mobile.jpg" width="1080" height="720"><img src="banners/cat-${c.id}-desktop.jpg" alt="${esc(c.alt)}" width="1920" height="600" ${load}>`;
// قسم فيه منتج أو اتنين: كارت عريض بصور أكتر ووصف، بدل صف نصه فاضي
const wide = (p, shots) => `<li><a class="card wide" href="${productUrl(p)}" style="--m:${shots.length + 1}">${shots.map((s, i) => `<span class="pic${catOf[p.cat].section === 'planners' ? '' : ' tall'}">${img(s, i ? '' : p.name)}</span>`).join('')}
  <span class="about"><strong>${cardName(p)}</strong><span class="note">${esc(p.note)}</span><span class="price${p.price == null ? ' ask' : ''}">${fromPrice(p)}</span><span class="btn ghost">شوفي التفاصيل</span></span></a></li>`;
const shelf = list => list.length > 2 ? grid(list.slice(0, 8), 4, true)
  : `<ul class="grid few" style="--cols:${list.length}">${list.map(p => wide(p, p.wide ?? p.imgs.slice(0, list.length > 1 ? 1 : 3))).join('')}</ul>`;
const crumbs = (links, here) => `<nav class="crumbs" aria-label="مكانك في المتجر"><ol><li><a href="index.html">الرئيسية</a></li>${
  links.map(l => `<li><a href="${catUrl(l.id)}">${l.title ?? l.name}</a></li>`).join('')}<li aria-current="page"><bdi>${esc(here)}</bdi></li></ol></nav>`;
document.querySelectorAll('.wa').forEach(a => { a.href = `https://wa.me/${WHATSAPP}`; });

/* ---------- الرئيسية: بانر كل قسم وتحته منتجاته (٤ على الشاشة الكبيرة، ولحد ٨ في سلايد الموبايل) ---------- */
function heroStage() {
  const stage = $('#stage'), hero = $('.hero'), find = id => PRODUCTS.find(p => p.id === id);
  stage.innerHTML = MOODS.map((m, j) => { const p = find(m.p); return `<a class="scene" href="${productUrl(p)}"><img class="art" src="img/hero/${m.art}.webp" alt="" ${j ? 'fetchpriority="low"' : ''}>${
    m.imgs.map((n, i) => img('s/' + n, i ? '' : p.name, `class="s${i}"`)).join('')}</a>`; }).join('');
  // خلفية بعرض الهيرو: -wide للكمبيوتر و-tall للموبايل
  hero.insertAdjacentHTML('afterbegin', MOODS.map((m, i) => `<picture class="back"><source media="(max-width:900px)" srcset="img/hero/${m.art}-tall.webp"><img src="img/hero/${m.art}-wide.webp" alt="" ${i ? 'fetchpriority="low"' : ''}></picture>`).join(''));
  $('#moods').innerHTML = MOODS.map(m => `<button type="button" aria-label="${m.name}">${img('icons/mood-' + m.art, '', '')}</button>`).join('');
  const scenes = [...stage.children], backs = [...hero.querySelectorAll('.back')], buttons = [...$('#moods').children];
  let now = 0;
  const show = i => {
    now = i; hero.style.setProperty('--bg', MOODS[i].bg); hero.style.setProperty('--fg', MOODS[i].ink); hero.style.setProperty('--hot', MOODS[i].hot);
    backs.forEach((s, j) => s.classList.toggle('on', i === j));
    scenes.forEach((s, j) => { s.classList.toggle('on', i === j); s.inert = i !== j; });
    buttons.forEach((b, j) => b.setAttribute('aria-pressed', i === j));
  };
  show(0);
  // بيتغيّر لوحده لحد أول لمسة، وبيقف لو الماوس عليه أو الصفحة مش ظاهرة
  const timer = matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : setInterval(() => {
    if (!document.hidden && !hero.matches(':hover') && scrollY < hero.offsetHeight) show((now + 1) % MOODS.length);
  }, 4500);
  const stop = () => clearInterval(timer);
  hero.addEventListener('pointerdown', stop); hero.addEventListener('focusin', stop);
  buttons.forEach((b, i) => { b.onclick = () => { stop(); show(i); }; });
}

function reviews() {
  const link = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('رأيي في اللي اشتريته من Art With Shado: ')}`;
  const cta = `<a class="btn" href="${link}" target="_blank" rel="noopener">ابعتي رأيك على واتساب</a>`;
  $('#reviews').innerHTML = REVIEWS.length
    ? `<h2 id="rev-h">آراء العملاء</h2><ul class="grid slide" style="--cols:3">${REVIEWS.map(r => { const p = PRODUCTS.find(x => x.id === r.p);
      return `<li class="bubble"><blockquote>${esc(r.text)}</blockquote><p><b>${esc(r.name)}</b>${p ? `<a href="${productUrl(p)}">${esc(p.name)}</a>` : ''}</p></li>`; }).join('')}</ul>${cta}`
    : `<div class="invite"><div class="bubble"><h2 id="rev-h">آراء العملاء</h2><p>اشتريتي من Art With Shado؟ ابعتيلي رأيك أو صورة القطعة معاكي، وأنزّلها هنا باسمك.</p>${cta}</div></div>`;
}

function homePage() {
  heroStage(); reviews();
  $('#cats').innerHTML = catList(CATEGORIES);
  $('#shop').innerHTML = CATEGORIES.map(c => `<div class="band"><a class="banner" href="${catUrl(c.id)}" data-banner="${c.id}"><picture>${catPic(c, 'loading="lazy"')}</picture></a></div>
  <section class="products" aria-labelledby="${c.id}-h">
  <div class="head"><h2 id="${c.id}-h">${c.name}</h2><a class="more" href="${catUrl(c.id)}">شوفي القسم كله</a></div>
  ${shelf(visible.filter(p => p.cat === c.id))}</section>`).join('');
}

/* ---------- صفحة القسم: ?c= قسم رئيسي أو فرعي، ومن غيره كل المنتجات ---------- */
function categoryPage(id) {
  const cat = catOf[id], sec = sectionOf[cat?.section ?? id];
  const title = cat?.name ?? sec?.title ?? 'كل المنتجات';
  const list = cat ? visible.filter(p => p.cat === cat.id) : sec ? inSection(sec.id) : visible;
  const tabs = sec ? [{ id: sec.id, name: 'الكل' }, ...CATEGORIES.filter(c => c.section === sec.id)] : [{ id: '', name: 'الكل' }, ...SECTIONS.map(s => ({ id: s.id, name: s.title }))];
  // قسم فيه منتج أو اتنين بس: نكمّل الصفحة من نفس القسم الرئيسي
  const more = cat && list.length < 3 ? inSection(sec.id).filter(p => p.cat !== cat.id).slice(0, 4) : [];
  const here = cat?.id ?? sec?.id ?? '';
  document.title = title + ' | Art With Shado';
  main.innerHTML = `<section class="products page">${crumbs(cat ? [sec] : [], title)}${cat ? `<picture class="banner">${catPic(cat, 'fetchpriority="high"')}</picture>` : ''}
  <div class="head"><h1>${title}</h1>${sec && !cat ? `<p>${sec.sub}</p>` : ''}</div>
  ${cat ? '' : `<nav class="chips" aria-label="أقسام فرعية">${tabs.map(t => `<a href="${catUrl(t.id)}" ${t.id === here ? 'aria-current="page"' : ''}>${t.name}</a>`).join('')}</nav>`}
  ${id === 'drawn' ? '<a class="btn own" href="product.html?p=custom-case">صمّمي جرابك</a>' : ''}${grid(list, list.length % 3 ? 4 : 3)}${more.length ? `<div class="head"><h2>ممكن يعجبك كمان</h2></div>${grid(more, 4, true)}` : ''}</section>
  <section class="cats" aria-labelledby="cats-h"><h2 id="cats-h">أقسام تانية</h2><ul>${catList(CATEGORIES.filter(c => c.id !== id))}</ul></section>`;
}

/* ---------- صفحة المنتج ---------- */
function productPage(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) {
    main.innerHTML = '<section class="products page"><div class="head"><h1>المنتج ده مش موجود</h1><p>ممكن يكون الرابط قديم أو ناقص.</p></div><a class="btn" href="category.html">شوفي كل المنتجات</a></section>';
    return;
  }
  const cat = catOf[p.cat], sec = sectionOf[cat.section], isCase = (p.asks ?? []).some(a => a.k === 'موديل الموبايل');
  const gallery = [...new Set([...p.imgs, ...(p.options?.list.map(o => o.img).filter(Boolean) ?? [])])];
  const others = visible.filter(x => x !== p), related = [...others.filter(x => x.cat === p.cat), ...others.filter(x => x.cat !== p.cat && catOf[x.cat].section === sec.id)].slice(0, 4);
  const facts = [['القسم', `<a href="${catUrl(cat.id)}">${cat.name}</a>`],
    ...(p.options ? [[p.options.k, p.options.list.map(o => esc(o.name)).join('، ')]] : []),
    ...(isCase ? [['المقاس', 'بيتظبط على مقاس موبايلك'], ['قبل التنفيذ', 'بتشوفي صورة التصميم الأول']] : []),
    ['الشحن ومدة التنفيذ', 'بيتأكدوا معاكي على واتساب']];
  document.title = p.name + ' | Art With Shado';
  main.innerHTML = `<div class="product page">${crumbs([sec, cat], p.name)}
  <div class="gal"><div class="strip${sec.id === 'planners' ? '' : ' tall'}" tabindex="0" role="group" aria-label="صور المنتج">${gallery.map((g, i) => img(g, `${p.name}، صورة ${num(i + 1)}`, i ? 'loading="lazy"' : '')).join('')}</div>
  ${gallery.length > 1 ? `<div class="thumbs">${gallery.map((g, i) => `<button type="button" data-to="${i}" aria-label="صورة ${num(i + 1)}">${img(g, '', '')}</button>`).join('')}</div>` : ''}</div>
  <div class="info"><form><h1><bdi>${esc(p.name)}</bdi></h1>
    <p class="price${p.price == null ? ' ask' : ''}" id="p-price">${money(p.price)}</p>${p.price == null ? '<p class="hint">ضيفي القطعة للسلة عادي، وأأكد معاكي سعرها على واتساب.</p>' : ''}
    ${p.options ? `<fieldset><legend>${p.options.k}</legend><div class="opts">${p.options.list.map((o, i) => `<label><input type="radio" name="opt" value="${esc(o.name)}" ${i ? '' : 'checked'} data-img="${o.img ? gallery.indexOf(o.img) : ''}">${o.img ? img(o.img) : ''}<span>${esc(o.name)}${o.price ? `<small>${money(o.price)}</small>` : ''}</span></label>`).join('')}</div></fieldset>` : ''}
    ${(p.asks ?? []).map(a => `<label class="field"><span>${a.k}${a.req ? '' : ' <small>اختياري</small>'}</span>${a.long
      ? `<textarea name="${a.k}" rows="2" maxlength="300" placeholder="${a.ph}" ${a.req ? 'required' : ''}></textarea>`
      : `<input name="${a.k}" maxlength="80" placeholder="${a.ph}" ${a.req ? 'required' : ''}>`}</label>`).join('')}
    <div class="buy"><button class="btn" type="submit">ضيفي للسلة</button></div></form>
    <section class="desc"><h2>وصف المنتج</h2><p>${esc(p.note)}</p><dl>${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></section></div></div>
  <section class="products" aria-labelledby="rel-h"><div class="head"><h2 id="rel-h">ممكن يعجبك كمان</h2><a class="more" href="${catUrl(sec.id)}">شوفي القسم كله</a></div>${grid(related, 4, true)}</section>`;

  const strip = $('.strip'), thumbs = [...document.querySelectorAll('[data-to]')];
  const go = i => strip.scrollTo({ left: -i * strip.clientWidth, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  thumbs.forEach((t, i) => { t.onclick = () => go(i); });
  const mark = () => { const i = Math.round(Math.abs(strip.scrollLeft) / strip.clientWidth); thumbs.forEach((t, j) => t.setAttribute('aria-current', i === j)); };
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

const q = new URLSearchParams(location.search), file = location.pathname.split('/').pop();
if (file.startsWith('category')) categoryPage(q.get('c')); else if (file.startsWith('product')) productPage(q.get('p')); else if (!file.startsWith('policy')) homePage();
saveCart(); route();
