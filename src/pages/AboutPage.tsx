import React from 'react';
import {
  CheckCircle2,
  Gem,
  HeartPulse,
  ShieldCheck,
  ShoppingBag,
  UserPlus,
  Users,
  Zap,
} from 'lucide-react';
import {
  ABOUT_STUDIO_IMG,
  PROD_STUDIO_MAX_IMG,
  TEAM_MEMBERS,
  formatNumberFa,
  toFaDigits,
} from '../data/storeData';
import { useStore } from '../context/StoreContext';

export const AboutPage: React.FC = () => {
  const { navigate } = useStore();

  return (
    <div className="pt-16">
      {/* Story Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0a0a0f] via-[#110a1e] to-[#0a1428] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-6">
              <div className="mb-3 text-xs font-bold tracking-wider text-[#9d5cf6]">داستان ما</div>
              <h1 className="mb-5 text-3xl leading-snug font-black text-white sm:text-4xl lg:text-5xl">
                ساخته‌شده برای
                <br />
                <span className="gradient-text">عاشقان صدای اصیل</span>
              </h1>
              <p className="mb-6 max-w-lg text-sm leading-loose text-[#9898b4] sm:text-base">
                کرشندو در سال ۱۳۹۷ با یک باور ساده شکل گرفت: هر فردی شایسته آن است که موسیقی را دقیقاً همان‌گونه که هنرمند در استودیو خلق کرده تجربه کند؛ با شفافیت کامل، عمق احساسی و بدون هیچ‌گونه سازش بر سر کیفیت.
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2.5 text-xs text-[#9898b4]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#9d5cf6]" />
                  بیش از ۸ سال تجربه تخصصی
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#9d5cf6]" />
                  ۱۵۰ هزار+ مشتری رضایتمند
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#9d5cf6]" />
                  ارسال به سراسر کشور و منطقه
                </span>
              </div>
            </div>

            <div className="relative min-w-0 lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#2a2a38] shadow-2xl">
                <img
                  src={ABOUT_STUDIO_IMG}
                  alt="استودیو مهندسی صدای کرشندو"
                  referrerPolicy="no-referrer"
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
              <div className="mt-4 inline-flex items-center gap-3 rounded-2xl border border-[#2a2a38] bg-[#16161f] px-5 py-3 shadow-xl sm:absolute sm:-bottom-5 sm:right-6 sm:mt-0">
                <div className="text-2xl font-black text-white tabular-nums">
                  {toFaDigits('4.9')} <span className="text-base text-amber-400">★</span>
                </div>
                <div className="text-xs text-[#6c6c84]">میانگین رضایت خریداران</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-[#2a2a38] bg-[#111118] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 text-center md:grid-cols-4">
            {[
              { value: '۱۵۰K+', label: 'مشتری خوشحال' },
              { value: `${formatNumberFa(500)}+`, label: 'تنوع محصول' },
              { value: `${formatNumberFa(31)}`, label: 'استان تحت پوشش' },
              { value: `${toFaDigits(98)}٪`, label: 'نرخ رضایت' },
            ].map((s) => (
              <div key={s.label}>
                <div className="gradient-text text-3xl font-black tabular-nums sm:text-4xl">{s.value}</div>
                <div className="mt-1 text-xs text-[#6c6c84]">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#2a2a38] shadow-2xl">
                <img
                  src={PROD_STUDIO_MAX_IMG}
                  alt="هدفون مرجع استودیویی کرشندو"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
            <div className="min-w-0 lg:col-span-6">
              <div className="mb-2 text-xs font-bold text-[#9d5cf6]">ماموریت ما</div>
              <h2 className="mb-4 text-2xl font-black text-white sm:text-3xl">صدا بدون هیچ سازشی</h2>
              <p className="mb-4 text-sm leading-loose text-[#9898b4]">
                ما به‌طور مستقیم با برترین طراحان آکوستیک و تولیدکنندگان جهانی همکاری می‌کنیم تا محصولاتی را ارائه دهیم که کیفیتی فراتر از رده قیمتی خود داشته باشند. تک‌تک کالاهای موجود در کاتالوگ کرشندو پیش از عرضه توسط تیم مهندسی صدا آزموده می‌شوند.
              </p>
              <p className="mb-6 text-sm leading-loose text-[#9898b4]">
                تعهد ما فراتر از فروش است؛ هدف ما ساختن جامعه‌ای برای افرادی است که باور دارند صدای باکیفیت یکی از لذت‌های بنیادین زندگی است.
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-2xl border border-[#2a2a38] bg-[#16161f] p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7c3aed]/15 text-[#9d5cf6]">
                    <Gem className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-bold text-white">کیفیت ممتاز و مرجع</span>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-[#2a2a38] bg-[#16161f] p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7c3aed]/15 text-[#9d5cf6]">
                    <Users className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-bold text-white">جامعه محور و پاسخگو</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#111118] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <div className="mb-1 text-xs font-bold text-[#9d5cf6]">اصول ما</div>
            <h2 className="text-2xl font-black text-white sm:text-3xl">ارزش‌های کرشندو</h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                icon: HeartPulse,
                color: 'text-rose-400',
                title: 'عشق به کیفیت صدا',
                desc: 'هر تصمیمی که می‌گیریم با یک پرسش کلیدی آغاز می‌شود: آیا این انتخاب تجربه شنیداری موسیقی را بهتر می‌کند؟',
              },
              {
                icon: ShieldCheck,
                color: 'text-emerald-400',
                title: 'اصالت بی‌قیدوشرط',
                desc: 'ما تنها محصولاتی را عرضه می‌کنیم که با اطمینان کامل به نزدیک‌ترین دوستان خود پیشنهاد دهیم.',
              },
              {
                icon: Zap,
                color: 'text-amber-400',
                title: 'پیشگام در نوآوری',
                desc: 'همیشه به دنبال جدیدترین دستاوردهای مهندسی صدا، درایورها و پردازش دیجیتال پیش از فراگیر شدنشان هستیم.',
              },
            ].map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="rounded-2xl border border-[#2a2a38] bg-[#16161f] p-7 transition-colors hover:border-[#7c3aed]/40"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#111118] border border-[#2a2a38]">
                    <Icon className={`h-6 w-6 ${v.color}`} />
                  </div>
                  <h3 className="mb-2 text-base font-bold text-white">{v.title}</h3>
                  <p className="text-sm leading-relaxed text-[#9898b4]">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <div className="mb-1 text-xs font-bold text-[#9d5cf6]">تیم ما</div>
            <h2 className="text-2xl font-black text-white sm:text-3xl">آشنایی با اعضای کرشندو</h2>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-4">
            {TEAM_MEMBERS.map((m, idx) => (
              <div
                key={m.name}
                className="overflow-hidden rounded-3xl border border-[#2a2a38] bg-[#16161f] text-center transition-all hover:-translate-y-1 hover:border-[#7c3aed]/50"
              >
                <div
                  className="flex h-36 items-center justify-center bg-gradient-to-br from-[#1b162d] via-[#151523] to-[#101c28] sm:h-44"
                >
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-full border-2 text-lg font-black text-white sm:h-20 sm:w-20 sm:text-xl ${
                      idx % 2 === 0
                        ? 'border-[#7c3aed] bg-[#7c3aed]/20'
                        : 'border-[#06b6d4] bg-[#06b6d4]/20'
                    }`}
                  >
                    {m.initials}
                  </div>
                </div>
                <div className="p-3.5 sm:p-5">
                  <div className="text-xs font-bold text-white sm:text-sm">{m.name}</div>
                  <div className="mt-1 text-[11px] text-[#9d5cf6] sm:text-xs">{m.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#7c3aed]/30 bg-gradient-to-br from-[#0e0620] via-[#170936] to-[#0b1529] p-10 text-center">
            <div className="mb-2 text-xs font-bold text-[#9d5cf6]">به ما بپیوندید</div>
            <h2 className="mb-3 text-2xl font-black text-white sm:text-3xl">آماده ارتقای تجربه شنیداری خود هستید؟</h2>
            <p className="mb-7 text-sm text-[#9898b4]">
              به جمع بیش از ۱۵۰ هزار کاربر علاقه‌مند به صدای باکیفیت در کرشندو بپیوندید.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate({ page: 'products' })}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#7c3aed] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#9d5cf6]"
              >
                <ShoppingBag className="h-4 w-4" />
                مشاهده فروشگاه
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'register' })}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#7c3aed] px-6 py-2.5 text-sm font-bold text-[#9d5cf6] hover:bg-[#7c3aed] hover:text-white"
              >
                <UserPlus className="h-4 w-4" />
                ساخت حساب کاربری
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
