import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Gamepad2,
  Headphones,
  Headset,
  LayoutGrid,
  Mail,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Speaker,
  Truck,
  Watch,
  Zap,
} from 'lucide-react';
import {
  BRAND_PARTNERS,
  CATEGORIES_LIST,
  HERO_EARBUDS_IMG,
  PROD_STUDIO_MAX_IMG,
  TESTIMONIALS,
  formatNumberFa,
  toFaDigits,
} from '../data/storeData';
import { useStore } from '../context/StoreContext';
import { ProductCard, StarRating } from '../components/ProductCard';

export const HomePage: React.FC = () => {
  const { products, navigate, showToast } = useStore();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [countdown, setCountdown] = useState({ h: '۱۴', m: '۳۸', s: '۲۲' });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const h = (23 - now.getHours() + 14) % 24;
      const m = 59 - now.getMinutes();
      const s = 59 - now.getSeconds();
      setCountdown({
        h: toFaDigits(String(h).padStart(2, '0')),
        m: toFaDigits(String(m).padStart(2, '0')),
        s: toFaDigits(String(s).padStart(2, '0')),
      });
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  const featuredProducts = products.slice(0, 4);
  const newArrivals = products.filter((p) => p.badge === 'new').slice(0, 4);

  const renderCategoryIcon = (iconKey: string) => {
    const cls = 'h-6 w-6 text-[#9d5cf6]';
    switch (iconKey) {
      case 'headphones':
        return <Headphones className={cls} />;
      case 'earbuds':
        return <Zap className={cls} />;
      case 'speakers':
        return <Speaker className={cls} />;
      case 'accessories':
        return <Watch className={cls} />;
      case 'gaming':
        return <Gamepad2 className={cls} />;
      default:
        return <Smartphone className={cls} />;
    }
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    showToast('عضویت شما در خبرنامه کرشندو با موفقیت انجام شد.', 'success');
    setNewsletterEmail('');
  };

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative flex min-h-[88vh] items-center overflow-hidden bg-gradient-to-br from-[#0a0a0f] via-[#100a1d] to-[#0a101b] pt-24 pb-16">
        <div
          className="pointer-events-none absolute -top-24 -left-24 h-[520px] w-[520px] rounded-full opacity-60 blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.18) 0%, transparent 70%)' }}
        />
        <div
          className="pointer-events-none absolute -bottom-24 -right-24 h-[420px] w-[420px] rounded-full opacity-50 blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)' }}
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-6">
              <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#9d5cf6]">
                <Zap className="h-4 w-4" />
                <span>کلکسیون جدید ۱۴۰۵ · تجهیزات صوتی مرجع</span>
              </div>

              <h1 className="mb-6 text-3xl leading-[1.2] font-black text-white sm:text-5xl lg:text-[3.6rem]">
                <span className="gradient-text">صدایی که</span>
                <br />
                به روح شما
                <br />
                <span className="text-[#06b6d4]">جان می‌بخشد</span>
              </h1>

              <p className="mb-8 max-w-lg text-base leading-relaxed text-[#9898b4]">
                موسیقی را همان‌گونه که در استودیو خلق شده بشنوید. مهندسی آکوستیک بی‌نقص، طراحی ارگونومیک و متریال ممتاز برای شنوندگان حرفه‌ای.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => navigate({ page: 'products' })}
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-gradient-to-l from-[#7c3aed] to-[#9d5cf6] px-7 py-3 text-sm font-bold text-white shadow-[0_8px_28px_rgba(124,58,237,0.4)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_36px_rgba(124,58,237,0.55)] whitespace-nowrap"
                >
                  <ShoppingBag className="h-4 w-4" />
                  مشاهده محصولات
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'categories' })}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#7c3aed] px-6 py-3 text-sm font-semibold text-[#9d5cf6] transition-all hover:bg-[#7c3aed] hover:text-white whitespace-nowrap"
                >
                  <LayoutGrid className="h-4 w-4" />
                  دسته‌بندی‌ها
                </button>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-[#9898b4]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#9d5cf6]" />
                  ارسال رایگان سفارش‌های بالای ۵ میلیون تومان
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#9d5cf6]" />
                  ۲۴ ماه گارانتی اصالت
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#9d5cf6]" />
                  ۳۰ روز ضمانت بازگشت
                </span>
              </div>
            </div>

            <div className="relative flex min-w-0 items-center justify-center lg:col-span-6">
              <div
                className="animate-pulse-ring pointer-events-none absolute h-64 w-64 rounded-full sm:h-[420px] sm:w-[420px]"
                style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.28) 0%, transparent 66%)' }}
              />
              <div className="animate-float relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-[#2a2a38] bg-[#14141e]/80 shadow-[0_24px_70px_rgba(124,58,237,0.35)]">
                <img
                  src={HERO_EARBUDS_IMG}
                  alt="ایرباد بی‌سیم پرچم‌دار کرشندو"
                  referrerPolicy="no-referrer"
                  className="aspect-square w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BRAND STRIP */}
      <div className="overflow-hidden border-y border-[#2a2a38] bg-[#111118] py-5" dir="ltr">
        <div className="brand-marquee-rtl flex w-max items-center gap-16">
          {[...BRAND_PARTNERS, ...BRAND_PARTNERS].map((brand, idx) => (
            <span
              key={`${brand}-${idx}`}
              className="font-brand text-base font-extrabold tracking-[0.25em] text-[#6c6c84]/70 transition-colors hover:text-[#f1f1f8] whitespace-nowrap"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>

      {/* TOP CATEGORIES */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <div className="mb-1 text-xs font-bold tracking-wider text-[#9d5cf6]">مرور سریع</div>
              <h2 className="text-2xl font-extrabold text-white sm:text-3xl">دسته‌بندی‌های برتر</h2>
            </div>
            <button
              type="button"
              onClick={() => navigate({ page: 'categories' })}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#9898b4] transition-colors hover:text-[#9d5cf6] whitespace-nowrap"
            >
              مشاهده همه
              <ArrowLeft className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
            {CATEGORIES_LIST.slice(0, 6).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  navigate({
                    page: 'products',
                    category: cat.slug === 'all' ? undefined : cat.slug,
                  })
                }
                className="group flex flex-col items-center rounded-2xl border border-[#2a2a38] bg-[#16161f] p-5 text-center transition-all duration-200 hover:-translate-y-1 hover:border-[#7c3aed] hover:shadow-[0_10px_28px_rgba(124,58,237,0.2)]"
              >
                <div className="mb-3.5 flex h-14 w-14 items-center justify-center rounded-xl border border-[#7c3aed]/25 bg-gradient-to-br from-[#7c3aed]/20 to-[#06b6d4]/10 transition-colors group-hover:border-[#7c3aed]">
                  {renderCategoryIcon(cat.iconKey)}
                </div>
                <span className="mb-1 text-sm font-bold text-[#f1f1f8]">{cat.name.split(' ')[0]}</span>
                <span className="text-xs text-[#6c6c84] tabular-nums">{formatNumberFa(cat.count)} محصول</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <div className="mb-1 text-xs font-bold tracking-wider text-[#9d5cf6]">محبوب‌ترین‌ها</div>
              <h2 className="text-2xl font-extrabold text-white sm:text-3xl">محصولات ویژه</h2>
            </div>
            <button
              type="button"
              onClick={() => navigate({ page: 'products' })}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#9898b4] transition-colors hover:text-[#9d5cf6] whitespace-nowrap"
            >
              مشاهده فروشگاه
              <ArrowLeft className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* SALE BANNER */}
      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-[#7c3aed]/35 bg-gradient-to-br from-[#0e0620] via-[#170936] to-[#0b1529] p-6 sm:p-12">
            <div
              className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full blur-3xl"
              style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.3) 0%, transparent 70%)' }}
            />
            <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-7">
                <div className="mb-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#9d5cf6]">
                  <Zap className="h-4 w-4" />
                  <span>پیشنهاد محدود فصل</span>
                </div>
                <h2 className="mb-3 text-3xl font-black leading-snug text-white sm:text-4xl">
                  جشنواره فروش ویژه
                  <br />
                  <span className="gradient-text">هدفون‌های مرجع استودیویی</span>
                </h2>
                <p className="mb-6 max-w-md text-sm text-[#9898b4]">
                  تخفیف‌های اختصاصی روی مدل‌های پرچم‌دار کرشندو تا پایان زمان جشنواره:
                </p>

                <div className="mb-7 flex items-center gap-4 tabular-nums" dir="ltr">
                  <div className="text-center">
                    <div className="font-brand text-2xl font-black text-[#9d5cf6] sm:text-3xl">{countdown.h}</div>
                    <div className="text-[11px] text-[#6c6c84]">ساعت</div>
                  </div>
                  <span className="text-2xl font-bold text-[#6c6c84]">:</span>
                  <div className="text-center">
                    <div className="font-brand text-2xl font-black text-[#9d5cf6] sm:text-3xl">{countdown.m}</div>
                    <div className="text-[11px] text-[#6c6c84]">دقیقه</div>
                  </div>
                  <span className="text-2xl font-bold text-[#6c6c84]">:</span>
                  <div className="text-center">
                    <div className="font-brand text-2xl font-black text-[#f43f5e] sm:text-3xl">{countdown.s}</div>
                    <div className="text-[11px] text-[#6c6c84]">ثانیه</div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => navigate({ page: 'products', filter: 'sale' })}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#7c3aed] px-6 py-2.5 text-sm font-bold text-white shadow-[0_6px_22px_rgba(124,58,237,0.4)] transition-all hover:bg-[#9d5cf6]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  مشاهده تخفیف‌ها
                </button>
              </div>

              <div className="flex min-w-0 flex-col items-center justify-center gap-4 lg:col-span-5">
                <div className="rounded-2xl bg-[#f43f5e] px-6 py-3 text-center text-xl font-black text-white shadow-[0_10px_30px_rgba(244,63,94,0.4)] -rotate-3 sm:text-2xl">
                  تا ۵۰٪ تخفیف
                </div>
                <div className="w-full max-w-[260px] overflow-hidden rounded-2xl border border-[#2a2a38] shadow-2xl">
                  <img
                    src={PROD_STUDIO_MAX_IMG}
                    alt="هدفون مرجع استودیو مکس پرو"
                    referrerPolicy="no-referrer"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <div className="mb-1 text-xs font-bold tracking-wider text-[#9d5cf6]">تازه‌واردها</div>
              <h2 className="text-2xl font-extrabold text-white sm:text-3xl">جدیدترین محصولات</h2>
            </div>
            <button
              type="button"
              onClick={() => navigate({ page: 'products', filter: 'new' })}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#9898b4] transition-colors hover:text-[#9d5cf6] whitespace-nowrap"
            >
              مشاهده همه
              <ArrowLeft className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {newArrivals.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* TRUST BADGES */}
      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Truck, title: 'ارسال رایگان', desc: 'سفارش‌های بالای ۵ میلیون تومان' },
              { icon: ShieldCheck, title: '۲ سال گارانتی', desc: 'ضمانت اصالت و سلامت فنی' },
              { icon: RotateCcw, title: '۳۰ روز بازگشت', desc: 'ضمانت بازگشت بدون قید و شرط' },
              { icon: Headset, title: 'پشتیبانی ۲۴/۷', desc: 'مشاوره تخصصی خرید تجهیزات صوتی' },
            ].map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="flex items-center gap-3.5 rounded-2xl border border-[#2a2a38] bg-[#16161f] p-4 transition-colors hover:border-[#7c3aed]/40"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#7c3aed]/15 text-[#9d5cf6]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#f1f1f8]">{b.title}</div>
                    <div className="text-xs text-[#6c6c84]">{b.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-[#111118] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <div className="mb-1 text-xs font-bold tracking-wider text-[#9d5cf6]">تجربه خریداران</div>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">دیدگاه مشتریان کرشندو</h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={t.name}
                className={`flex flex-col justify-between rounded-2xl border p-6 ${
                  i === 1 ? 'border-[#7c3aed]/45 bg-[#16161f]' : 'border-[#2a2a38] bg-[#16161f]'
                }`}
              >
                <div>
                  <div className="mb-3">
                    <StarRating rating={t.rating} size={15} />
                  </div>
                  <p className="mb-6 text-sm leading-loose text-[#9898b4]">«{t.quote}»</p>
                </div>
                <div className="flex items-center gap-3 border-t border-[#2a2a38] pt-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#7c3aed] to-[#06b6d4] text-sm font-bold text-white">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#f1f1f8]">{t.name}</div>
                    <div className="text-xs text-[#6c6c84]">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#7c3aed]/25 bg-gradient-to-br from-[#7c3aed]/15 to-[#06b6d4]/10 p-6 text-center sm:p-12">
            <div className="mb-2 text-xs font-bold tracking-wider text-[#9d5cf6]">خبرنامه کرشندو</div>
            <h2 className="mb-2 text-2xl font-extrabold text-white sm:text-3xl">از جدیدترین تخفیف‌ها باخبر شوید</h2>
            <p className="mx-auto mb-6 max-w-lg text-sm text-[#9898b4]">
              کدهای تخفیف اختصاصی، معرفی محصولات جدید و راهنمای تخصصی انتخاب تجهیزات صوتی را در ایمیل خود دریافت کنید.
            </p>
            <form onSubmit={handleNewsletter} className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="ایمیل خود را وارد کنید..."
                className="min-w-0 flex-1 rounded-full border border-[#2a2a38] bg-[#111118] px-5 py-3 text-sm text-[#f1f1f8] placeholder-[#6c6c84] focus:border-[#7c3aed] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#7c3aed] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#9d5cf6] whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4" />
                عضویت
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
