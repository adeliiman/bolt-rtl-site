import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, Flame, LayoutGrid, List, Search, Sparkles, Tag } from 'lucide-react';
import { CATEGORY_LABELS, formatNumberFa, formatPriceFa } from '../data/storeData';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export const ProductsPage: React.FC = () => {
  const { products, route } = useStore();

  const [selectedCats, setSelectedCats] = useState<string[]>(
    route.category && route.category !== 'all' ? [route.category] : []
  );
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(20000000);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<string>('default');
  const [quickFilter, setQuickFilter] = useState<string>(route.filter || 'all');
  const [searchQuery, setSearchQuery] = useState<string>(route.query || '');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    setSelectedCats(route.category && route.category !== 'all' ? [route.category] : []);
  }, [route.category]);

  useEffect(() => {
    setQuickFilter(route.filter || 'all');
  }, [route.filter]);

  useEffect(() => {
    setSearchQuery(route.query || '');
  }, [route.query]);

  const toggleCat = (cat: string) => {
    if (cat === 'all') {
      setSelectedCats([]);
      return;
    }
    setSelectedCats((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const clearFilters = () => {
    setSelectedCats([]);
    setSelectedBrands([]);
    setMaxPrice(20000000);
    setMinRating(0);
    setQuickFilter('all');
    setSearchQuery('');
    setSortBy('default');
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      if (p.price > maxPrice) return false;
      if (p.rating < minRating) return false;
      if (selectedCats.length > 0 && !selectedCats.includes(p.category)) return false;
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;
      if (quickFilter !== 'all' && p.badge !== quickFilter) return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.enName.toLowerCase().includes(q) &&
        !p.brand.toLowerCase().includes(q) &&
        !p.desc.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    if (sortBy === 'newest') return [...list].sort((a, b) => b.id - a.id);
    return list;
  }, [products, maxPrice, minRating, selectedCats, selectedBrands, quickFilter, searchQuery, sortBy]);

  return (
    <div className="pt-16">
      {/* Page Header */}
      <div className="border-b border-[#2a2a38] bg-gradient-to-br from-[#0a0a0f] to-[#110b20] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-2 flex items-center gap-2 text-xs text-[#6c6c84]">
            <span>خانه</span>
            <ChevronLeft className="h-3.5 w-3.5" />
            <span className="font-medium text-[#f1f1f8]">محصولات</span>
          </div>
          <h1 className="text-2xl font-black text-white sm:text-3xl">همه محصولات</h1>
          <p className="mt-1.5 text-sm text-[#9898b4]">مجموعه کامل هدفون، ایرباد، اسپیکر و تجهیزات جانبی کرشندو</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Sidebar Filters */}
          <aside className="min-w-0 lg:col-span-3">
            <div className="sticky top-24 rounded-2xl border border-[#2a2a38] bg-[#16161f] p-5">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-base font-bold text-white">فیلترها</h2>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="rounded-lg border border-[#7c3aed]/50 px-3 py-1 text-xs font-medium text-[#9d5cf6] transition-colors hover:bg-[#7c3aed] hover:text-white"
                >
                  پاک کردن همه
                </button>
              </div>

              {/* Search inside sidebar */}
              <div className="relative mb-6">
                <Search className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#6c6c84]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="نام محصول یا برند..."
                  className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] py-2 pr-9 pl-3 text-xs text-[#f1f1f8] placeholder-[#6c6c84] focus:border-[#7c3aed] focus:outline-none"
                />
              </div>

              {/* Categories */}
              <div className="mb-6">
                <div className="mb-3 text-xs font-bold text-[#6c6c84]">دسته‌بندی</div>
                <div className="space-y-2.5 text-sm">
                  <label className="flex cursor-pointer items-center justify-between">
                    <span className="flex items-center gap-2 text-[#9898b4]">
                      <input
                        type="checkbox"
                        checked={selectedCats.length === 0}
                        onChange={() => toggleCat('all')}
                        className="accent-[#7c3aed]"
                      />
                      همه دسته‌بندی‌ها
                    </span>
                    <span className="text-xs text-[#6c6c84] tabular-nums">{formatNumberFa(products.length)}</span>
                  </label>
                  {(['headphones', 'earbuds', 'speakers', 'accessories'] as const).map((cat) => {
                    const count = products.filter((p) => p.category === cat).length;
                    return (
                      <label key={cat} className="flex cursor-pointer items-center justify-between">
                        <span className="flex items-center gap-2 text-[#9898b4]">
                          <input
                            type="checkbox"
                            checked={selectedCats.includes(cat)}
                            onChange={() => toggleCat(cat)}
                            className="accent-[#7c3aed]"
                          />
                          {CATEGORY_LABELS[cat]}
                        </span>
                        <span className="text-xs text-[#6c6c84] tabular-nums">{formatNumberFa(count)}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <div className="mb-3 text-xs font-bold text-[#6c6c84]">سقف قیمت</div>
                <input
                  type="range"
                  min={1000000}
                  max={20000000}
                  step={500000}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#7c3aed]"
                />
                <div className="mt-2 flex items-center justify-between text-xs font-semibold text-[#f1f1f8] tabular-nums">
                  <span>۰ تومان</span>
                  <span className="text-[#9d5cf6]">{formatPriceFa(maxPrice)}</span>
                </div>
              </div>

              {/* Brands */}
              <div className="mb-6">
                <div className="mb-3 text-xs font-bold text-[#6c6c84]">برند</div>
                <div className="space-y-2.5 text-sm">
                  {['SONIX', 'NEXO', 'BASSO', 'TECHRON'].map((brand) => {
                    const count = products.filter((p) => p.brand === brand).length;
                    return (
                      <label key={brand} className="flex cursor-pointer items-center justify-between">
                        <span className="flex items-center gap-2 text-[#9898b4]">
                          <input
                            type="checkbox"
                            checked={selectedBrands.includes(brand)}
                            onChange={() => toggleBrand(brand)}
                            className="accent-[#7c3aed]"
                          />
                          <span className="font-mono-code text-xs">{brand}</span>
                        </span>
                        <span className="text-xs text-[#6c6c84] tabular-nums">{formatNumberFa(count)}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Rating */}
              <div>
                <div className="mb-3 text-xs font-bold text-[#6c6c84]">حداقل امتیاز</div>
                <div className="space-y-2 text-sm">
                  {[
                    { value: 0, label: 'همه امتیازها' },
                    { value: 4, label: '۴ ستاره و بالاتر' },
                    { value: 4.5, label: '۴.۵ ستاره و بالاتر' },
                  ].map((r) => (
                    <label key={r.value} className="flex cursor-pointer items-center gap-2 text-[#9898b4]">
                      <input
                        type="radio"
                        name="minRating"
                        checked={minRating === r.value}
                        onChange={() => setMinRating(r.value)}
                        className="accent-[#7c3aed]"
                      />
                      <span>{r.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Main Grid */}
          <div className="min-w-0 lg:col-span-9">
            {/* Toolbar */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm text-[#9898b4]">
                نمایش <strong className="text-white tabular-nums">{formatNumberFa(filteredProducts.length)}</strong> محصول
              </div>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="max-w-full rounded-xl border border-[#2a2a38] bg-[#16161f] px-3 py-2 text-xs font-medium text-[#f1f1f8] focus:border-[#7c3aed] focus:outline-none sm:px-3.5"
                >
                  <option value="default">مرتب‌سازی: پیش‌فرض</option>
                  <option value="price-asc">ارزان‌ترین به گران‌ترین</option>
                  <option value="price-desc">گران‌ترین به ارزان‌ترین</option>
                  <option value="rating">بیشترین امتیاز</option>
                  <option value="newest">جدیدترین</option>
                </select>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    aria-label="نمای شبکه‌ای"
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
                      viewMode === 'grid'
                        ? 'border-[#7c3aed] bg-[#7c3aed]/15 text-[#9d5cf6]'
                        : 'border-[#2a2a38] bg-[#16161f] text-[#9898b4]'
                    }`}
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    aria-label="نمای لیستی"
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
                      viewMode === 'list'
                        ? 'border-[#7c3aed] bg-[#7c3aed]/15 text-[#9d5cf6]'
                        : 'border-[#2a2a38] bg-[#16161f] text-[#9898b4]'
                    }`}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Filter Tabs */}
            <div className="mb-6 flex flex-wrap items-center gap-2">
              {[
                { key: 'all', label: 'همه', icon: null },
                { key: 'new', label: 'جدید', icon: Sparkles },
                { key: 'sale', label: 'تخفیف ویژه', icon: Tag },
                { key: 'hot', label: 'پرفروش‌ترین', icon: Flame },
              ].map((tab) => {
                const active = quickFilter === tab.key;
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setQuickFilter(tab.key)}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#7c3aed] text-white shadow-[0_4px_14px_rgba(124,58,237,0.35)]'
                        : 'border border-[#2a2a38] bg-[#16161f] text-[#9898b4] hover:border-[#7c3aed]/60 hover:text-white'
                    }`}
                  >
                    {Icon && <Icon className="h-3.5 w-3.5" />}
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="rounded-2xl border border-[#2a2a38] bg-[#16161f] py-16 text-center">
                <Search className="mx-auto mb-3 h-10 w-10 text-[#6c6c84]" />
                <h3 className="mb-1 text-lg font-bold text-white">محصولی یافت نشد</h3>
                <p className="mb-5 text-sm text-[#9898b4]">فیلترهای انتخابی را تغییر دهید یا جستجوی جدیدی انجام دهید.</p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="rounded-full bg-[#7c3aed] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#9d5cf6]"
                >
                  حذف فیلترها
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((p) => (
                  <ProductCard key={p.id} product={p} variant="grid" />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredProducts.map((p) => (
                  <ProductCard key={p.id} product={p} variant="list" />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
