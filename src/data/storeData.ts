import type { CategorySummary, CouponItem, Order, Product, StoreSettings, UserAccount } from '../types/store';

export const HERO_EARBUDS_IMG = '/src/assets/images/hero_earbuds_studio_1797442462160.jpg';
export const PROD_HEADPHONES_IMG = '/src/assets/images/prod_headphones_pro_1797442463187.jpg';
export const PROD_SPEAKER_IMG = '/src/assets/images/prod_speaker_360_1797442462463.jpg';
export const PROD_STUDIO_MAX_IMG = '/src/assets/images/prod_studio_max_1797442462970.jpg';
export const PROD_SMARTWATCH_IMG = '/src/assets/images/prod_smartwatch_x1_1797442462937.jpg';
export const ABOUT_STUDIO_IMG = '/src/assets/images/about_audio_studio_1797442463948.jpg';

export function toFaDigits(input: number | string): string {
  const map: Record<string, string> = {
    '0': '۰',
    '1': '۱',
    '2': '۲',
    '3': '۳',
    '4': '۴',
    '5': '۵',
    '6': '۶',
    '7': '۷',
    '8': '۸',
    '9': '۹',
  };
  return String(input).replace(/[0-9]/g, (d) => map[d] ?? d);
}

export function formatNumberFa(val: number): string {
  return new Intl.NumberFormat('fa-IR').format(Math.round(val));
}

export function formatPriceFa(val: number): string {
  return `${formatNumberFa(val)} تومان`;
}

export const BADGE_LABELS: Record<string, string> = {
  new: 'جدید',
  sale: 'تخفیف ویژه',
  hot: 'پرفروش',
};

export const CATEGORY_LABELS: Record<string, string> = {
  all: 'همه دسته‌بندی‌ها',
  headphones: 'هدفون',
  earbuds: 'ایرباد بی‌سیم',
  speakers: 'اسپیکر',
  accessories: 'لوازم جانبی',
  gaming: 'تجهیزات گیمینگ',
};

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'ایرباد بی‌سیم Y168A',
    enName: 'Earbud Y168A',
    brand: 'SONIX',
    category: 'earbuds',
    price: 6850000,
    oldPrice: 7900000,
    rating: 4.5,
    reviews: 1240,
    badge: 'new',
    image: HERO_EARBUDS_IMG,
    visualKind: 'photo',
    desc: 'ایرباد بی‌سیم پرچم‌دار با حذف نویز فعال هیبریدی، درایورهای ۱۱ میلی‌متری و صدای شفاف استودیویی.',
    features: [
      'فناوری حذف نویز فعال تطبیقی تا ۴۵ دسی‌بل',
      'شارژدهی ۳۶ ساعته همراه با کیس شارژ سریع',
      'مقاومت در برابر رطوبت و تعریق با استاندارد IPX5',
      'اتصال هم‌زمان بلوتوث ۵.۳ به دو دستگاه',
      'میکروفون‌های سه‌گانه با فیلتر صدای باد در مکالمه',
    ],
    specs: [
      { label: 'اندازه درایور', value: '۱۱ میلی‌متر داینامیک' },
      { label: 'پاسخ فرکانسی', value: '۲۰ هرتز تا ۲۰ کیلوهرتز' },
      { label: 'امپدانس', value: '۱۶ اهم' },
      { label: 'عمر باتری', value: '۳۶ ساعت با کیس شارژ' },
      { label: 'زمان شارژ', value: '۱.۵ ساعت (فست شارژ USB-C)' },
      { label: 'اتصال', value: 'بلوتوث ۵.۳، USB-C' },
      { label: 'وزن هر گوشی', value: '۴.۸ گرم' },
      { label: 'گارانتی', value: '۲۴ ماه گارانتی کرشندو' },
    ],
  },
  {
    id: 2,
    name: 'هدفون استودیویی پرو X168',
    enName: 'Pro X168',
    brand: 'NEXO',
    category: 'headphones',
    price: 8400000,
    oldPrice: 9800000,
    rating: 4.8,
    reviews: 870,
    badge: 'hot',
    image: PROD_HEADPHONES_IMG,
    visualKind: 'photo',
    desc: 'هدفون روگوشی بی‌سیم با کیفیت استودیویی، بالشتک‌های مموری فوم و باتری ۴۰ ساعته.',
    features: [
      'درایور ۴۰ میلی‌متری نئودیمیوم با تفکیک فرکانس بالا',
      'تا ۴۰ ساعت پخش مداوم با یک بار شارژ',
      'بالشتک‌های چرم پروتئینی و مموری فوم بسیار نرم',
      'طراحی تاشو به همراه کیف حمل سخت',
      'پشتیبانی از کدک‌های Hi-Res LDAC و AAC',
    ],
    specs: [
      { label: 'اندازه درایور', value: '۴۰ میلی‌متر داینامیک' },
      { label: 'پاسخ فرکانسی', value: '۱۰ هرتز تا ۴۰ کیلوهرتز' },
      { label: 'امپدانس', value: '۳۲ اهم' },
      { label: 'عمر باتری', value: '۴۰ ساعت' },
      { label: 'زمان شارژ', value: '۲ ساعت' },
      { label: 'اتصال', value: 'بلوتوث ۵.۳، جک ۳.۵ میلی‌متری، USB-C' },
      { label: 'وزن', value: '۲۵۰ گرم' },
      { label: 'گارانتی', value: '۲۴ ماه گارانتی کرشندو' },
    ],
  },
  {
    id: 3,
    name: 'اسپیکر پرتابل P168A',
    enName: 'Speaker P168A',
    brand: 'BASSO',
    category: 'speakers',
    price: 7200000,
    oldPrice: null,
    rating: 4.3,
    reviews: 560,
    badge: null,
    image: PROD_SPEAKER_IMG,
    visualKind: 'photo',
    desc: 'اسپیکر بی‌سیم ۳۶۰ درجه با بدنه آلومینیوم آنودایز شده و بیس عمیق برای فضای باز و خانگی.',
  },
  {
    id: 4,
    name: 'هدفون مرجع استودیو مکس پرو',
    enName: 'Studio Max Pro',
    brand: 'SONIX',
    category: 'headphones',
    price: 13900000,
    oldPrice: 16200000,
    rating: 4.9,
    reviews: 2100,
    badge: 'sale',
    image: PROD_STUDIO_MAX_IMG,
    visualKind: 'photo',
    desc: 'هدفون مانیتورینگ حرفه‌ای پشت‌باز برای مهندسان صدا، میکس، مسترینگ و شنوندگان سخت‌گیر.',
  },
  {
    id: 5,
    name: 'اسپیکر باس‌باکس ۵۰۰',
    enName: 'BassBox 500',
    brand: 'BASSO',
    category: 'speakers',
    price: 5400000,
    oldPrice: 6600000,
    rating: 4.2,
    reviews: 340,
    badge: 'sale',
    image: PROD_SPEAKER_IMG,
    visualKind: 'bassbox',
    desc: 'اسپیکر قدرتمند با رادیاتور بیس دوگانه، باتری ۲۴ ساعته و بدنه ضدضربه برای سفر.',
  },
  {
    id: 6,
    name: 'ایرباد لایت ایربادز',
    enName: 'AirBud Lite',
    brand: 'NEXO',
    category: 'earbuds',
    price: 3890000,
    oldPrice: null,
    rating: 4.0,
    reviews: 780,
    badge: 'new',
    image: HERO_EARBUDS_IMG,
    visualKind: 'airbud',
    desc: 'ایرباد فوق‌سبک روزمره با طراحی ارگونومیک و شارژدهی مجموع ۲۸ ساعت.',
  },
  {
    id: 7,
    name: 'ساعت هوشمند X1',
    enName: 'SmartWatch X1',
    brand: 'TECHRON',
    category: 'accessories',
    price: 5950000,
    oldPrice: 7400000,
    rating: 4.6,
    reviews: 1450,
    badge: 'hot',
    image: PROD_SMARTWATCH_IMG,
    visualKind: 'photo',
    desc: 'ساعت هوشمند با فریم تیتانیوم، نمایشگر AMOLED، سنسور ضربان قلب، اکسیژن خون و GPS داخلی.',
  },
  {
    id: 8,
    name: 'شارژر بی‌سیم پرو ۱۵ وات',
    enName: 'Wireless Charger Pro',
    brand: 'TECHRON',
    category: 'accessories',
    price: 1850000,
    oldPrice: 2400000,
    rating: 4.4,
    reviews: 920,
    badge: null,
    image: PROD_SMARTWATCH_IMG,
    visualKind: 'charger',
    desc: 'پد شارژ سریع ۱۵ وات مغناطیسی با بدنه آلومینیومی و کنترل دمای هوشمند برای ایرباد و موبایل.',
  },
  {
    id: 9,
    name: 'هدفون حذف نویز X',
    enName: 'Noise Canceller X',
    brand: 'SONIX',
    category: 'headphones',
    price: 9600000,
    oldPrice: 11500000,
    rating: 4.7,
    reviews: 630,
    badge: 'sale',
    image: PROD_HEADPHONES_IMG,
    visualKind: 'anc-headphone',
    desc: 'سکوت مطلق در پرواز و محیط کار با پردازشگر صوتی دوهسته‌ای و پروفایل صدای متعادل.',
  },
  {
    id: 10,
    name: 'مینی اسپیکر گو',
    enName: 'Mini Speaker Go',
    brand: 'BASSO',
    category: 'speakers',
    price: 2650000,
    oldPrice: null,
    rating: 4.1,
    reviews: 415,
    badge: 'new',
    image: PROD_SPEAKER_IMG,
    visualKind: 'mini-speaker',
    desc: 'اسپیکر جیبی بسیار جمع‌وجور با قدرت خروجی شگفت‌انگیز و بند سیلیکونی مقاوم.',
  },
  {
    id: 11,
    name: 'کابل بافته USB-C استودیویی',
    enName: 'Cable Braided USB-C',
    brand: 'TECHRON',
    category: 'accessories',
    price: 790000,
    oldPrice: null,
    rating: 4.3,
    reviews: 2300,
    badge: null,
    image: PROD_SMARTWATCH_IMG,
    visualKind: 'cable',
    desc: 'کابل روکش نایلونی بافته با انتقال صدای دیجیتال بدون افت و شارژ سریع ۱۰۰ وات.',
  },
  {
    id: 12,
    name: 'پایه آلومینیومی هدفون',
    enName: 'Headphone Stand',
    brand: 'NEXO',
    category: 'accessories',
    price: 1350000,
    oldPrice: 1750000,
    rating: 4.5,
    reviews: 560,
    badge: null,
    image: PROD_STUDIO_MAX_IMG,
    visualKind: 'stand',
    desc: 'استند آلومینیومی CNC شده با کفی ضدلغزش و نظم‌دهنده یکپارچه کابل برای میز کار.',
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-1041',
    customerName: 'علی رضایی',
    date: '۱۴۰۵/۰۴/۰۷',
    status: 'delivered',
    items: 3,
    productIds: [1, 2, 3],
    total: 22450000,
    trackingCode: 'IR-TRK-847201',
  },
  {
    id: 'ORD-1042',
    customerName: 'سارا محمدی',
    date: '۱۴۰۵/۰۴/۱۰',
    status: 'shipped',
    items: 1,
    productIds: [2],
    total: 8400000,
    trackingCode: 'IR-TRK-847242',
  },
  {
    id: 'ORD-1043',
    customerName: 'رضا حسینی',
    date: '۱۴۰۵/۰۴/۱۴',
    status: 'processing',
    items: 2,
    productIds: [4, 11],
    total: 14690000,
  },
  {
    id: 'ORD-1044',
    customerName: 'مینا کریمی',
    date: '۱۴۰۵/۰۴/۱۶',
    status: 'pending',
    items: 1,
    productIds: [8],
    total: 1850000,
  },
];

export const INITIAL_USERS: UserAccount[] = [
  { id: 1, name: 'علی رضایی', email: 'ali@crescendo.store', role: 'admin', status: 'active', joined: '۱۴۰۳/۱۰/۲۰', orders: 14 },
  { id: 2, name: 'سارا محمدی', email: 'sara@example.com', role: 'user', status: 'active', joined: '۱۴۰۴/۰۱/۰۲', orders: 7 },
  { id: 3, name: 'رضا حسینی', email: 'reza@example.com', role: 'user', status: 'inactive', joined: '۱۴۰۴/۰۲/۱۵', orders: 2 },
  { id: 4, name: 'مینا کریمی', email: 'mina@example.com', role: 'user', status: 'active', joined: '۱۴۰۴/۱۰/۲۵', orders: 5 },
];

export const INITIAL_COUPONS: CouponItem[] = [
  { code: 'SAVE10', discountLabel: '۱۰٪', type: 'percentage', value: 10, usage: '۱۲۴ / ۵۰۰', expiry: '۱۴۰۵/۱۰/۱۰', active: true },
  { code: 'AUDIO20', discountLabel: '۵۰۰٬۰۰۰ تومان', type: 'fixed', value: 500000, usage: '۸۹ / ۲۰۰', expiry: '۱۴۰۵/۰۶/۰۹', active: true },
  { code: 'SUMMER15', discountLabel: '۱۵٪', type: 'percentage', value: 15, usage: '۲۰۰ / ۲۰۰', expiry: '۱۴۰۵/۰۴/۰۹', active: false },
];

export const CATEGORIES_LIST: CategorySummary[] = [
  { id: 'c1', slug: 'headphones', name: 'هدفون‌های استودیویی و بی‌سیم', count: 38, iconKey: 'headphones', image: PROD_HEADPHONES_IMG, fromPrice: 3200000, active: true },
  { id: 'c2', slug: 'earbuds', name: 'ایربادهای بی‌سیم', count: 25, iconKey: 'earbuds', image: HERO_EARBUDS_IMG, fromPrice: 3890000, active: true },
  { id: 'c3', slug: 'speakers', name: 'اسپیکرهای پرتابل و رومیزی', count: 17, iconKey: 'speakers', image: PROD_SPEAKER_IMG, fromPrice: 2650000, active: true },
  { id: 'c4', slug: 'accessories', name: 'لوازم جانبی و پوشیدنی', count: 42, iconKey: 'accessories', image: PROD_SMARTWATCH_IMG, fromPrice: 790000, active: true },
  { id: 'c5', slug: 'gaming', name: 'تجهیزات صوتی گیمینگ', count: 21, iconKey: 'gaming', image: PROD_STUDIO_MAX_IMG, fromPrice: 4500000, active: true },
  { id: 'c6', slug: 'all', name: 'گجت‌های هوشمند', count: 14, iconKey: 'smart', active: true },
  { id: 'c7', slug: 'all', name: 'میکروفون‌های پادکست', count: 9, iconKey: 'mic', active: true },
  { id: 'c8', slug: 'accessories', name: 'پاوربانک و شارژر سریع', count: 16, iconKey: 'battery', active: true },
];

export const INITIAL_SETTINGS: StoreSettings = {
  storeName: 'فروشگاه کرشندو',
  storeEmail: 'hello@crescendo.store',
  currency: 'تومان (IRT)',
  taxPercent: 8,
  freeShippingThreshold: 5000000,
  toggles: {
    maintenanceMode: false,
    reviews: true,
    wishlist: true,
    productComparison: false,
    emailNotifications: true,
    liveChat: false,
  },
};

export const BRAND_PARTNERS = [
  'SONY',
  'BOSE',
  'SENNHEISER',
  'SAMSUNG',
  'APPLE',
  'BEATS',
  'JBL',
  'BANG & OLUFSEN',
];

export const TESTIMONIALS = [
  {
    name: 'امیرحسین شریفی',
    role: 'آهنگساز و مهندس میکس',
    rating: 5,
    quote: 'شفافیت صدا و تفکیک فرکانس‌های میانی در استودیو مکس پرو فراتر از انتظار بود. بهترین سرمایه‌گذاری برای استودیو خانگی من.',
  },
  {
    name: 'سوفیا مرادی',
    role: 'طراح محصول دیجیتال',
    rating: 5,
    quote: 'حذف نویز فعال مدل پرو X168 فوق‌العاده است. در محیط شلوغ دفتر کار بدون هیچ مزاحمتی روی کارهایم تمرکز می‌کنم.',
  },
  {
    name: 'کیوان فرهادی',
    role: 'خریدار تاییدشده',
    rating: 4.5,
    quote: 'ارسال سریع، بسته‌بندی ایمن و اصالت کامل کالا. تجربه خرید از کرشندو کاملاً حرفه‌ای و مطمئن بود.',
  },
];

export const TEAM_MEMBERS = [
  { name: 'ماهان کیانی', role: 'مدیرعامل و هم‌بنیان‌گذار', initials: 'م ک' },
  { name: 'سارا الوندی', role: 'مدیر فنی و هم‌بنیان‌گذار', initials: 'س ا' },
  { name: 'پویا رادمنش', role: 'سرپرست طراحی صنعتی', initials: 'پ ر' },
  { name: 'نگار تهرانی', role: 'مدیر بازاریابی و تجربه مشتری', initials: 'ن ت' },
];
