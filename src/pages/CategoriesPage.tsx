import React from 'react';
import {
  ArrowLeft,
  BatteryCharging,
  ChevronLeft,
  Gamepad2,
  Headphones,
  Mic,
  Smartphone,
  Speaker,
  Watch,
  Zap,
} from 'lucide-react';
import {
  CATEGORIES_LIST,
  HERO_EARBUDS_IMG,
  PROD_HEADPHONES_IMG,
  PROD_SPEAKER_IMG,
  PROD_STUDIO_MAX_IMG,
  formatNumberFa,
  formatPriceFa,
} from '../data/storeData';
import { useStore } from '../context/StoreContext';

export const CategoriesPage: React.FC = () => {
  const { navigate } = useStore();

  const renderIcon = (key: string) => {
    const cls = 'h-6 w-6 text-[#9d5cf6]';
    switch (key) {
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
      case 'mic':
        return <Mic className={cls} />;
      case 'battery':
        return <BatteryCharging className={cls} />;
      default:
        return <Smartphone className={cls} />;
    }
  };

  return (
    <div className="pt-16">
      <div className="border-b border-[#2a2a38] bg-gradient-to-br from-[#0a0a0f] to-[#110b20] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-2 flex items-center gap-2 text-xs text-[#6c6c84]">
            <span>خانه</span>
            <ChevronLeft className="h-3.5 w-3.5" />
            <span className="font-medium text-[#f1f1f8]">دسته‌بندی‌ها</span>
          </div>
          <h1 className="text-2xl font-black text-white sm:text-3xl">دسته‌بندی محصولات</h1>
          <p className="mt-1.5 text-sm text-[#9898b4]">انتخاب مستقیم تجهیزات صوتی و فناوری بر اساس نیاز شما</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Featured Asymmetric Categories */}
        <div className="mb-14 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <button
            type="button"
            onClick={() => navigate({ page: 'products', category: 'headphones' })}
            className="group relative flex min-h-[260px] min-w-0 flex-col justify-end overflow-hidden rounded-3xl border border-[#2a2a38] bg-[#16161f] text-right transition-all duration-200 hover:-translate-y-1 hover:border-[#7c3aed] sm:min-h-[340px] lg:col-span-8"
          >
            <img
              src={PROD_HEADPHONES_IMG}
              alt="هدفون‌های استودیویی"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover opacity-45 transition-transform duration-300 group-hover:scale-105 group-hover:opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/55 to-transparent" />
            <div className="relative z-10 flex w-full items-end justify-between gap-3 p-5 sm:p-7">
              <div className="min-w-0">
                <Headphones className="mb-3 h-8 w-8 text-[#9d5cf6]" />
                <h2 className="mb-1 text-xl font-black text-white sm:text-2xl">هدفون‌های استودیویی و بی‌سیم</h2>
                <div className="text-xs text-[#9898b4] tabular-nums">
                  {formatNumberFa(38)} محصول · شروع قیمت از {formatPriceFa(3200000)}
                </div>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#7c3aed]/20 text-[#9d5cf6] transition-transform group-hover:-translate-x-1">
                <ArrowLeft className="h-5 w-5" />
              </span>
            </div>
          </button>

          <div className="flex min-w-0 flex-col gap-5 lg:col-span-4">
            <button
              type="button"
              onClick={() => navigate({ page: 'products', category: 'earbuds' })}
              className="group relative flex min-h-[160px] flex-1 flex-col justify-end overflow-hidden rounded-3xl border border-[#2a2a38] bg-[#16161f] text-right transition-all duration-200 hover:-translate-y-1 hover:border-[#7c3aed]"
            >
              <img
                src={HERO_EARBUDS_IMG}
                alt="ایربادهای بی‌سیم"
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover opacity-40 transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/50 to-transparent" />
              <div className="relative z-10 flex w-full items-end justify-between p-5">
                <div>
                  <h3 className="text-lg font-extrabold text-white">ایربادهای بی‌سیم</h3>
                  <span className="text-xs text-[#9898b4] tabular-nums">{formatNumberFa(25)} محصول</span>
                </div>
                <ArrowLeft className="h-5 w-5 text-[#9d5cf6]" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate({ page: 'products', category: 'speakers' })}
              className="group relative flex min-h-[160px] flex-1 flex-col justify-end overflow-hidden rounded-3xl border border-[#2a2a38] bg-[#16161f] text-right transition-all duration-200 hover:-translate-y-1 hover:border-[#7c3aed]"
            >
              <img
                src={PROD_SPEAKER_IMG}
                alt="اسپیکرهای پرتابل"
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover opacity-40 transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/50 to-transparent" />
              <div className="relative z-10 flex w-full items-end justify-between p-5">
                <div>
                  <h3 className="text-lg font-extrabold text-white">اسپیکرهای پرتابل</h3>
                  <span className="text-xs text-[#9898b4] tabular-nums">{formatNumberFa(17)} محصول</span>
                </div>
                <ArrowLeft className="h-5 w-5 text-[#9d5cf6]" />
              </div>
            </button>
          </div>
        </div>

        {/* All Categories Grid */}
        <div className="mb-6">
          <div className="mb-1 text-xs font-bold text-[#9d5cf6]">فهرست کامل</div>
          <h2 className="text-2xl font-extrabold text-white">تمام دسته‌بندی‌ها</h2>
        </div>

        <div className="mb-14 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {CATEGORIES_LIST.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() =>
                navigate({
                  page: 'products',
                  category: cat.slug === 'all' ? undefined : cat.slug,
                })
              }
              className="group flex flex-col items-center rounded-2xl border border-[#2a2a38] bg-[#16161f] p-4 text-center transition-all duration-200 hover:-translate-y-1 hover:border-[#7c3aed] hover:shadow-[0_10px_28px_rgba(124,58,237,0.2)] sm:p-6"
            >
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#7c3aed]/25 bg-gradient-to-br from-[#7c3aed]/20 to-[#06b6d4]/10 sm:mb-4 sm:h-16 sm:w-16">
                {renderIcon(cat.iconKey)}
              </div>
              <div className="mb-1 text-xs font-bold text-[#f1f1f8] sm:text-sm">{cat.name}</div>
              <div className="text-xs text-[#6c6c84] tabular-nums">{formatNumberFa(cat.count)} محصول</div>
            </button>
          ))}
        </div>

        {/* Gaming Banner */}
        <div className="relative overflow-hidden rounded-3xl border border-[#7c3aed]/30 bg-gradient-to-br from-[#0e0620] via-[#170936] to-[#0b1529] p-6 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <div className="min-w-0 md:col-span-8">
              <div className="mb-2 text-xs font-bold text-[#9d5cf6]">تازه‌رسیده</div>
              <h2 className="mb-3 text-2xl font-black text-white sm:text-3xl">
                تجهیزات صوتی گیمینگ <span className="gradient-text">نسل جدید</span>
              </h2>
              <p className="mb-6 max-w-lg text-sm text-[#9898b4]">
                تجربه صدای فضایی با تاخیر نزدیک به صفر برای رقابت‌های حرفه‌ای و استریم.
              </p>
              <button
                type="button"
                onClick={() => navigate({ page: 'products', category: 'headphones' })}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#7c3aed] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#9d5cf6]"
              >
                <Gamepad2 className="h-4 w-4" />
                خرید تجهیزات گیمینگ
              </button>
            </div>
            <div className="flex justify-center md:col-span-4">
              <img
                src={PROD_STUDIO_MAX_IMG}
                alt="تجهیزات گیمینگ و استودیویی"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-56 rounded-2xl border border-[#2a2a38] object-cover shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
