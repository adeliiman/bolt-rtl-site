import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  CreditCard,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { formatNumberFa, formatPriceFa } from '../data/storeData';
import { useStore } from '../context/StoreContext';
import { ProductVisual } from '../components/ProductVisual';

export const CartPage: React.FC = () => {
  const {
    cart,
    cartTotal,
    cartCount,
    updateCartQty,
    removeFromCart,
    clearCart,
    navigate,
    settings,
    showToast,
  } = useStore();

  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const subtotal = cartTotal;
  const shipping = subtotal === 0 || subtotal >= settings.freeShippingThreshold ? 0 : 150000;
  const tax = Math.round(subtotal * (settings.taxPercent / 100));
  const finalTotal = Math.max(0, subtotal + shipping + tax - discount);

  const applyCoupon = () => {
    const code = couponCode.trim().toUpperCase();
    if (code === 'SAVE10' || code === 'CRESCENDO10') {
      setDiscount(Math.round(subtotal * 0.1));
      showToast('کد تخفیف ۱۰٪ با موفقیت اعمال شد.', 'success');
    } else if (code === 'AUDIO20') {
      setDiscount(500000);
      showToast('تخفیف ۵۰۰٬۰۰۰ تومانی اعمال شد.', 'success');
    } else {
      showToast('کد تخفیف وارد شده معتبر نیست.', 'error');
    }
  };

  return (
    <div className="pt-16">
      <div className="border-b border-[#2a2a38] bg-gradient-to-br from-[#0a0a0f] to-[#110b20] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-2 flex items-center gap-2 text-xs text-[#6c6c84]">
            <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#9d5cf6]">
              خانه
            </button>
            <ChevronLeft className="h-3.5 w-3.5" />
            <span className="font-medium text-[#f1f1f8]">سبد خرید</span>
          </div>
          <h1 className="text-2xl font-black text-white sm:text-3xl">سبد خرید</h1>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {cart.length === 0 ? (
          <div className="rounded-3xl border border-[#2a2a38] bg-[#16161f] px-6 py-20 text-center">
            <ShoppingBag className="mx-auto mb-4 h-14 w-14 text-[#6c6c84]" />
            <h2 className="mb-2 text-xl font-bold text-white">سبد خرید شما خالی است</h2>
            <p className="mb-6 text-sm text-[#9898b4]">هنوز محصولی به سبد خرید خود اضافه نکرده‌اید.</p>
            <button
              type="button"
              onClick={() => navigate({ page: 'products' })}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#7c3aed] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#9d5cf6]"
            >
              <ArrowRight className="h-4 w-4" />
              بازگشت به فروشگاه
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-8">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm text-[#9898b4]">
                  <strong className="text-white tabular-nums">{formatNumberFa(cartCount)}</strong> کالا در سبد خرید شما
                </span>
                <button
                  type="button"
                  onClick={clearCart}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#2a2a38] px-4 py-1.5 text-xs font-medium text-[#9898b4] transition-colors hover:border-rose-500/50 hover:text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  خالی کردن سبد
                </button>
              </div>

              <div className="space-y-3.5">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-4 rounded-2xl border border-[#2a2a38] bg-[#16161f] p-4 transition-colors hover:border-[#7c3aed]/40 sm:flex-row sm:items-center"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3.5">
                      <div
                        onClick={() => navigate({ page: 'product-detail', productId: item.id })}
                        className="h-18 w-18 shrink-0 cursor-pointer overflow-hidden rounded-xl bg-[#111118] sm:h-20 sm:w-20"
                      >
                        <ProductVisual product={item} className="h-full w-full" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="font-mono-code mb-0.5 text-[11px] font-semibold text-[#6c6c84]">
                          {item.brand}
                        </div>
                        <button
                          type="button"
                          onClick={() => navigate({ page: 'product-detail', productId: item.id })}
                          className="block w-full truncate text-right text-sm font-bold text-white hover:text-[#9d5cf6]"
                        >
                          {item.name}
                        </button>
                        <div className="mt-1 text-xs text-[#6c6c84] tabular-nums">
                          {formatPriceFa(item.price)} × {formatNumberFa(item.qty)}
                          {item.selectedColor ? ` · ${item.selectedColor}` : ''}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 border-t border-[#2a2a38]/70 pt-3 sm:border-t-0 sm:pt-0">
                      <div className="flex items-center gap-2 rounded-xl border border-[#2a2a38] bg-[#111118] p-1">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.id, -1)}
                          aria-label="کاهش"
                          className="flex h-7 w-7 items-center justify-center rounded-lg text-white hover:bg-white/5"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-6 text-center text-sm font-bold text-white tabular-nums">
                          {formatNumberFa(item.qty)}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.id, 1)}
                          aria-label="افزایش"
                          className="flex h-7 w-7 items-center justify-center rounded-lg text-white hover:bg-white/5"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="text-left text-sm font-extrabold text-white tabular-nums sm:min-w-[110px]">
                        {formatPriceFa(item.price * item.qty)}
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        aria-label="حذف کالا"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#2a2a38] text-rose-400 transition-colors hover:border-rose-500/50 hover:bg-rose-500/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="min-w-0 lg:col-span-4">
              <div className="sticky top-24 rounded-3xl border border-[#2a2a38] bg-[#16161f] p-5 sm:p-6">
                <h2 className="mb-5 text-lg font-extrabold text-white">خلاصه سفارش</h2>

                <div className="space-y-3 border-b border-[#2a2a38] pb-4 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[#9898b4]">جمع کل کالاها</span>
                    <span className="font-semibold text-white tabular-nums">{formatPriceFa(subtotal)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#9898b4]">هزینه ارسال</span>
                    <span className={`font-semibold tabular-nums ${shipping === 0 ? 'text-emerald-400' : 'text-white'}`}>
                      {shipping === 0 ? 'رایگان' : formatPriceFa(shipping)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#9898b4]">مالیات ({formatNumberFa(settings.taxPercent)}٪)</span>
                    <span className="font-semibold text-white tabular-nums">{formatPriceFa(tax)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex items-center justify-between">
                      <span className="text-emerald-400">تخفیف اعمال‌شده</span>
                      <span className="font-semibold text-emerald-400 tabular-nums">-{formatPriceFa(discount)}</span>
                    </div>
                  )}
                </div>

                {/* Coupon */}
                <div className="border-b border-[#2a2a38] py-4">
                  <div className="mb-2 text-xs text-[#9898b4]">کد تخفیف (نمونه: SAVE10 یا AUDIO20)</div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="کد تخفیف را وارد کنید"
                      className="font-mono-code min-w-0 flex-1 rounded-xl border border-[#2a2a38] bg-[#111118] px-3.5 py-2 text-xs text-white placeholder-[#6c6c84] focus:border-[#7c3aed] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={applyCoupon}
                      className="rounded-xl bg-[#7c3aed] px-4 py-2 text-xs font-bold text-white hover:bg-[#9d5cf6] whitespace-nowrap shrink-0"
                    >
                      اعمال
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between py-4">
                  <span className="text-base font-extrabold text-white">مبلغ قابل پرداخت</span>
                  <span className="text-lg font-black text-[#9d5cf6] tabular-nums">{formatPriceFa(finalTotal)}</span>
                </div>

                <button
                  type="button"
                  onClick={() => navigate({ page: 'checkout' })}
                  className="mb-2.5 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#7c3aed] px-6 py-3 text-sm font-bold text-white shadow-[0_6px_22px_rgba(124,58,237,0.4)] transition-colors hover:bg-[#9d5cf6]"
                >
                  <CreditCard className="h-4 w-4" />
                  ادامه و تسویه حساب
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'products' })}
                  className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full border border-[#2a2a38] px-6 py-2.5 text-xs font-semibold text-[#9898b4] transition-colors hover:border-[#7c3aed] hover:text-white"
                >
                  <ArrowRight className="h-4 w-4" />
                  ادامه خرید
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
