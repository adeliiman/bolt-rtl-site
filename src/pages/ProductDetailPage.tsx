import React, { useMemo, useState } from 'react';
import {
  ChevronLeft,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Truck,
  Zap,
} from 'lucide-react';
import {
  BADGE_LABELS,
  HERO_EARBUDS_IMG,
  PROD_HEADPHONES_IMG,
  PROD_SPEAKER_IMG,
  PROD_STUDIO_MAX_IMG,
  formatNumberFa,
  formatPriceFa,
  toFaDigits,
} from '../data/storeData';
import { useStore } from '../context/StoreContext';
import { ProductCard, StarRating } from '../components/ProductCard';
import { ProductVisual } from '../components/ProductVisual';

const COLOR_OPTIONS = [
  { name: 'مشکی مات', hex: '#141418' },
  { name: 'آبی اقیانوسی', hex: '#1a3a5c' },
  { name: 'بنفش عمیق', hex: '#382060' },
  { name: 'یاقوتی تیره', hex: '#5a1a22' },
];

export const ProductDetailPage: React.FC = () => {
  const { products, route, navigate, addToCart, toggleWishlist, isWishlisted } = useStore();

  const product = useMemo(
    () => products.find((p) => p.id === route.productId) || products[0],
    [products, route.productId]
  );

  const [activeThumb, setActiveThumb] = useState(0);
  const [selectedColor, setSelectedColor] = useState(COLOR_OPTIONS[0].name);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'reviews'>('desc');

  const gallery = [
    product.image || HERO_EARBUDS_IMG,
    PROD_HEADPHONES_IMG,
    PROD_SPEAKER_IMG,
    PROD_STUDIO_MAX_IMG,
  ];

  const wishlisted = isWishlisted(product.id);
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;

  const related = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);
  const fallbackRelated =
    related.length >= 2 ? related : products.filter((p) => p.id !== product.id).slice(0, 4);

  const defaultFeatures = product.features || [
    'فناوری پیشرفته حذف نویز محیطی',
    'باتری قدرتمند با شارژدهی طولانی‌مدت',
    'متریال بدنه ممتاز و بالشتک‌های ارگونومیک',
    'اتصال پایدار بلوتوث ۵.۳ با کمترین تاخیر',
  ];

  const defaultSpecs = product.specs || [
    { label: 'اندازه درایور', value: '۴۰ میلی‌متر داینامیک' },
    { label: 'پاسخ فرکانسی', value: '۲۰ هرتز تا ۲۰ کیلوهرتز' },
    { label: 'امپدانس', value: '۳۲ اهم' },
    { label: 'عمر باتری', value: '۴۰ ساعت' },
    { label: 'زمان شارژ', value: '۲ ساعت (USB-C)' },
    { label: 'وزن', value: '۲۵۰ گرم' },
    { label: 'گارانتی', value: '۲۴ ماه گارانتی کرشندو' },
  ];

  return (
    <div className="pt-20">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#6c6c84]">
          <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#9d5cf6]">
            خانه
          </button>
          <ChevronLeft className="h-3.5 w-3.5 shrink-0" />
          <button type="button" onClick={() => navigate({ page: 'products' })} className="hover:text-[#9d5cf6]">
            محصولات
          </button>
          <ChevronLeft className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate font-medium text-[#f1f1f8]">{product.name}</span>
        </div>

        {/* Main 2-column PDP split */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Gallery */}
          <div className="min-w-0 lg:col-span-6">
            <div className="relative mb-3.5 flex h-[280px] items-center justify-center overflow-hidden rounded-3xl border border-[#2a2a38] bg-[#14141e] sm:h-[420px]">
              {product.badge && (
                <span className="absolute top-4 right-4 z-10 rounded-md bg-[#0a0a0f]/85 px-3 py-1 text-xs font-semibold text-white">
                  {BADGE_LABELS[product.badge]}
                </span>
              )}
              {activeThumb === 0 && product.visualKind && product.visualKind !== 'photo' ? (
                <ProductVisual product={product} className="h-full w-full" />
              ) : (
                <img
                  src={gallery[activeThumb]}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              )}
            </div>

            <div className="grid grid-cols-4 gap-2 sm:flex sm:items-center sm:gap-3">
              {gallery.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  onClick={() => setActiveThumb(i)}
                  className={`aspect-square w-full overflow-hidden rounded-xl border-2 bg-[#16161f] transition-all sm:h-18 sm:w-18 ${
                    activeThumb === i ? 'border-[#7c3aed]' : 'border-[#2a2a38] opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`تصویر ${i + 1}`} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Purchase Module */}
          <div className="min-w-0 lg:col-span-6">
            <div className="mb-2 flex items-center gap-2 text-xs text-[#9898b4]">
              <span className="font-mono-code font-bold tracking-wider text-[#9d5cf6]">{product.brand}</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-emerald-400">موجود در انبار</span>
            </div>

            <h1 className="mb-3 text-2xl font-black text-white sm:text-3xl">{product.name}</h1>

            <div className="mb-5 flex items-center gap-3">
              <StarRating rating={product.rating} size={15} />
              <span className="text-xs text-[#9898b4] tabular-nums">
                {toFaDigits(product.rating)} ({formatNumberFa(product.reviews)} دیدگاه خریدار)
              </span>
            </div>

            <div className="mb-6 flex flex-wrap items-baseline gap-3">
              <span className="text-2xl font-black text-white tabular-nums sm:text-3xl">
                {formatPriceFa(product.price)}
              </span>
              {product.oldPrice && (
                <>
                  <span className="text-sm text-[#6c6c84] line-through tabular-nums">
                    {formatPriceFa(product.oldPrice)}
                  </span>
                  <span className="text-xs font-bold text-emerald-400 tabular-nums">
                    {toFaDigits(discount)}٪ تخفیف
                  </span>
                </>
              )}
            </div>

            <p className="mb-6 text-sm leading-loose text-[#9898b4]">{product.desc}</p>

            {/* Color Picker */}
            <div className="mb-6">
              <div className="mb-2.5 text-xs font-bold text-[#9898b4]">
                رنگ انتخابی: <span className="text-white">{selectedColor}</span>
              </div>
              <div className="flex items-center gap-3">
                {COLOR_OPTIONS.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    aria-label={c.name}
                    onClick={() => setSelectedColor(c.name)}
                    style={{ backgroundColor: c.hex }}
                    className={`h-8 w-8 rounded-full border-2 transition-transform ${
                      selectedColor === c.name ? 'scale-110 border-white' : 'border-transparent'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <div className="mb-2.5 text-xs font-bold text-[#9898b4]">تعداد</div>
              <div className="inline-flex items-center gap-3 rounded-xl border border-[#2a2a38] bg-[#16161f] p-1.5">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="کاهش تعداد"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#111118] text-white hover:text-[#9d5cf6]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-8 text-center text-sm font-bold text-white tabular-nums">
                  {formatNumberFa(qty)}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="افزایش تعداد"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#111118] text-white hover:text-[#9d5cf6]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="mb-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => addToCart(product.id, qty, selectedColor)}
                className="inline-flex min-h-[46px] min-w-[155px] flex-1 items-center justify-center gap-2 rounded-full bg-[#7c3aed] px-5 py-3 text-sm font-bold text-white shadow-[0_6px_22px_rgba(124,58,237,0.4)] transition-colors hover:bg-[#9d5cf6] whitespace-nowrap"
              >
                <ShoppingCart className="h-4 w-4" />
                افزودن به سبد خرید
              </button>
              <button
                type="button"
                onClick={() => {
                  addToCart(product.id, qty, selectedColor);
                  navigate({ page: 'cart' });
                }}
                className="inline-flex min-h-[46px] min-w-[115px] flex-1 items-center justify-center gap-2 rounded-full border border-[#7c3aed] px-5 py-3 text-sm font-bold text-[#9d5cf6] transition-colors hover:bg-[#7c3aed] hover:text-white whitespace-nowrap"
              >
                <Zap className="h-4 w-4" />
                خرید فوری
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="افزودن به علاقه‌مندی‌ها"
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  wishlisted
                    ? 'border-[#f43f5e] bg-[#f43f5e]/15 text-[#f43f5e]'
                    : 'border-[#2a2a38] bg-[#16161f] text-[#9898b4] hover:border-[#7c3aed] hover:text-white'
                }`}
              >
                <Heart className={`h-5 w-5 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-2xl border border-[#2a2a38] bg-[#16161f] p-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#7c3aed]/15 text-[#9d5cf6]">
                  <Truck className="h-4 w-4" />
                </div>
                <span className="text-xs font-bold text-[#f1f1f8]">ارسال سریع و رایگان</span>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-[#2a2a38] bg-[#16161f] p-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#7c3aed]/15 text-[#9d5cf6]">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <span className="text-xs font-bold text-[#f1f1f8]">۲ سال گارانتی معتبر</span>
              </div>
            </div>
          </div>
        </div>

        {/* Description / Specs / Reviews Tabs */}
        <div className="mt-14">
          <div className="mb-5 flex gap-1 rounded-xl bg-[#111118] p-1 sm:gap-1.5 sm:p-1.5">
            {[
              { id: 'desc' as const, label: 'توضیحات تکمیلی' },
              { id: 'specs' as const, label: 'مشخصات فنی' },
              { id: 'reviews' as const, label: `دیدگاه‌ها (${formatNumberFa(product.reviews)})` },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`flex-1 rounded-lg px-1.5 py-2.5 text-[11px] font-semibold transition-colors sm:px-3 sm:text-sm ${
                  activeTab === t.id ? 'bg-[#16161f] text-white' : 'text-[#9898b4] hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-[#2a2a38] bg-[#16161f] p-4 sm:p-6">
            {activeTab === 'desc' && (
              <div>
                <p className="mb-4 text-sm leading-loose text-[#9898b4]">
                  {product.desc} تمامی محصولات کرشندو پیش از عرضه از نظر بالانس فرکانس، کیفیت ساخت و پایداری اتصال توسط تیم مهندسی صدا ارزیابی می‌شوند.
                </p>
                <ul className="space-y-2 text-sm text-[#f1f1f8]">
                  {defaultFeatures.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <span className="text-[#9d5cf6]">•</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="divide-y divide-[#2a2a38]">
                {defaultSpecs.map((s) => (
                  <div key={s.label} className="flex items-center justify-between py-3 text-sm">
                    <span className="text-[#6c6c84]">{s.label}</span>
                    <span className="font-semibold text-[#f1f1f8]">{s.value}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <div className="mb-8 grid grid-cols-1 items-center gap-8 md:grid-cols-12">
                  <div className="text-center md:col-span-3">
                    <div className="text-5xl font-black text-white tabular-nums">{toFaDigits(product.rating)}</div>
                    <div className="my-2 flex justify-center">
                      <StarRating rating={product.rating} size={18} />
                    </div>
                    <div className="text-xs text-[#6c6c84] tabular-nums">
                      از مجموع {formatNumberFa(product.reviews)} نظر
                    </div>
                  </div>
                  <div className="space-y-2.5 md:col-span-9">
                    {[
                      { star: 5, pct: 70 },
                      { star: 4, pct: 20 },
                      { star: 3, pct: 7 },
                      { star: 2, pct: 2 },
                      { star: 1, pct: 1 },
                    ].map((row) => (
                      <div key={row.star} className="flex items-center gap-3 text-xs">
                        <span className="w-4 text-[#9898b4] tabular-nums">{toFaDigits(row.star)}</span>
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#2a2a38]">
                          <div className="h-full rounded-full bg-amber-400" style={{ width: `${row.pct}%` }} />
                        </div>
                        <span className="w-10 text-left text-[#6c6c84] tabular-nums">{toFaDigits(row.pct)}٪</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="divide-y divide-[#2a2a38]">
                  {[
                    {
                      author: 'امیرمحمد کاظمی',
                      rating: 5,
                      time: '۲ هفته پیش',
                      text: 'کیفیت صدا و تفکیک سازها فوق‌العاده است. بسته‌بندی و کیفیت متریال کاملاً حس یک محصول رده‌بالا را منتقل می‌کند.',
                    },
                    {
                      author: 'نیلوفر اکبری',
                      rating: 4.5,
                      time: '۱ ماه پیش',
                      text: 'حذف نویز محیطی خیلی خوب عمل می‌کند و شارژدهی باتری دقیقاً مطابق مشخصات است.',
                    },
                    {
                      author: 'سهراب نادری',
                      rating: 4,
                      time: '۱ ماه پیش',
                      text: 'در استفاده‌های طولانی‌مدت اصلاً گوش را خسته نمی‌کند. ارزش خرید بالایی دارد.',
                    },
                  ].map((rev) => (
                    <div key={rev.author} className="py-5">
                      <div className="mb-2 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#7c3aed] text-xs font-bold text-white">
                            {rev.author[0]}
                          </div>
                          <div>
                            <div className="text-sm font-bold text-white">{rev.author}</div>
                            <StarRating rating={rev.rating} size={12} />
                          </div>
                        </div>
                        <span className="text-xs text-[#6c6c84]">{rev.time}</span>
                      </div>
                      <p className="text-sm leading-relaxed text-[#9898b4]">{rev.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16">
          <div className="mb-6">
            <div className="mb-1 text-xs font-bold text-[#9d5cf6]">پیشنهاد مشابه</div>
            <h2 className="text-2xl font-extrabold text-white">محصولات مرتبط</h2>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {fallbackRelated.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
