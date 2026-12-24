// كل حاجة بتتغيّر في المتجر موجودة هنا: المنتجات والأسعار والبانرات.
// الأسعار من موقع العميلة الحالي (آخر تحديث عندها ٧ ديسمبر ٢٠٢٦). price: null يعني السعر على واتساب.
// رابط المتجر النهائي. لو اتنقل على دومين خاص، غيّريه هنا بس وشغّلي node build.mjs.
export const SITE = 'https://amrahmed2850-ship-it.github.io/shahd-elamir/';
// false: جوجل ما يعرضش المتجر. true: يعرضه (بعد موافقة العميلة).
export const INDEX = false;
export const WHATSAPP = '201288503825';

const PHONE = { k: 'موديل الموبايل', ph: 'مثلًا: Samsung A36', req: true };
const IDEA = { k: 'فكرتك', ph: 'رسمة، اسم، لون… اكتبي اللي في دماغك', long: true };

export const SECTIONS = [
  { id: 'planners', title: 'مخططات ونوت بوك ٢٠٢٧', sub: 'أغلفة مرسومة وصفحات بالعربي لسنة جديدة على مزاجك.', cols: 3 },
  { id: 'cases', title: 'جرابات موبايل', sub: 'كولاج بورد مجفف، نقشات سجاد، ورسومات مطبوعة. كل جراب بيتعمل على مقاس موبايلك.', cols: 4 },
  { id: 'custom', title: 'على ذوقك', sub: 'رسومات كيوت تتعدّل زي ما تحبي، وشارمز وستيكرز تكمّل الشكل.', cols: 3 },
];

// alt: الكلام المكتوب على بانر القسم (banners/cat-<id>-*.jpg)، غيّريه لو غيّرتي التصميم.
// الأيقونة: img/icons/category-<id>.webp
export const CATEGORIES = [
  { id: 'planner', section: 'planners', name: 'مخططات',
    alt: 'سنة جديدة على مزاجك: مخططات ٢٠٢٧ بأغلفة مرسومة وصفحات بالعربي' },
  { id: 'notebook', section: 'planners', name: 'نوت بوك',
    alt: 'لكل يوم صفحة: نوت بوك ودفاتر بسلك، واسمك على الغلاف لو تحبي' },
  { id: 'collage', section: 'cases', name: 'جرابات كولاج',
    alt: 'كولاج على موبايلك: ورد مجفف وفراشات وستيكرز تحت طبقة شفافة' },
  { id: 'rug', section: 'cases', name: 'جرابات سجاد',
    alt: 'السجادة بقت جراب: نقشات سجاد فارسي، بالقطة أو بالحصان أو سادة' },
  { id: 'print', section: 'cases', name: 'جرابات مطبوعة',
    alt: 'نقشة تليق عليكي: ليوبارد وردي وتوليب أبيض، مطبوعين على مقاس موبايلك' },
  { id: 'drawn', section: 'custom', name: 'رسومات مخصوصة',
    alt: 'قولي الفكرة وأنا أرسمها، وبتشوفي التصميم قبل التنفيذ' },
  { id: 'charm', section: 'custom', name: 'شارمز',
    alt: 'دلّعي موبايلك: خرز لامع ونجوم وفيونكات، للجراب أو المفتاح' },
  { id: 'sticker', section: 'custom', name: 'ستيكرز',
    alt: 'قصّي ولزّقي: ورقة ستيكرز للمخطط أو للابتوب' },
];

// ستايلات الهيرو: art من img/hero/، و imgs من img/s/ (الأولى في النص). bg لون الخلفية و ink لون الكلام.
export const MOODS = [
  { name: 'فان جوخ', p: 'gogh-planner', art: 'gogh', imgs: ['planner', 'planner-3', 'planner-2'], bg: '#ffc01e', ink: '#7d1638', hot: '#011257' },
  { name: 'كولاج', p: 'case-selfie', art: 'collage', imgs: ['selfie', 'collage', 'collage-2'], bg: '#00625e', ink: '#ffffff', hot: '#ffdd97' },
  { name: 'سجاد', p: 'case-horse', art: 'rug', imgs: ['horse', 'rug-cat', 'rug'], bg: '#061228', ink: '#ffffff', hot: '#ffdc8a' },
  { name: 'كيوت', p: 'case-cherries', art: 'cherries', imgs: ['cherries', 'strawberry', 'teddy'], bg: '#a01428', ink: '#ffffff', hot: '#ffe5d6' },
  { name: 'ليوبارد', p: 'case-leopard', art: 'leopard', imgs: ['leopard', 'tulip'], bg: '#420016', ink: '#ffffff', hot: '#ffb3cb' },
];

// آراء حقيقية بس، بإذن صاحبتها. مثال: { name: 'الاسم', text: 'الرأي', p: 'case-tulip' } و p اختياري.
// طول ما القايمة فاضية، القسم بيظهر «اطلبي واطمّني» بنقط الضمان، وأول رأي يتضاف بيرجّعه «آراء العملاء».
export const REVIEWS = [];

export const PRODUCTS = [
  { id: 'gogh-planner', cat: 'planner', name: 'مخطط فان جوخ ٢٠٢٧', price: 450,
    note: 'غلاف مرسوم بالإيد، ومعاه تودو ليست وورقة ستيكرز.',
    imgs: ['cards/gogh-planner', 'cards/planner-collection', 'cards/planner-accessories', 'planner-set', 'planner-mockup-month', 'planner-mockup-week', 'planner-mockup-year', 'inside-01', 'inside-02', 'inside-06', 'inside-07', 'inside-08'],
    options: { k: 'الغلاف', list: [
      // planner-cover-frame نفس تصميم الغلاف الأول، فمش معروض مرتين
      { name: 'ليلة النجوم بإطار بيضاوي', img: 'cards/gogh-planner' }, { name: 'ليلة النجوم بإطار مستطيل', img: 'cards/planner-cover-rhone' },
      { name: 'بورتريه فان جوخ', img: 'cards/planner-cover-bow' }, { name: 'الرسّام في الحقل', img: 'cards/planner-cover-painting' }] } },
  { id: 'journal-night', cat: 'notebook', name: 'نوت بوك «يُدبّر الأمر»', price: 380,
    note: 'سلك وغلاف مرسوم بالإيد، صفحات أسبوعية ومساحة تكتبي فيها، ومعاه ورقة استيكرز.',
    imgs: ['cards/journal-night', 'journal-07', 'journal-08', 'journal-01', 'journal-02', 'journal-03', 'journal-04', 'journal-05', 'journal-06'],
    options: { k: 'النسخة', list: [{ name: '٩٩ صفحة، ٣٦ أسبوع', price: 380 }, { name: '١٣٩ صفحة، سنة كاملة', price: 400 }] } },
  { id: 'journal-sea', cat: 'notebook', name: 'نوت بوك «يُدبّر الأمر» غلاف البحر', price: null,
    note: '١٨٩ صفحة لسنة ٢٠٢٧: أسبوعك في صفحتين، أهداف الشهر والعادات، ومساحة للرسم والفضفضة.', imgs: ['cards/journal-sea', 'sea-1', 'sea-2'] },
  { id: 'name-notebook', cat: 'notebook', name: 'نوت بوك باسمك', price: null,
    note: 'اسمك ولونك ورسمتك على الغلاف. الصورة نموذج رقمي للفكرة، والتفاصيل بنختارها معاكي.', imgs: ['cards/name-notebook', 'name-notebook'],
    asks: [{ k: 'الاسم على الغلاف', ph: 'مثلًا: مريم', req: true }, { k: 'اللون والرسمة', ph: 'مثلًا: بنفسجي، وورد أو قطة', long: true }] },
  { id: 'gogh-notebook', cat: 'notebook', name: 'دفتر فان جوخ', price: null, note: 'دفتر سلك ٢٠٠ ورقة بفواصل للمواد، وغلاف شجرة اللوز.', imgs: ['cards/gogh-notebook'] },
  { id: 'coffee-notebook', cat: 'notebook', name: 'دفتر كوفي', price: null, note: '٩٦ ورقة بغلاف مطبوع بالقهوة والقطط.', imgs: ['cards/coffee-notebook'] },

  { id: 'case-selfie', cat: 'collage', name: 'جراب كولاج Let me take a selfie', price: 290, note: 'فراشة وورود مجففة وستيكرز تسعينات تحت طبقة شفافة.', imgs: ['cards/case-selfie', 'case-collage-1', 'case-collage-3', 'case-collage-2', 'case-collage-4'], asks: [PHONE] },
  { id: 'case-best', cat: 'collage', name: 'جراب كولاج Be the best version of you', price: 280, note: 'مربعات وردي وفراشة وورد مجفف تحت طبقة شفافة.', imgs: ['cards/case-best', 'cards/case-best-alt', 'case-best-1', 'case-best-2', 'case-best-3'], asks: [PHONE] },
  { id: 'case-rug-cat', cat: 'rug', name: 'جراب سجادة فارسية بقطة', price: 300, note: 'نقشة سجادة بميدالية في النص، وفيها قط أبيض صغير.', imgs: ['cards/case-rug-cat', 'rug-3', 'rug-4'], asks: [PHONE] },
  { id: 'case-horse', cat: 'rug', name: 'جراب سجادة حمراء بالحصان', price: 300, note: 'نقشة سجادة حمراء بإطار مزخرف، وفيها حصان أسود كبير.', imgs: ['cards/case-horse', 'case-horse'], asks: [PHONE] },
  { id: 'case-rug', cat: 'rug', name: 'جراب سجادة فارسية', price: 300, note: 'نقشة سجادة بميدالية في النص، من غير القطة.', imgs: ['cards/case-rug', 'rug-1', 'rug-2'], asks: [PHONE] },
  { id: 'case-rug-flowers', cat: 'rug', name: 'جراب سجادة بنقشة ورد', price: 250, note: 'نقشة ورد أحمر بإطار مزخرف.', imgs: ['cards/case-rug-flowers', 'rug-red'], asks: [PHONE] },
  { id: 'case-cocoa', cat: 'print', name: 'جراب كاكاو وبطانية', price: 270, note: 'مج كاكاو بالمارشميلو على بطانية تريكو، بخلفية كريمي.', imgs: ['cards/case-cocoa', 'design-cocoa'], asks: [PHONE] },
  { id: 'case-cable', cat: 'print', name: 'جراب صوف كابل', price: 280, note: 'ضفاير تريكو كريمي وخطوط نبيتي بندف تلج. نقشة مطبوعة.', imgs: ['cards/case-cable', 'design-cable'], asks: [PHONE] },
  { id: 'case-bouquet', cat: 'print', name: 'جراب بوكيه شتوي', price: 290, note: 'صنوبر وتوت أحمر وشرايح برتقال وقرفة، مربوطين بفيونكة نبيتي.', imgs: ['cards/case-bouquet', 'design-bouquet'], asks: [PHONE] },
  { id: 'case-cat', cat: 'print', name: 'جراب قطة وشمعة', price: 300, note: 'قطة نايمة على بطانية نبيتي، وجنبها شمعة ومج شاي.', imgs: ['cards/case-cat', 'design-cat'], asks: [PHONE] },
  { id: 'case-roses', cat: 'print', name: 'جراب ورد نبيتي', price: 300, note: 'ورد وردي وأبيض وأوراق خضرا على خلفية نبيتي غامق.', imgs: ['cards/case-roses', 'design-roses'], asks: [PHONE] },
  { id: 'case-leopard', cat: 'print', name: 'جراب ليوبارد وردي', price: 260, note: 'وردي هادي على قلب أسود، مطبوع على مقاس موبايلك.', imgs: ['cards/case-leopard', 'leopard-real-1', 'leopard-real-2'], asks: [PHONE] },
  { id: 'case-tulip', cat: 'print', name: 'جراب توليب أبيض', price: 250, note: 'توليب أبيض على نبيتي، من تصميمنا لحد التوقيع.', imgs: ['cards/case-tulip', 'tulip-real'], asks: [PHONE] },

  { id: 'case-bow', cat: 'drawn', name: 'جراب الفيونكة', price: null, note: 'فيونكة كبيرة وقلوب ونجوم. بتشوفي التصميم قبل التنفيذ.', imgs: ['cards/case-bow'], asks: [PHONE, IDEA] },
  { id: 'case-cherries', cat: 'drawn', name: 'جراب الكرز', price: null, note: 'كرز وقلوب على مربعات. بتشوفي التصميم قبل التنفيذ.', imgs: ['cards/case-cherries'], asks: [PHONE, IDEA] },
  { id: 'case-teddy', cat: 'drawn', name: 'جراب الدبدوب', price: null, note: 'دبدوب وقلوب وورد أبيض. بتشوفي التصميم قبل التنفيذ.', imgs: ['cards/case-teddy'], asks: [PHONE, IDEA] },
  { id: 'case-strawberry', cat: 'drawn', name: 'جراب الفراولة', price: null, note: 'فراولة وقلوب على مربعات وردي. بتشوفي التصميم قبل التنفيذ.', imgs: ['cards/case-strawberry'], asks: [PHONE, IDEA] },
  { id: 'charm-bows', cat: 'charm', name: 'شارمز بيونزات بفيونكات', price: 150, note: 'خرز لامع ونجوم ملوّنة وفيونكات، بيتعلّق في الجراب أو المفتاح.', imgs: ['cards/charm-bows', 'cards/charm-detail', 'cards/charm-pair', 'charm-3', 'charm-1', 'charm-2', 'charm-4'] },
  { id: 'sticker-sheet', cat: 'sticker', name: 'ورقة ستيكرز', price: null, note: 'ستيكرز بتصميمي، تتقص وتتلزق في المخطط أو على اللابتوب.', imgs: ['cards/sticker-sheet', 'cards/sticker-display', 'stickers'], wide: ['cards/sticker-display'] },

  // مش ظاهر في الأقسام، بيتفتح من البانر التاني والهيرو
  { id: 'custom-case', cat: 'drawn', hidden: true, name: 'جراب بتصميمك', price: null, note: 'رسمة أو اسم أو صورة، وأنا أنفذها على مقاس موبايلك. بتشوفي التصميم قبل ما أبدأ.', imgs: ['cards/case-cherries', 'cards/case-bow', 'cards/case-teddy', 'cards/case-strawberry'], asks: [PHONE, { ...IDEA, req: true }] },
];
