import React, { useEffect, useRef, useState } from 'react';
import {
  Heart,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { formatNumberFa } from '../data/storeData';
import { useStore } from '../context/StoreContext';
import type { RoutePage } from '../types/store';

export const Navbar: React.FC = () => {
  const { route, navigate, cartCount, wishlist, currentUser, logout } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState(route.query ?? '');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const go = (page: RoutePage) => {
    setMobileOpen(false);
    setDropdownOpen(false);
    navigate({ page });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMobileOpen(false);
    setSearchOpen(false);
    navigate({ page: 'products', query: searchTerm.trim() });
  };

  const navLinks: { page: RoutePage; label: string }[] = [
    { page: 'home', label: 'خانه' },
    { page: 'products', label: 'محصولات' },
    { page: 'categories', label: 'دسته‌بندی‌ها' },
    { page: 'about', label: 'درباره ما' },
  ];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b border-[#2a2a38] transition-all duration-200 ${
          scrolled ? 'bg-[#0a0a0f]/95 shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl' : 'bg-[#0a0a0f]/85 backdrop-blur-lg'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-6 sm:px-6 lg:gap-8 lg:px-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => go('home')}
            className="font-brand shrink-0 whitespace-nowrap text-base font-black tracking-wider text-white focus-visible:outline-2 focus-visible:outline-[#7c3aed] sm:text-xl sm:tracking-widest"
          >
            CRESC<span className="text-[#9d5cf6]">ENDO</span>
          </button>

          {/* Zone 2: Primary Navigation Links */}
          <nav className="hidden items-center gap-6 lg:flex" aria-label="منوی اصلی">
            {navLinks.map((item) => {
              const active = route.page === item.page;
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => go(item.page)}
                  className={`relative shrink-0 whitespace-nowrap py-2 text-sm font-medium transition-colors ${
                    active ? 'text-white' : 'text-[#9898b4] hover:text-white'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-[#9d5cf6]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action & Compact Utilities */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="جستجوی محصولات"
              className="hidden h-10 w-10 items-center justify-center rounded-full border border-[#2a2a38] bg-[#16161f] text-[#9898b4] transition-colors hover:border-[#7c3aed] hover:text-white md:inline-flex"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => go('wishlist')}
              aria-label="لیست علاقه‌مندی‌ها"
              className={`relative inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors sm:h-10 sm:w-10 ${
                route.page === 'wishlist'
                  ? 'border-[#f43f5e] bg-[#f43f5e]/15 text-[#f43f5e]'
                  : 'border-[#2a2a38] bg-[#16161f] text-[#9898b4] hover:border-[#7c3aed] hover:text-white'
              }`}
            >
              <Heart className="h-4 w-4" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1.5 -left-1.5 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-[#0a0a0f] bg-[#7c3aed] px-1 text-[10px] font-bold text-white tabular-nums">
                  {formatNumberFa(wishlist.length)}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => go('cart')}
              aria-label="سبد خرید"
              className={`relative inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors sm:h-10 sm:w-10 ${
                route.page === 'cart'
                  ? 'border-[#7c3aed] bg-[#7c3aed]/20 text-[#9d5cf6]'
                  : 'border-[#2a2a38] bg-[#16161f] text-[#9898b4] hover:border-[#7c3aed] hover:text-white'
              }`}
            >
              <ShoppingBag className="h-4 w-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -left-1.5 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-[#0a0a0f] bg-[#7c3aed] px-1 text-[10px] font-bold text-white tabular-nums">
                  {formatNumberFa(cartCount)}
                </span>
              )}
            </button>

            {currentUser ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setDropdownOpen((v) => !v)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#2a2a38] bg-[#16161f] px-2.5 text-xs font-semibold text-[#f1f1f8] transition-colors hover:border-[#7c3aed] whitespace-nowrap shrink-0 sm:h-10 sm:gap-2 sm:px-3.5"
                >
                  <User className="h-4 w-4 text-[#9d5cf6]" />
                  <span className="max-w-14 truncate sm:max-w-24">{currentUser.name.split(' ')[0]}</span>
                </button>
                {dropdownOpen && (
                  <div className="absolute left-0 mt-2 w-48 overflow-hidden rounded-xl border border-[#2a2a38] bg-[#16161f] p-1.5 shadow-2xl">
                    <button
                      type="button"
                      onClick={() => go('profile')}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-right text-xs font-medium text-[#f1f1f8] hover:bg-white/5"
                    >
                      <User className="h-4 w-4 text-[#9d5cf6]" />
                      پروفایل من
                    </button>
                    <button
                      type="button"
                      onClick={() => go('orders')}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-right text-xs font-medium text-[#f1f1f8] hover:bg-white/5"
                    >
                      <Package className="h-4 w-4 text-[#06b6d4]" />
                      سفارش‌های من
                    </button>
                    <button
                      type="button"
                      onClick={() => go('admin')}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-right text-xs font-medium text-[#f1f1f8] hover:bg-white/5"
                    >
                      <LayoutDashboard className="h-4 w-4 text-amber-400" />
                      پنل مدیریت
                    </button>
                    <div className="my-1 border-t border-[#2a2a38]" />
                    <button
                      type="button"
                      onClick={() => {
                        setDropdownOpen(false);
                        logout();
                      }}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-right text-xs font-medium text-rose-400 hover:bg-rose-500/10"
                    >
                      <LogOut className="h-4 w-4" />
                      خروج از حساب
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => go('login')}
                className="inline-flex h-9 items-center justify-center rounded-full bg-[#7c3aed] px-3 text-[11px] font-semibold text-white shadow-[0_4px_16px_rgba(124,58,237,0.35)] transition-all hover:bg-[#9d5cf6] whitespace-nowrap shrink-0 sm:h-10 sm:px-5 sm:text-xs"
              >
                <span className="sm:hidden">ورود</span>
                <span className="hidden sm:inline">ورود / ثبت‌نام</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="باز کردن منو"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#2a2a38] bg-[#16161f] text-[#f1f1f8] sm:h-10 sm:w-10 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Inline expandable search bar */}
        {searchOpen && (
          <div className="border-t border-[#2a2a38] bg-[#111118] px-4 py-3">
            <form onSubmit={handleSearchSubmit} className="mx-auto flex max-w-2xl items-center gap-2">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#6c6c84]" />
                <input
                  type="text"
                  autoFocus
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="جستجو بین هدفون، ایرباد، اسپیکر و برندها..."
                  className="w-full rounded-xl border border-[#2a2a38] bg-[#16161f] py-2.5 pr-10 pl-4 text-sm text-[#f1f1f8] placeholder-[#6c6c84] focus:border-[#7c3aed] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="h-10 rounded-xl bg-[#7c3aed] px-5 text-xs font-semibold text-white hover:bg-[#9d5cf6] whitespace-nowrap shrink-0"
              >
                جستجو
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="بستن جستجو"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2a2a38] text-[#9898b4] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Mobile Drawer (RTL right-to-left) */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="fixed inset-y-0 right-0 z-50 flex w-72 flex-col border-l border-[#2a2a38] bg-[#111118] p-6">
            <div className="mb-6 flex items-center justify-between">
              <span className="font-brand text-lg font-black tracking-widest text-white">
                CRESC<span className="text-[#9d5cf6]">ENDO</span>
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#2a2a38] text-[#9898b4]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSearchSubmit} className="relative mb-5">
              <Search className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#6c6c84]" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="جستجوی محصول..."
                className="w-full rounded-xl border border-[#2a2a38] bg-[#16161f] py-2.5 pr-9 pl-3 text-sm text-[#f1f1f8] placeholder-[#6c6c84] focus:border-[#7c3aed] focus:outline-none"
              />
            </form>

            <nav className="flex flex-1 flex-col gap-1 overflow-y-auto">
              {[
                { page: 'home' as RoutePage, label: 'خانه' },
                { page: 'products' as RoutePage, label: 'همه محصولات' },
                { page: 'categories' as RoutePage, label: 'دسته‌بندی‌ها' },
                { page: 'about' as RoutePage, label: 'درباره ما' },
                { page: 'cart' as RoutePage, label: 'سبد خرید' },
                { page: 'wishlist' as RoutePage, label: 'علاقه‌مندی‌ها' },
                { page: 'orders' as RoutePage, label: 'سفارش‌های من' },
                { page: 'admin' as RoutePage, label: 'پنل مدیریت' },
              ].map((item) => (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => go(item.page)}
                  className={`rounded-xl px-4 py-2.5 text-right text-sm font-medium transition-colors ${
                    route.page === item.page
                      ? 'bg-[#7c3aed]/15 text-[#9d5cf6]'
                      : 'text-[#9898b4] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="mt-4 border-t border-[#2a2a38] pt-4">
              {currentUser ? (
                <button
                  type="button"
                  onClick={() => go('profile')}
                  className="w-full rounded-xl bg-[#7c3aed] py-2.5 text-sm font-semibold text-white"
                >
                  پروفایل ({currentUser.name})
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => go('login')}
                  className="w-full rounded-xl bg-[#7c3aed] py-2.5 text-sm font-semibold text-white"
                >
                  ورود به حساب
                </button>
              )}
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
