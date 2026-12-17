import React, { useState } from 'react';
import { ArrowRight, Eye, EyeOff, Info, LogIn, UserPlus } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const LoginPage: React.FC = () => {
  const { login, navigate, showToast } = useStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [remember, setRemember] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if ((email === 'admin@crescendo.store' && password === 'admin123') || (email && password.length >= 6)) {
      const isAdmin = email === 'admin@crescendo.store';
      const user = {
        name: isAdmin ? 'مدیر کرشندو' : email.split('@')[0],
        email,
        role: isAdmin ? ('admin' as const) : ('user' as const),
      };
      login(user);
      showToast(`خوش آمدید، ${user.name}!`, 'success');
      navigate({ page: isAdmin ? 'admin' : 'profile' });
    } else {
      showToast('ایمیل یا رمز عبور نامعتبر است (حداقل ۶ کاراکتر).', 'error');
    }
  };

  const fillDemoAdmin = () => {
    setEmail('admin@crescendo.store');
    setPassword('admin123');
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#0a0a0f] to-[#110a1f] px-4 pt-20 pb-12 sm:py-16">
      <button
        type="button"
        onClick={() => navigate({ page: 'home' })}
        className="absolute top-6 right-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#9898b4] hover:text-[#9d5cf6] sm:right-6"
      >
        <ArrowRight className="h-4 w-4" />
        بازگشت به فروشگاه
      </button>

      <div className="relative z-10 w-full max-w-md rounded-3xl border border-[#2a2a38] bg-[#16161f] p-6 shadow-2xl sm:p-10">
        <div className="mb-6 text-center">
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="font-brand text-2xl font-black tracking-widest text-white"
          >
            CRESC<span className="text-[#9d5cf6]">ENDO</span>
          </button>
        </div>

        <h1 className="mb-1.5 text-center text-2xl font-black text-white">خوش آمدید</h1>
        <p className="mb-7 text-center text-xs text-[#6c6c84]">وارد حساب کاربری کرشندو شوید</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">ایمیل</label>
            <input
              type="email"
              required
              dir="ltr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-4 py-3 text-sm text-white placeholder-[#6c6c84] focus:border-[#7c3aed] focus:outline-none"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-xs font-semibold text-[#9898b4]">رمز عبور</label>
              <button
                type="button"
                onClick={() => showToast('لینک بازیابی رمز عبور به ایمیل ارسال می‌شود.', 'info')}
                className="text-xs text-[#9d5cf6] hover:underline"
              >
                فراموشی رمز عبور؟
              </button>
            </div>
            <div className="relative">
              <input
                type={showPwd ? 'text' : 'password'}
                required
                dir="ltr"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] py-3 pr-4 pl-11 text-sm text-white placeholder-[#6c6c84] focus:border-[#7c3aed] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPwd((v) => !v)}
                aria-label="نمایش رمز عبور"
                className="absolute top-1/2 left-3 -translate-y-1/2 text-[#6c6c84] hover:text-white"
              >
                {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2 text-xs text-[#9898b4]">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="accent-[#7c3aed]"
            />
            مرا به خاطر بسپار
          </label>

          <button
            type="submit"
            className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#7c3aed] py-3 text-sm font-bold text-white shadow-[0_6px_20px_rgba(124,58,237,0.4)] hover:bg-[#9d5cf6]"
          >
            <LogIn className="h-4 w-4" />
            ورود به حساب
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-[#6c6c84]">
          حساب کاربری ندارید؟{' '}
          <button
            type="button"
            onClick={() => navigate({ page: 'register' })}
            className="font-bold text-[#9d5cf6] hover:underline"
          >
            ایجاد حساب جدید
          </button>
        </p>

        <div className="mt-6 rounded-2xl border border-[#7c3aed]/25 bg-[#7c3aed]/10 p-4">
          <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9d5cf6]">
              <Info className="h-3.5 w-3.5 shrink-0" />
              اطلاعات ورود آزمایشی (مدیر)
            </span>
            <button
              type="button"
              onClick={fillDemoAdmin}
              className="rounded-lg bg-[#7c3aed]/25 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#7c3aed]"
            >
              تکمیل خودکار
            </button>
          </div>
          <div className="font-mono-code break-all text-xs text-[#9898b4]">admin@crescendo.store · admin123</div>
        </div>
      </div>
    </div>
  );
};

export const RegisterPage: React.FC = () => {
  const { login, navigate, showToast } = useStore();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPwd, setShowPwd] = useState(false);

  const getStrengthScore = (val: string) => {
    let score = 0;
    if (val.length >= 8) score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;
    return score;
  };

  const score = getStrengthScore(password);
  const strengthLabels = ['ضعیف', 'متوسط', 'خوب', 'قوی'];
  const strengthColors = ['bg-rose-500', 'bg-amber-500', 'bg-[#06b6d4]', 'bg-emerald-500'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) {
      showToast('رمز عبور و تکرار آن یکسان نیستند.', 'error');
      return;
    }
    if (password.length < 8) {
      showToast('رمز عبور باید حداقل ۸ کاراکتر باشد.', 'error');
      return;
    }
    const user = {
      name: `${firstName} ${lastName}`.trim(),
      email,
      role: 'user' as const,
    };
    login(user);
    showToast(`حساب کاربری شما ساخته شد. خوش آمدید ${user.name}!`, 'success');
    navigate({ page: 'profile' });
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#0a0a0f] to-[#110a1f] px-4 pt-20 pb-12 sm:py-16">
      <button
        type="button"
        onClick={() => navigate({ page: 'home' })}
        className="absolute top-6 right-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#9898b4] hover:text-[#9d5cf6] sm:right-6"
      >
        <ArrowRight className="h-4 w-4" />
        بازگشت به فروشگاه
      </button>

      <div className="relative z-10 w-full max-w-lg rounded-3xl border border-[#2a2a38] bg-[#16161f] p-6 shadow-2xl sm:p-10">
        <div className="mb-6 text-center">
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="font-brand text-2xl font-black tracking-widest text-white"
          >
            CRESC<span className="text-[#9d5cf6]">ENDO</span>
          </button>
        </div>

        <h1 className="mb-1.5 text-center text-2xl font-black text-white">ساخت حساب کاربری</h1>
        <p className="mb-7 text-center text-xs text-[#6c6c84]">به خانواده کرشندو بپیوندید</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">نام</label>
              <input
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="علی"
                className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-4 py-2.5 text-sm text-white focus:border-[#7c3aed] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">نام خانوادگی</label>
              <input
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="رضایی"
                className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-4 py-2.5 text-sm text-white focus:border-[#7c3aed] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">ایمیل</label>
            <input
              type="email"
              required
              dir="ltr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-4 py-2.5 text-sm text-white focus:border-[#7c3aed] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">رمز عبور</label>
            <div className="relative">
              <input
                type={showPwd ? 'text' : 'password'}
                required
                dir="ltr"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="حداقل ۸ کاراکتر"
                className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] py-2.5 pr-4 pl-11 text-sm text-white focus:border-[#7c3aed] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPwd((v) => !v)}
                className="absolute top-1/2 left-3 -translate-y-1/2 text-[#6c6c84] hover:text-white"
              >
                {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <div className="mt-2 flex gap-1.5">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className={`h-1 flex-1 rounded-full ${
                    n <= score ? strengthColors[score - 1] : 'bg-[#2a2a38]'
                  }`}
                />
              ))}
            </div>
            {password && (
              <div className="mt-1 text-[11px] text-[#9898b4]">
                قدرت رمز عبور: {strengthLabels[Math.max(0, score - 1)]}
              </div>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">تکرار رمز عبور</label>
            <input
              type="password"
              required
              dir="ltr"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="تکرار رمز عبور"
              className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-4 py-2.5 text-sm text-white focus:border-[#7c3aed] focus:outline-none"
            />
          </div>

          <label className="flex cursor-pointer items-center gap-2 text-xs text-[#9898b4]">
            <input type="checkbox" required className="accent-[#7c3aed]" />
            قوانین و حریم خصوصی کرشندو را می‌پذیرم.
          </label>

          <button
            type="submit"
            className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#7c3aed] py-3 text-sm font-bold text-white shadow-[0_6px_20px_rgba(124,58,237,0.4)] hover:bg-[#9d5cf6]"
          >
            <UserPlus className="h-4 w-4" />
            ایجاد حساب کاربری
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-[#6c6c84]">
          قبلاً ثبت‌نام کرده‌اید؟{' '}
          <button
            type="button"
            onClick={() => navigate({ page: 'login' })}
            className="font-bold text-[#9d5cf6] hover:underline"
          >
            وارد شوید
          </button>
        </p>
      </div>
    </div>
  );
};
