import React, { useState } from 'react';
import {
  Bell,
  Briefcase,
  Check,
  ChevronLeft,
  Heart,
  Home,
  Lock,
  LogIn,
  LogOut,
  MapPin,
  Package,
  Pencil,
  Plus,
  ShieldCheck,
  Trash2,
  User,
} from 'lucide-react';
import { formatNumberFa } from '../data/storeData';
import { useStore } from '../context/StoreContext';

export const ProfilePage: React.FC = () => {
  const { currentUser, updateProfile, logout, wishlist, orders, navigate, showToast } = useStore();
  const [activeTab, setActiveTab] = useState<'info' | 'address' | 'security' | 'notif'>('info');
  const [editing, setEditing] = useState(false);

  const [firstName, setFirstName] = useState(currentUser?.name.split(' ')[0] || '');
  const [lastName, setLastName] = useState(currentUser?.name.split(' ').slice(1).join(' ') || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState(currentUser?.phone || '۰۹۱۲۳۴۵۶۷۸۹');
  const [bio, setBio] = useState(currentUser?.bio || 'علاقه‌مند به تجهیزات صوتی استودیویی و موسیقی بی‌کلام');
  const [twoFactor, setTwoFactor] = useState(false);
  const [notifs, setNotifs] = useState([
    { title: 'به‌روزرسانی سفارش‌ها', desc: 'دریافت پیام تغییر وضعیت ارسال مرسوله', enabled: true },
    { title: 'تخفیف‌ها و جشنواره‌ها', desc: 'اطلاع از کدهای تخفیف اختصاصی اعضای کرشندو', enabled: true },
    { title: 'محصولات جدید', desc: 'معرفی زودهنگام مدل‌های تازه وارد شده به فروشگاه', enabled: false },
    { title: 'خبرنامه هفتگی', desc: 'خلاصه مقالات و راهنمای انتخاب تجهیزات صوتی', enabled: false },
    { title: 'هشدارهای امنیتی', desc: 'اطلاع‌رسانی ورودهای جدید به حساب کاربری', enabled: true },
  ]);

  if (!currentUser) {
    return (
      <div className="pt-20">
        <div className="mx-auto max-w-xl px-4 py-24 text-center">
          <div className="rounded-3xl border border-[#2a2a38] bg-[#16161f] p-10">
            <User className="mx-auto mb-4 h-14 w-14 text-[#6c6c84]" />
            <h2 className="mb-2 text-xl font-bold text-white">لطفاً وارد حساب کاربری شوید</h2>
            <p className="mb-6 text-sm text-[#9898b4]">برای مشاهده پروفایل و مدیریت سفارش‌ها ابتدا وارد شوید.</p>
            <button
              type="button"
              onClick={() => navigate({ page: 'login' })}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#7c3aed] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#9d5cf6]"
            >
              <LogIn className="h-4 w-4" />
              ورود به حساب
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: `${firstName} ${lastName}`.trim(),
      email,
      phone,
      bio,
    });
    setEditing(false);
  };

  return (
    <div className="pt-16">
      <div className="border-b border-[#2a2a38] bg-gradient-to-br from-[#0a0a0f] to-[#110b20] py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-[#6c6c84]">
            <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#9d5cf6]">
              خانه
            </button>
            <ChevronLeft className="h-3.5 w-3.5" />
            <span className="font-medium text-[#f1f1f8]">پروفایل کاربری</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Sidebar */}
          <aside className="min-w-0 space-y-4 lg:col-span-3">
            <div className="rounded-3xl border border-[#2a2a38] bg-[#16161f] p-6 text-center">
              <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#7c3aed] bg-gradient-to-br from-[#7c3aed]/30 to-[#06b6d4]/20 text-3xl font-black text-white shadow-[0_0_28px_rgba(124,58,237,0.3)]">
                {currentUser.name[0]}
              </div>
              <h2 className="mb-1 text-base font-bold text-white">{currentUser.name}</h2>
              <div className="font-mono-code mb-3 truncate text-xs text-[#6c6c84]">{currentUser.email}</div>
              <span className="text-xs font-bold text-[#9d5cf6]">
                {currentUser.role === 'admin' ? 'مدیر فروشگاه' : 'عضو ویژه کرشندو'}
              </span>
            </div>

            <div className="rounded-2xl border border-[#2a2a38] bg-[#16161f] p-2.5">
              {[
                { id: 'info' as const, label: 'اطلاعات شخصی', icon: User },
                { id: 'address' as const, label: 'آدرس‌های ذخیره‌شده', icon: MapPin },
                { id: 'security' as const, label: 'امنیت و رمز عبور', icon: ShieldCheck },
                { id: 'notif' as const, label: 'تنظیمات اعلان‌ها', icon: Bell },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-right text-sm font-medium transition-colors ${
                      activeTab === item.id
                        ? 'bg-[#7c3aed]/15 text-[#9d5cf6]'
                        : 'text-[#9898b4] hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => navigate({ page: 'orders' })}
                className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-right text-sm font-medium text-[#9898b4] hover:bg-white/5 hover:text-white"
              >
                <Package className="h-4 w-4" />
                سفارش‌های من
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'wishlist' })}
                className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-right text-sm font-medium text-[#9898b4] hover:bg-white/5 hover:text-white"
              >
                <Heart className="h-4 w-4" />
                علاقه‌مندی‌ها
              </button>

              <div className="my-2 border-t border-[#2a2a38]" />

              <button
                type="button"
                onClick={logout}
                className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-right text-sm font-medium text-rose-400 hover:bg-rose-500/10"
              >
                <LogOut className="h-4 w-4" />
                خروج از حساب
              </button>
            </div>
          </aside>

          {/* Main Area */}
          <div className="min-w-0 lg:col-span-9">
            {/* Stats */}
            <div className="mb-6 grid grid-cols-3 gap-2.5 sm:gap-4">
              <div className="rounded-2xl border border-[#2a2a38] bg-[#16161f] p-3 text-center sm:p-5">
                <div className="text-xl font-black text-white tabular-nums sm:text-2xl">{formatNumberFa(orders.length)}</div>
                <div className="text-[11px] text-[#6c6c84] sm:text-xs">سفارش ثبت‌شده</div>
              </div>
              <div className="rounded-2xl border border-[#2a2a38] bg-[#16161f] p-3 text-center sm:p-5">
                <div className="text-xl font-black text-white tabular-nums sm:text-2xl">{formatNumberFa(wishlist.length)}</div>
                <div className="text-[11px] text-[#6c6c84] sm:text-xs">علاقه‌مندی‌ها</div>
              </div>
              <div className="rounded-2xl border border-[#2a2a38] bg-[#16161f] p-3 text-center sm:p-5">
                <div className="text-xl font-black text-white tabular-nums sm:text-2xl">{formatNumberFa(320)}</div>
                <div className="text-[11px] text-[#6c6c84] sm:text-xs">امتیاز باشگاه</div>
              </div>
            </div>

            {activeTab === 'info' && (
              <div className="rounded-3xl border border-[#2a2a38] bg-[#16161f] p-6">
                <div className="mb-6 flex items-center justify-between">
                  <h3 className="text-base font-bold text-white">اطلاعات شخصی</h3>
                  {!editing && (
                    <button
                      type="button"
                      onClick={() => setEditing(true)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#7c3aed] px-4 py-1.5 text-xs font-semibold text-[#9d5cf6] hover:bg-[#7c3aed] hover:text-white"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      ویرایش
                    </button>
                  )}
                </div>

                <form onSubmit={handleSaveProfile} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">نام</label>
                    <input
                      type="text"
                      disabled={!editing}
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-4 py-2.5 text-sm text-white disabled:opacity-65 focus:border-[#7c3aed] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">نام خانوادگی</label>
                    <input
                      type="text"
                      disabled={!editing}
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-4 py-2.5 text-sm text-white disabled:opacity-65 focus:border-[#7c3aed] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">ایمیل</label>
                    <input
                      type="email"
                      disabled={!editing}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-4 py-2.5 text-sm text-white disabled:opacity-65 focus:border-[#7c3aed] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">شماره تماس</label>
                    <input
                      type="tel"
                      disabled={!editing}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-4 py-2.5 text-sm text-white tabular-nums disabled:opacity-65 focus:border-[#7c3aed] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">درباره من</label>
                    <textarea
                      rows={3}
                      disabled={!editing}
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-4 py-2.5 text-sm text-white disabled:opacity-65 focus:border-[#7c3aed] focus:outline-none"
                    />
                  </div>

                  {editing && (
                    <div className="flex gap-3 sm:col-span-2">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-full bg-[#7c3aed] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#9d5cf6]"
                      >
                        <Check className="h-4 w-4" />
                        ذخیره تغییرات
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditing(false)}
                        className="rounded-full border border-[#2a2a38] px-6 py-2.5 text-xs font-semibold text-[#9898b4] hover:text-white"
                      >
                        انصراف
                      </button>
                    </div>
                  )}
                </form>
              </div>
            )}

            {activeTab === 'address' && (
              <div className="rounded-3xl border border-[#2a2a38] bg-[#16161f] p-6">
                <div className="mb-6 flex items-center justify-between">
                  <h3 className="text-base font-bold text-white">آدرس‌های ذخیره‌شده</h3>
                  <button
                    type="button"
                    onClick={() => showToast('فرم افزودن آدرس جدید آماده ثبت است.', 'info')}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#7c3aed] px-4 py-2 text-xs font-bold text-white hover:bg-[#9d5cf6]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    افزودن آدرس
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {[
                    {
                      label: 'منزل',
                      icon: Home,
                      lines: ['تهران، خیابان ولیعصر، کوچه صبا، پلاک ۲۴', 'کد پستی: ۱۹۶۷۸۳۴۱۲۱', 'تلفن: ۰۹۱۲۳۴۵۶۷۸۹'],
                      isDefault: true,
                    },
                    {
                      label: 'محل کار',
                      icon: Briefcase,
                      lines: ['تهران، سعادت‌آباد، بلوار فرهنگ، پلاک ۸۲', 'کد پستی: ۱۹۹۷۸۵۴۳۲۱', 'تلفن: ۰۲۱-۸۸۵۵۴۴۳۳'],
                      isDefault: false,
                    },
                  ].map((addr) => {
                    const Icon = addr.icon;
                    return (
                      <div key={addr.label} className="rounded-2xl border border-[#2a2a38] bg-[#111118] p-5">
                        <div className="mb-3 flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9d5cf6]">
                            <Icon className="h-4 w-4" />
                            {addr.label}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              aria-label="ویرایش آدرس"
                              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#2a2a38] text-[#9898b4] hover:text-white"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              aria-label="حذف آدرس"
                              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#2a2a38] text-rose-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                        <div className="space-y-1 text-xs leading-relaxed text-[#9898b4]">
                          {addr.lines.map((line) => (
                            <div key={line}>{line}</div>
                          ))}
                        </div>
                        {addr.isDefault && (
                          <div className="mt-3 text-[11px] font-bold text-emerald-400">آدرس پیش‌فرض</div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="rounded-3xl border border-[#2a2a38] bg-[#16161f] p-6">
                <h3 className="mb-6 text-base font-bold text-white">تنظیمات امنیت</h3>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    showToast('رمز عبور با موفقیت تغییر یافت.', 'success');
                  }}
                  className="mb-8 space-y-4"
                >
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">رمز عبور فعلی</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-4 py-2.5 text-sm text-white focus:border-[#7c3aed] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">رمز عبور جدید</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-4 py-2.5 text-sm text-white focus:border-[#7c3aed] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">تکرار رمز عبور جدید</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-4 py-2.5 text-sm text-white focus:border-[#7c3aed] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#7c3aed] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#9d5cf6]"
                  >
                    <Lock className="h-4 w-4" />
                    به‌روزرسانی رمز عبور
                  </button>
                </form>

                <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#2a2a38] bg-[#111118] p-4">
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-white">احراز هویت دو مرحله‌ای</div>
                    <div className="text-xs text-[#6c6c84]">افزودن لایه امنیتی اضافه هنگام ورود</div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={twoFactor}
                    onClick={() => setTwoFactor((v) => !v)}
                    className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                      twoFactor ? 'bg-[#7c3aed]' : 'bg-[#2a2a38]'
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${
                        twoFactor ? 'left-0.5' : 'right-0.5'
                      }`}
                    />
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'notif' && (
              <div className="rounded-3xl border border-[#2a2a38] bg-[#16161f] p-6">
                <h3 className="mb-6 text-base font-bold text-white">تنظیمات اعلان‌ها</h3>
                <div className="space-y-3">
                  {notifs.map((n, idx) => (
                    <div
                      key={n.title}
                      className="flex items-center justify-between rounded-2xl border border-[#2a2a38] bg-[#111118] p-4"
                    >
                      <div>
                        <div className="text-sm font-bold text-white">{n.title}</div>
                        <div className="text-xs text-[#6c6c84]">{n.desc}</div>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={n.enabled}
                        onClick={() =>
                          setNotifs((prev) =>
                            prev.map((item, i) => (i === idx ? { ...item, enabled: !item.enabled } : item))
                          )
                        }
                        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                          n.enabled ? 'bg-[#7c3aed]' : 'bg-[#2a2a38]'
                        }`}
                      >
                        <span
                          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${
                            n.enabled ? 'left-0.5' : 'right-0.5'
                          }`}
                        />
                      </button>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => showToast('تنظیمات اعلان‌ها ذخیره شد.', 'success')}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#7c3aed] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#9d5cf6]"
                >
                  <Check className="h-4 w-4" />
                  ذخیره تنظیمات
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
