// منطق السلة من غير أي HTML عشان check.mjs يقدر يختبره.
export const num = n => Number(n).toLocaleString('ar-EG');
export const money = n => n == null ? 'السعر على واتساب' : `${num(n)} جنيه`;
export const priceOf = (p, opt) => p.options?.list.find(o => o.name === opt)?.price ?? p.price;

export function add(cart, line) {
  const same = cart.find(l => l.id === line.id && l.opt === line.opt && JSON.stringify(l.asks) === JSON.stringify(line.asks));
  if (same) { same.qty += line.qty; return cart; }
  return [...cart, line];
}

/** السعر بيتجاب من المنتج نفسه كل مرة، فالسلة المحفوظة عمرها ما تعرض سعر قديم. */
export function summary(cart, products) {
  const lines = cart.flatMap(l => {
    const p = products.find(x => x.id === l.id);
    // اختيار اسمه اتغيّر أو اتشال: ما يتبعتش في الطلب باسم قديم
    return p && (!p.options || p.options.list.some(o => o.name === l.opt)) ? [{ ...l, p, price: priceOf(p, l.opt) }] : [];
  });
  return {
    lines,
    count: lines.reduce((s, l) => s + l.qty, 0),
    total: lines.reduce((s, l) => s + (l.price ?? 0) * l.qty, 0),
    open: lines.some(l => l.price == null),
  };
}

export function message(sum, who) {
  const out = ['أهلًا شهد 🎀 عايزة أطلب من المتجر:', ''];
  sum.lines.forEach((l, i) => {
    out.push(`${i + 1}) ${l.p.name} × ${l.qty}، ${l.price == null ? 'السعر على واتساب' : `${l.price * l.qty} جنيه`}`);
    if (l.opt) out.push(`   ${l.p.options.k}: ${l.opt}`);
    for (const [k, v] of Object.entries(l.asks)) out.push(`   ${k}: ${v}`);
  });
  out.push('');
  if (sum.total) out.push(`${sum.open ? 'مجموع القطع اللي سعرها معروف' : 'المجموع'}: ${sum.total} جنيه (من غير الشحن)`, '');
  for (const [k, v] of Object.entries(who)) if (v) out.push(`${k}: ${v}`);
  return out.join('\n');
}
