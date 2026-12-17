import React from 'react';
import { ChevronLeft, Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { BADGE_LABELS, formatNumberFa, formatPriceFa } from '../data/storeData';
import { useStore } from '../context/StoreContext';
import { StarRating } from '../components/ProductCard';
import { ProductVisual } from '../components/ProductVisual';

export const WishlistPage: React.FC = () => {
  const { wishlist, removeFromWishlist, addToCart, navigate, showToast } = useStore();

  const handleAddAll = () => {
    wishlist.forEach((p) => addToCart(p.id, 1));
    showToast('تمام کالاهای علاقه‌مندی به سبد خرید اضافه شدند.', 'success');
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
            <span className="font-medium text-[#f1f1f8]">علاقه‌مندی‌ها</span>
          </div>
          <h1 className="text-2xl font-black text-white sm:text-3xl">لیست علاقه‌مندی‌ها</h1>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {wishlist.length === 0 ? (
          <div className="rounded-3xl border border-[#2a2a38] bg-[#16161f] px-6 py-20 text-center">
            <Heart className="mx-auto mb-4 h-14 w-14 text-[#6c6c84]" />
            <h2 className="mb-2 text-xl font-bold text-white">لیست علاقه‌مندی‌های شما خالی است</h2>
            <p className="mb-6 text-sm text-[#9898b4]">محصولات محبوب خود را ذخیره کنید تا بعداً به‌سادگی به آن‌ها دسترسی داشته باشید.</p>
            <button
              type="button"
              onClick={() => navigate({ page: 'products' })}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#7c3aed] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#9d5cf6]"
            >
              <Heart className="h-4 w-4" />
              کشف محصولات
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <span className="text-sm text-[#9898b4]">
                <strong className="text-white tabular-nums">{formatNumberFa(wishlist.length)}</strong> محصول ذخیره‌شده
              </span>
              <button
                type="button"
                onClick={handleAddAll}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#7c3aed] px-5 py-2 text-xs font-bold text-white hover:bg-[#9d5cf6]"
              >
                <ShoppingCart className="h-4 w-4" />
                افزودن همه به سبد خرید
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {wishlist.map((p) => (
                <article
                  key={p.id}
                  onClick={() => navigate({ page: 'product-detail', productId: p.id })}
                  className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#2a2a38] bg-[#16161f] transition-all duration-200 hover:-translate-y-1 hover:border-[#7c3aed]/50"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#12121a]">
                    <ProductVisual product={p} className="h-full w-full group-hover:scale-105" />
                    {p.badge && (
                      <span className="absolute top-3 right-3 rounded-md bg-[#0a0a0f]/85 px-2.5 py-1 text-[11px] font-semibold text-white">
                        {BADGE_LABELS[p.badge]}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFromWishlist(p.id);
                      }}
                      aria-label="حذف از علاقه‌مندی‌ها"
                      className="absolute top-3 left-3 flex h-9 w-9 items-center justify-center rounded-full border border-rose-500/40 bg-[#0a0a0f]/80 text-rose-400 hover:bg-rose-500 hover:text-white"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <div className="font-mono-code mb-1 text-[11px] font-semibold text-[#6c6c84]">{p.brand}</div>
                      <h3 className="mb-2 truncate text-sm font-bold text-white">{p.name}</h3>
                      <div className="mb-3 flex items-center gap-2">
                        <StarRating rating={p.rating} />
                        <span className="text-xs text-[#6c6c84] tabular-nums">({formatNumberFa(p.reviews)})</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-2 border-t border-[#2a2a38] pt-3">
                      <div>
                        <div className="text-sm font-extrabold text-white tabular-nums">{formatPriceFa(p.price)}</div>
                        {p.oldPrice && (
                          <div className="text-[11px] text-[#6c6c84] line-through tabular-nums">{formatPriceFa(p.oldPrice)}</div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(p.id);
                        }}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#7c3aed] text-white hover:bg-[#9d5cf6]"
                      >
                        <ShoppingCart className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
