import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  Lock,
  MapPin,
  Package,
  ShieldCheck,
  Smartphone,
  Truck,
} from 'lucide-react';
import { formatNumberFa, formatPriceFa, toFaDigits } from '../data/storeData';
import { useStore } from '../context/StoreContext';
import { ProductVisual } from '../components/ProductVisual';

export const CheckoutPage: React.FC = () => {
  const { cart, cartTotal, settings, currentUser, placeNewOrder, navigate } = useStore();

  const [step, setStep] = useState<'shipping' | 'payment' | 'success'>('shipping');
  const [firstName, setFirstName] = useState(currentUser?.name.split(' ')[0] || 'علی');
  const [lastName, setLastName] = useState(currentUser?.name.split(' ').slice(1).join(' ') || 'رضایی');
  const [email, setEmail] = useState(currentUser?.email || 'ali@example.com');
  const [phone, setPhone] = useState('۰۹۱۲۳۴۵۶۷۸۹');
  const [address1, setAddress1] = useState('خیابان ولیعصر، نبش کوچه صبا، پلاک ۲۴');
  const [city, setCity] = useState('تهران');
  const [postalCode, setPostalCode] = useState('۱۹۶۷۸۳۴۱۲۱');
  const [shippingMethod, setShippingMethod] = useState<'free' | 'express' | 'overnight'>('free');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'gateway' | 'wallet'>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [placedOrderId, setPlacedOrderId] = useState('');

  const subtotal = cartTotal;
  const shippingCost =
    shippingMethod === 'express'
      ? 290000
      : shippingMethod === 'overnight'
        ? 480000
        : subtotal >= settings.freeShippingThreshold || subtotal === 0
          ? 0
          : 150000;
  const tax = Math.round(subtotal * (settings.taxPercent / 100));
  const total = subtotal + shippingCost + tax;

  const formatCardNumber = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    setCardNumber(digits.replace(/(\d{4})(?=\d)/g, '$1 '));
  };

  const formatExpiry = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 2) {
      setExpiry(`${digits.slice(0, 2)} / ${digits.slice(2)}`);
    } else {
      setExpiry(digits);
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const itemCount = cart.reduce((sum, item) => sum + item.qty, 0) || 1;
    const productIds = cart.map((item) => item.id);
    const created = placeNewOrder(`${firstName} ${lastName}`.trim(), total || 6850000, productIds, itemCount);
    setPlacedOrderId(created.id);
    setStep('success');
  };

  const steps = [
    { key: 'cart', label: 'سبد خرید', num: '۱', done: true, active: false },
    { key: 'shipping', label: 'اطلاعات ارسال', num: '۲', done: step !== 'shipping', active: step === 'shipping' },
    { key: 'payment', label: 'پرداخت', num: '۳', done: step === 'success', active: step === 'payment' },
    { key: 'confirm', label: 'تایید نهایی', num: '۴', done: step === 'success', active: step === 'success' },
  ];

  return (
    <div className="pt-16">
      <div className="border-b border-[#2a2a38] bg-gradient-to-br from-[#0a0a0f] to-[#110b20] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="mb-6 text-2xl font-black text-white sm:text-3xl">تسویه حساب</h1>

          {/* 4-Step Wizard Indicator */}
          <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center">
            {steps.map((s, idx) => (
              <React.Fragment key={s.key}>
                <div className="flex items-center gap-2">
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold transition-colors sm:h-9 sm:w-9 ${
                      s.done
                        ? 'border-emerald-500 bg-emerald-500 text-white'
                        : s.active
                          ? 'border-[#7c3aed] bg-[#7c3aed] text-white shadow-[0_0_16px_rgba(124,58,237,0.45)]'
                          : 'border-[#2a2a38] bg-[#16161f] text-[#6c6c84]'
                    }`}
                  >
                    {s.done ? <Check className="h-4 w-4" /> : s.num}
                  </div>
                  <span className={`text-xs font-semibold sm:text-sm ${s.active || s.done ? 'text-white' : 'text-[#6c6c84]'}`}>
                    {s.label}
                  </span>
                </div>
                {idx < steps.length - 1 && (
                  <div className={`hidden h-0.5 flex-1 sm:block ${s.done ? 'bg-[#7c3aed]' : 'bg-[#2a2a38]'}`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className={`min-w-0 ${step === 'success' ? 'lg:col-span-12' : 'lg:col-span-7'}`}>
            {step === 'shipping' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setStep('payment');
                }}
                className="space-y-6"
              >
                <div className="rounded-2xl border border-[#2a2a38] bg-[#16161f] p-6">
                  <h2 className="mb-5 flex items-center gap-2 text-base font-bold text-white">
                    <MapPin className="h-5 w-5 text-[#9d5cf6]" />
                    نشانی تحویل گیرنده
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">نام</label>
                      <input
                        type="text"
                        required
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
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
                        className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-4 py-2.5 text-sm text-white focus:border-[#7c3aed] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">ایمیل</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-4 py-2.5 text-sm text-white focus:border-[#7c3aed] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">شماره تماس</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-4 py-2.5 text-sm text-white tabular-nums focus:border-[#7c3aed] focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">آدرس کامل</label>
                      <input
                        type="text"
                        required
                        value={address1}
                        onChange={(e) => setAddress1(e.target.value)}
                        className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-4 py-2.5 text-sm text-white focus:border-[#7c3aed] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">شهر</label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-4 py-2.5 text-sm text-white focus:border-[#7c3aed] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">کد پستی</label>
                      <input
                        type="text"
                        required
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-4 py-2.5 text-sm text-white tabular-nums focus:border-[#7c3aed] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#2a2a38] bg-[#16161f] p-6">
                  <h2 className="mb-5 flex items-center gap-2 text-base font-bold text-white">
                    <Truck className="h-5 w-5 text-[#9d5cf6]" />
                    روش ارسال
                  </h2>
                  <div className="space-y-2.5">
                    {[
                      { id: 'free' as const, title: 'ارسال استاندارد', desc: '۳ تا ۵ روز کاری', cost: subtotal >= settings.freeShippingThreshold ? 'رایگان' : formatPriceFa(150000) },
                      { id: 'express' as const, title: 'پست پیشتاز ویژه', desc: '۱ تا ۲ روز کاری', cost: formatPriceFa(290000) },
                      { id: 'overnight' as const, title: 'پیک فوری همان‌روز (تهران)', desc: 'تحویل تا ۳ ساعت آینده', cost: formatPriceFa(480000) },
                    ].map((opt) => (
                      <label
                        key={opt.id}
                        className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition-colors ${
                          shippingMethod === opt.id
                            ? 'border-[#7c3aed] bg-[#7c3aed]/10'
                            : 'border-[#2a2a38] bg-[#111118]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="shippingMethod"
                          checked={shippingMethod === opt.id}
                          onChange={() => setShippingMethod(opt.id)}
                          className="accent-[#7c3aed]"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-bold text-white">{opt.title}</div>
                          <div className="text-xs text-[#6c6c84]">{opt.desc}</div>
                        </div>
                        <span className="text-xs font-bold text-emerald-400 tabular-nums">{opt.cost}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#7c3aed] px-7 py-3 text-sm font-bold text-white shadow-[0_6px_20px_rgba(124,58,237,0.4)] hover:bg-[#9d5cf6]"
                >
                  ادامه و انتخاب روش پرداخت
                  <ArrowLeft className="h-4 w-4" />
                </button>
              </form>
            )}

            {step === 'payment' && (
              <form onSubmit={handlePlaceOrder} className="space-y-6">
                <div className="rounded-2xl border border-[#2a2a38] bg-[#16161f] p-6">
                  <h2 className="mb-5 flex items-center gap-2 text-base font-bold text-white">
                    <CreditCard className="h-5 w-5 text-[#9d5cf6]" />
                    روش پرداخت
                  </h2>

                  <div className="mb-5 space-y-2.5">
                    {[
                      { id: 'card' as const, label: 'کارت بانکی (شتاب / اعتباری)', icon: CreditCard },
                      { id: 'gateway' as const, label: 'درگاه پرداخت اینترنتی شاپرک', icon: ShieldCheck },
                      { id: 'wallet' as const, label: 'پرداخت با کیف پول دیجیتال', icon: Smartphone },
                    ].map((pm) => {
                      const Icon = pm.icon;
                      return (
                        <label
                          key={pm.id}
                          className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition-colors ${
                            paymentMethod === pm.id
                              ? 'border-[#7c3aed] bg-[#7c3aed]/10'
                              : 'border-[#2a2a38] bg-[#111118]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="paymentMethod"
                            checked={paymentMethod === pm.id}
                            onChange={() => setPaymentMethod(pm.id)}
                            className="accent-[#7c3aed]"
                          />
                          <Icon className="h-5 w-5 text-[#9d5cf6]" />
                          <span className="text-sm font-semibold text-white">{pm.label}</span>
                        </label>
                      );
                    })}
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">شماره کارت ۱۶ رقمی</label>
                        <input
                          type="text"
                          dir="ltr"
                          value={cardNumber}
                          onChange={(e) => formatCardNumber(e.target.value)}
                          placeholder="6037 9974 1234 5678"
                          maxLength={19}
                          className="font-mono-code w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-4 py-2.5 text-sm text-white focus:border-[#7c3aed] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">تاریخ انقضا</label>
                        <input
                          type="text"
                          dir="ltr"
                          value={expiry}
                          onChange={(e) => formatExpiry(e.target.value)}
                          placeholder="08 / 08"
                          maxLength={7}
                          className="font-mono-code w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-4 py-2.5 text-sm text-white focus:border-[#7c3aed] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">کد CVV2</label>
                        <input
                          type="text"
                          dir="ltr"
                          value={cvv}
                          onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                          placeholder="•••"
                          maxLength={4}
                          className="font-mono-code w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-4 py-2.5 text-sm text-white focus:border-[#7c3aed] focus:outline-none"
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setStep('shipping')}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#2a2a38] px-6 py-3 text-sm font-semibold text-[#9898b4] hover:border-[#7c3aed] hover:text-white"
                  >
                    <ArrowRight className="h-4 w-4" />
                    بازگشت
                  </button>
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#7c3aed] px-6 py-3 text-sm font-bold text-white shadow-[0_6px_20px_rgba(124,58,237,0.4)] hover:bg-[#9d5cf6]"
                  >
                    <Lock className="h-4 w-4" />
                    پرداخت و ثبت نهایی سفارش
                  </button>
                </div>
              </form>
            )}

            {step === 'success' && (
              <div className="mx-auto max-w-xl rounded-3xl border border-[#2a2a38] bg-[#16161f] p-8 text-center sm:p-12">
                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border-2 border-emerald-500 bg-emerald-500/15 text-emerald-400">
                  <Check className="h-9 w-9" />
                </div>
                <h2 className="mb-2 text-2xl font-black text-white">سفارش شما با موفقیت ثبت شد!</h2>
                <p className="mb-6 text-sm text-[#9898b4]">
                  از خرید شما سپاسگزاریم. جزئیات سفارش به ایمیل شما ارسال شد و هم‌اکنون در حال پردازش است.
                </p>
                <div className="font-mono-code mb-6 rounded-xl border border-[#2a2a38] bg-[#111118] px-5 py-3 text-lg font-bold tracking-widest text-[#9d5cf6]">
                  #{placedOrderId}
                </div>
                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'orders' })}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#7c3aed] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#9d5cf6]"
                  >
                    <Package className="h-4 w-4" />
                    پیگیری سفارش
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'products' })}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#7c3aed] px-6 py-2.5 text-sm font-bold text-[#9d5cf6] hover:bg-[#7c3aed] hover:text-white"
                  >
                    ادامه خرید
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Summary Sidebar */}
          {step !== 'success' && (
            <div className="min-w-0 lg:col-span-5">
              <div className="sticky top-24 rounded-3xl border border-[#2a2a38] bg-[#16161f] p-5 sm:p-6">
                <h2 className="mb-5 text-base font-bold text-white">خلاصه اقلام سفارش</h2>
                {cart.length === 0 ? (
                  <p className="mb-4 text-xs text-[#6c6c84]">
                    سبد خرید شما خالی است؛ می‌توانید با ثبت سفارش نمونه فرآیند را آزمایش کنید.
                  </p>
                ) : (
                  <div className="mb-5 space-y-3">
                    {cart.slice(0, 4).map((item) => (
                      <div key={item.id} className="flex items-center gap-3">
                        <div className="h-13 w-13 shrink-0 overflow-hidden rounded-xl bg-[#111118]">
                          <ProductVisual product={item} className="h-full w-full" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-xs font-bold text-white">{item.name}</div>
                          <div className="text-[11px] text-[#6c6c84] tabular-nums">
                            {formatNumberFa(item.qty)} عدد
                          </div>
                        </div>
                        <div className="text-xs font-bold text-white tabular-nums">
                          {formatPriceFa(item.price * item.qty)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="space-y-2.5 border-t border-[#2a2a38] pt-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#9898b4]">جمع کل</span>
                    <span className="text-white tabular-nums">{formatPriceFa(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#9898b4]">هزینه ارسال</span>
                    <span className={`tabular-nums ${shippingCost === 0 ? 'text-emerald-400' : 'text-white'}`}>
                      {shippingCost === 0 ? 'رایگان' : formatPriceFa(shippingCost)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#9898b4]">مالیات</span>
                    <span className="text-white tabular-nums">{formatPriceFa(tax)}</span>
                  </div>
                  <div className="flex justify-between border-t border-[#2a2a38] pt-3">
                    <span className="font-extrabold text-white">مبلغ نهایی</span>
                    <span className="text-base font-black text-[#9d5cf6] tabular-nums">{formatPriceFa(total)}</span>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs text-[#6c6c84]">
                  <Lock className="h-3.5 w-3.5 text-emerald-400" />
                  <span>تراکنش امن با رمزنگاری استاندارد {toFaDigits(256)} بیتی SSL</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
