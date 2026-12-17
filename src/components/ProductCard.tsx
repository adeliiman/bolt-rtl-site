import React from 'react';
import { Eye, Heart, ShoppingCart, Star } from 'lucide-react';
import { BADGE_LABELS, formatNumberFa, formatPriceFa, toFaDigits } from '../data/storeData';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types/store';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  variant?: 'grid' | 'list';
}

export const StarRating: React.FC<{ rating: number; size?: number }> = ({ rating, size = 13 }) => {
  return (
    <div className="flex items-center gap-0.5 text-amber-400" aria-label={`امتیاز ${toFaDigits(rating)} از ۵`}>
      {[1, 2, 3, 4, 5].map((i) => {
        const filled = rating >= i;
        const half = !filled && rating >= i - 0.5;
        return (
          <Star
            key={i}
            style={{ width: size, height: size }}
            className={filled ? 'fill-amber-400 text-amber-400' : half ? 'fill-amber-400/50 text-amber-400' : 'text-[#3f3f55]'}
          />
        );
      })}
    </div>
  );
};

export const ProductCard: React.FC<ProductCardProps> = ({ product, variant = 'grid' }) => {
  const { navigate, addToCart, toggleWishlist, isWishlisted } = useStore();
  const wishlisted = isWishlisted(product.id);
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;

  if (variant === 'list') {
    return (
      <article
        onClick={() => navigate({ page: 'product-detail', productId: product.id })}
        className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#2a2a38] bg-[#16161f] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7c3aed]/50 sm:flex-row"
      >
        <div className="relative h-48 w-full shrink-0 overflow-hidden bg-[#12121a] sm:h-auto sm:w-52">
          <ProductVisual product={product} className="h-full w-full group-hover:scale-105" />
          {product.badge && (
            <span className="absolute top-3 right-3 rounded-md bg-[#0a0a0f]/85 px-2.5 py-1 text-[11px] font-semibold text-[#f1f1f8] backdrop-blur-sm">
              {BADGE_LABELS[product.badge]}
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <div className="mb-1 flex items-center gap-2 text-xs text-[#6c6c84]">
              <span className="font-semibold tracking-wider uppercase">{product.brand}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{toFaDigits(product.rating)}</span>
              <span>({formatNumberFa(product.reviews)} دیدگاه)</span>
            </div>
            <h3 className="mb-2 text-base font-bold text-[#f1f1f8]">{product.name}</h3>
            <p className="mb-3 line-clamp-2 text-sm text-[#9898b4]">{product.desc}</p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#2a2a38] pt-3">
            <div className="flex items-baseline gap-2.5">
              <span className="text-base font-extrabold text-[#f1f1f8] tabular-nums">{formatPriceFa(product.price)}</span>
              {product.oldPrice && (
                <span className="text-xs text-[#6c6c84] line-through tabular-nums">{formatPriceFa(product.oldPrice)}</span>
              )}
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                addToCart(product.id);
              }}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#7c3aed] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#9d5cf6] whitespace-nowrap shrink-0"
            >
              <ShoppingCart className="h-4 w-4" />
              افزودن به سبد
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      onClick={() => navigate({ page: 'product-detail', productId: product.id })}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#2a2a38] bg-[#16161f] transition-all duration-200 hover:-translate-y-1 hover:border-[#7c3aed]/50 hover:shadow-[0_12px_32px_rgba(124,58,237,0.18)]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#12121a]">
        <ProductVisual product={product} className="h-full w-full group-hover:scale-105" />

        {product.badge && (
          <span className="absolute top-3 right-3 rounded-md bg-[#0a0a0f]/85 px-2.5 py-1 text-[11px] font-semibold text-[#f1f1f8] backdrop-blur-sm">
            {BADGE_LABELS[product.badge]}
          </span>
        )}

        <div className="absolute top-3 left-3 flex flex-col gap-2 opacity-100 transition-opacity duration-200 lg:opacity-0 lg:group-hover:opacity-100">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label="افزودن به علاقه‌مندی‌ها"
            className={`flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-colors ${
              wishlisted
                ? 'border-[#f43f5e] bg-[#f43f5e]/20 text-[#f43f5e]'
                : 'border-[#2a2a38] bg-[#0a0a0f]/75 text-[#9898b4] hover:border-[#7c3aed] hover:text-white'
            }`}
          >
            <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              navigate({ page: 'product-detail', productId: product.id });
            }}
            aria-label="مشاهده جزئیات"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-[#2a2a38] bg-[#0a0a0f]/75 text-[#9898b4] backdrop-blur-md transition-colors hover:border-[#7c3aed] hover:text-white lg:flex"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="mb-1.5 flex items-center gap-2 text-xs text-[#6c6c84]">
            <span className="font-semibold tracking-wider uppercase">{product.brand}</span>
            {discount > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-emerald-400 tabular-nums">{toFaDigits(discount)}٪ تخفیف</span>
              </>
            )}
          </div>
          <h3 className="mb-2 truncate text-[15px] font-bold text-[#f1f1f8]">{product.name}</h3>
          <div className="mb-3 flex items-center gap-2">
            <StarRating rating={product.rating} />
            <span className="text-xs text-[#6c6c84] tabular-nums">({formatNumberFa(product.reviews)})</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-[#2a2a38] pt-3">
          <div className="min-w-0">
            <div className="truncate text-sm font-extrabold text-[#f1f1f8] tabular-nums">
              {formatPriceFa(product.price)}
            </div>
            {product.oldPrice && (
              <div className="truncate text-[11px] text-[#6c6c84] line-through tabular-nums">
                {formatPriceFa(product.oldPrice)}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product.id);
            }}
            aria-label={`افزودن ${product.name} به سبد خرید`}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#7c3aed] text-white shadow-[0_4px_14px_rgba(124,58,237,0.4)] transition-all hover:scale-105 hover:bg-[#9d5cf6]"
          >
            <ShoppingCart className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
};
