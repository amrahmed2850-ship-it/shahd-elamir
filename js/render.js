// قوالب الصفحات من غير أي DOM: build.mjs بيبني بيها ملفات HTML الجاهزة، وapp.js بياخد منها أجزاء السلة.
import { WHATSAPP, SECTIONS, CATEGORIES, MOODS, REVIEWS, PRODUCTS } from './data.js?v=2612240936';
import { num, money } from './order.js?v=2612240936';

export const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
export const img = (n, alt = '', extra = 'loading="lazy"') => `<img src="img/${n}.webp" alt="${esc(alt)}" ${extra}>`;
export const catOf = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));
export const sectionOf = Object.fromEntries(SECTIONS.map(s => [s.id, s]));
export const visible = PRODUCTS.filter(p => !p.hidden);
const inSection = id => visible.filter(p => catOf[p.cat].section === id);
export const productUrl = p => `product-${p.id}.html`;
export const catUrl = id => id ? `category-${id}.html` : 'category.html';
export const articleUrl = a => `article-${a.id}.html`;
export const gallery = p => [...new Set([...p.imgs, ...(p.options?.list.map(o => o.img).filter(Boolean) ?? [])])];

const fromPrice = p => (p.options?.list.some(o => o.price > p.price) ? 'من ' : '') + money(p.price);
// الجملة الإنجليزي في اسم المنتج بتنزل السطر كلها على بعضها
const cardName = p => `<bdi>${esc(p.name).replace(/[A-Za-z][A-Za-z ]+[A-Za-z]/, '<span class="en" dir="ltr">$&</span>')}</bdi>`;
const tall = p => catOf[p.cat].section === 'planners' ? '' : ' tall';
const card = p => `<li><a class="card" href="${productUrl(p)}">
  <span class="pic${tall(p)}">${img(p.imgs[0], p.name)}</span>
  <strong>${cardName(p)}</strong><span class="price${p.price == null ? ' ask' : ''}">${fromPrice(p)}</span></a></li>`;
// slide: على الموبايل بيبقى صف واحد بيتحرك يمين وشمال
const grid = (list, cols = 4, slide) => `<ul class="grid${slide ? ' slide' : ''}" style="--cols:${cols}">${list.map(card).join('')}</ul>`;
const catList = list => list.map(c => `<li><a href="${catUrl(c.id)}">${img('icons/category-' + c.id)}<span>${c.name}</span></a></li>`).join('');
// بانر القسم: banners/cat-<id>-desktop.jpg و -mobile.jpg
const catPic = (c, load) => `<source media="(max-width:700px)" srcset="banners/cat-${c.id}-mobile.jpg" width="1080" height="720"><img src="banners/cat-${c.id}-desktop.jpg" alt="${esc(c.alt)}" width="1920" height="600" ${load}>`;
// قسم فيه منتج أو اتنين: كارت عريض بصور أكتر ووصف، بدل صف نصه فاضي
const wide = (p, shots) => `<li><a class="card wide" href="${productUrl(p)}" style="--m:${shots.length + 1}">${shots.map((s, i) => `<span class="pic${tall(p)}">${img(s, i ? '' : p.name)}</span>`).join('')}
  <span class="about"><strong>${cardName(p)}</strong><span class="note">${esc(p.note)}</span><span class="price${p.price == null ? ' ask' : ''}">${fromPrice(p)}</span><span class="btn ghost">شوفي التفاصيل</span></span></a></li>`;
const shelf = list => list.length > 2 ? grid(list.slice(0, 8), 4, true)
  : `<ul class="grid few" style="--cols:${list.length}">${list.map(p => wide(p, p.wide ?? p.imgs.slice(0, list.length > 1 ? 1 : 3))).join('')}</ul>`;
// links: [اسم، رابط]
const crumbs = (links, here) => `<nav class="crumbs" aria-label="مكانك في المتجر"><ol><li><a href="index.html">الرئيسية</a></li>${
  links.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join('')}<li aria-current="page"><bdi>${esc(here)}</bdi></li></ol></nav>`;
const faq = (list, title = 'أسئلة بتتكرر') => list?.length ? `<section class="faq"><h2>${title}</h2>${list.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>` : '';
const articleCard = a => `<li><a class="card" href="${articleUrl(a)}"><span class="pic">${img(a.img, '')}</span><strong>${a.title}</strong><span class="note">${a.short}</span></a></li>`;
const articleGrid = (list, slide) => `<ul class="grid posts${slide ? ' slide' : ''}" style="--cols:3">${list.map(articleCard).join('')}</ul>`;

/* ---------- الرئيسية ---------- */
export function homeHtml(articles, copy) {
  const find = id => PRODUCTS.find(p => p.id === id), m0 = MOODS[0];
  const cta = `<a class="btn" href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent('رأيي في اللي اشتريته من Art With Shado: ')}" target="_blank" rel="noopener">ابعتي رأيك على واتساب</a>`;
  return `<section class="hero" aria-labelledby="hero-h" style="--bg:${m0.bg};--fg:${m0.ink};--hot:${m0.hot}">
  ${MOODS.map((m, i) => `<picture class="back${i ? '' : ' on'}"><source media="(max-width:900px)" srcset="img/hero/${m.art}-tall.webp"><img src="img/hero/${m.art}-wide.webp" alt="" ${i ? 'fetchpriority="low"' : ''}></picture>`).join('')}
  <h1 id="hero-h">خلّي حاجتك <em>شبهك</em></h1>
  <div class="stage" id="stage">${MOODS.map((m, j) => { const p = find(m.p); return `<a class="scene${j ? '' : ' on'}" href="${productUrl(p)}" ${j ? 'inert' : ''}><img class="art" src="img/hero/${m.art}.webp" alt="" ${j ? 'fetchpriority="low"' : ''}>${
    m.imgs.map((n, i) => img('s/' + n, i ? '' : p.name, `class="s${i}"`)).join('')}</a>`; }).join('')}</div>
  <div class="hero-side">
    <div class="moods" id="moods" role="group" aria-label="اختاري الستايل اللي شبهك">${MOODS.map((m, i) => `<button type="button" aria-label="${m.name}" aria-pressed="${!i}">${img('icons/mood-' + m.art, '', '')}</button>`).join('')}</div>
    <a class="btn" href="#cats">اتسوّقي</a>
  </div>
</section>
<section class="cats" aria-labelledby="cats-h"><h2 id="cats-h">بتدوّري على إيه؟</h2><ul id="cats">${catList(CATEGORIES)}</ul></section>
<div id="shop">${CATEGORIES.map(c => `<div class="band"><a class="banner" href="${catUrl(c.id)}"><picture>${catPic(c, 'loading="lazy"')}</picture></a></div>
  <section class="products" aria-labelledby="${c.id}-h">
  <div class="head"><h2 id="${c.id}-h">${c.name}</h2><a class="more" href="${catUrl(c.id)}">شوفي القسم كله</a></div>
  ${shelf(visible.filter(p => p.cat === c.id))}</section>`).join('')}
<section class="products" aria-labelledby="posts-h"><div class="head"><h2 id="posts-h">مقالات تفيدك</h2><a class="more" href="articles.html">كل المقالات</a></div>${articleGrid(articles.slice(0, 3), true)}
${faq(copy.faq)}</section></div>
<section class="reviews" id="reviews" aria-labelledby="rev-h">${REVIEWS.length
    ? `<h2 id="rev-h">آراء العملاء</h2><ul class="grid slide" style="--cols:3">${REVIEWS.map(r => { const p = find(r.p);
      return `<li class="bubble"><blockquote>${esc(r.text)}</blockquote><p><b>${esc(r.name)}</b>${p ? `<a href="${productUrl(p)}">${esc(p.name)}</a>` : ''}</p></li>`; }).join('')}</ul>${cta}`
    : `<div class="invite"><div class="bubble"><h2 id="rev-h">اطلبي واطمّني</h2><ul class="points">
      <li><b>بتشوفي جرابك الأول:</b> ببعتلك صورة التصميم على مقاس موبايلك، وأبدأ لما توافقي.</li>
      <li><b>السعر واضح من البداية:</b> بأكد معاكي السعر النهائي والشحن ومدة التنفيذ قبل ما أبدأ.</li>
      <li><b>لو فيه مشكلة، ليكي حق الاسترجاع:</b> كلّميني خلال ٧٢ ساعة من الاستلام لو القطعة فيها مشكلة أو عكس اللي اتفقنا عليه.</li></ul>
      <a class="btn" href="policy.html">تفاصيل الطلب والضمان</a></div></div>`}</section>`;
}

/* ---------- صفحة القسم: رئيسي أو فرعي، ومن غير id كل المنتجات ---------- */
export function categoryHtml(id, copy) {
  const cat = catOf[id], sec = sectionOf[cat?.section ?? id];
  const title = cat?.name ?? sec?.title ?? 'كل المنتجات';
  const list = cat ? visible.filter(p => p.cat === cat.id) : sec ? inSection(sec.id) : visible;
  const tabs = sec ? [{ id: sec.id, name: 'الكل' }, ...CATEGORIES.filter(c => c.section === sec.id)] : [{ id: '', name: 'الكل' }, ...SECTIONS.map(s => ({ id: s.id, name: s.title }))];
  // قسم فيه منتج أو اتنين بس: نكمّل الصفحة من نفس القسم الرئيسي
  const more = cat && list.length < 3 ? inSection(sec.id).filter(p => p.cat !== cat.id).slice(0, 4) : [];
  const here = cat?.id ?? sec?.id ?? '';
  const links = cat ? [[sec.title, catUrl(sec.id)]] : [];
  return { title, links, list, html: `<section class="products page">${crumbs(links, title)}${cat ? `<picture class="banner">${catPic(cat, 'fetchpriority="high"')}</picture>` : ''}
  <div class="head"><h1>${title}</h1><p>${copy.intro}</p></div>
  ${cat ? '' : `<nav class="chips" aria-label="أقسام فرعية">${tabs.map(t => `<a href="${catUrl(t.id)}" ${t.id === here ? 'aria-current="page"' : ''}>${t.name}</a>`).join('')}</nav>`}
  ${id === 'drawn' ? '<a class="btn own" href="product-custom-case.html">صمّمي جرابك</a>' : ''}${grid(list, list.length % 3 ? 4 : 3)}${more.length ? `<div class="head"><h2>ممكن يعجبك كمان</h2></div>${grid(more, 4, true)}` : ''}
  ${faq(copy.faq)}</section>
  <section class="cats" aria-labelledby="cats-h"><h2 id="cats-h">أقسام تانية</h2><ul>${catList(CATEGORIES.filter(c => c.id !== id))}</ul></section>` };
}

/* ---------- صفحة المنتج ---------- */
export function productHtml(p, copy) {
  const cat = catOf[p.cat], sec = sectionOf[cat.section], isCase = (p.asks ?? []).some(a => a.k === 'موديل الموبايل'), pics = gallery(p);
  const others = visible.filter(x => x !== p), related = [...others.filter(x => x.cat === p.cat), ...others.filter(x => x.cat !== p.cat && catOf[x.cat].section === sec.id)].slice(0, 4);
  const facts = [['القسم', `<a href="${catUrl(cat.id)}">${cat.name}</a>`],
    ...(p.options ? [[p.options.k, p.options.list.map(o => esc(o.name)).join('، ')]] : []),
    ...(copy.facts ?? []),
    ...(isCase ? [['المقاس', 'بيتظبط على مقاس موبايلك'], ['قبل التنفيذ', 'بتشوفي صورة التصميم الأول']] : []),
    ['الشحن ومدة التنفيذ', 'بيتأكدوا معاكي على واتساب']];
  const links = [[sec.title, catUrl(sec.id)], [cat.name, catUrl(cat.id)]];
  return { links, html: `<div class="product page">${crumbs(links, p.name)}
  <div class="gal"><div class="strip${tall(p)}" tabindex="0" role="group" aria-label="صور المنتج">${pics.map((g, i) => img(g, i ? `${p.name}، صورة ${num(i + 1)}` : copy.alt ?? p.name, i ? 'loading="lazy"' : 'fetchpriority="high"')).join('')}</div>
  ${pics.length > 1 ? `<div class="thumbs">${pics.map((g, i) => `<button type="button" data-to="${i}" aria-label="صورة ${num(i + 1)}">${img(g, '', '')}</button>`).join('')}</div>` : ''}</div>
  <div class="info"><form><h1><bdi>${esc(p.name)}</bdi></h1>
    <p class="price${p.price == null ? ' ask' : ''}" id="p-price">${money(p.price)}</p>${p.price == null ? '<p class="hint">ضيفي القطعة للسلة عادي، وأأكد معاكي سعرها على واتساب.</p>' : ''}
    ${p.options ? `<fieldset><legend>${p.options.k}</legend><div class="opts">${p.options.list.map((o, i) => `<label><input type="radio" name="opt" value="${esc(o.name)}" ${i ? '' : 'checked'} data-img="${o.img ? pics.indexOf(o.img) : ''}">${o.img ? img(o.img) : ''}<span>${esc(o.name)}${o.price ? `<small>${money(o.price)}</small>` : ''}</span></label>`).join('')}</div></fieldset>` : ''}
    ${(p.asks ?? []).map(a => `<label class="field"><span>${a.k}${a.req ? '' : ' <small>اختياري</small>'}</span>${a.long
      ? `<textarea name="${a.k}" rows="2" maxlength="300" placeholder="${a.ph}" ${a.req ? 'required' : ''}></textarea>`
      : `<input name="${a.k}" maxlength="80" placeholder="${a.ph}" ${a.req ? 'required' : ''}>`}</label>`).join('')}
    <div class="buy"><button class="btn" type="submit">ضيفي للسلة</button></div></form>
    <section class="desc"><h2>وصف المنتج</h2>${copy.about.map(t => `<p>${t}</p>`).join('')}
    <h3>${copy.head ?? 'هتلاقي فيه إيه'}</h3><ul class="points">${copy.points.map(t => `<li>${t}</li>`).join('')}</ul>
    <h3>التفاصيل</h3><dl>${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></section>
    ${faq(copy.faq)}</div></div>
  <section class="products" aria-labelledby="rel-h"><div class="head"><h2 id="rel-h">ممكن يعجبك كمان</h2><a class="more" href="${catUrl(sec.id)}">شوفي القسم كله</a></div>${grid(related, 4, true)}</section>` };
}

/* ---------- المقالات ---------- */
export const articlesHtml = list => `<section class="products page">${crumbs([], 'مقالات')}
  <div class="head"><h1>مقالات تفيدك</h1><p>أفكار هدايا، ونصايح لاختيار الجراب والبلانر والعناية بيهم.</p></div>${articleGrid(list)}</section>`;

export function articleHtml(a, list) {
  const picks = a.products.map(id => PRODUCTS.find(p => p.id === id)), rest = list.filter(x => x !== a).slice(0, 3);
  return `<article class="page post">${crumbs([['مقالات', 'articles.html']], a.title)}
  <h1>${a.title}</h1><p class="meta"><span>Art With Shado</span> <time datetime="${a.date}">${new Date(a.date).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}</time></p>
  ${img(a.img, a.alt, 'class="cover" fetchpriority="high"')}
  <p class="lead">${a.lead}</p>${a.body}${faq(a.faq)}</article>
  <section class="products" aria-labelledby="pick-h"><div class="head"><h2 id="pick-h">من المتجر</h2><a class="more" href="category.html">كل المنتجات</a></div>${grid(picks, 4, true)}
  <div class="head"><h2>اقري كمان</h2></div>${articleGrid(rest, true)}</section>`;
}
