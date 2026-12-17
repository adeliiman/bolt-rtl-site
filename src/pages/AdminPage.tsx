import React, { useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Check,
  DollarSign,
  Eye,
  Gauge,
  LayoutGrid,
  LogOut,
  Menu,
  Pencil,
  Plus,
  Receipt,
  Search,
  Settings,
  Store,
  Tags,
  Ticket,
  Trash2,
  TrendingUp,
  User,
  Users,
  X,
} from 'lucide-react';
import {
  BADGE_LABELS,
  CATEGORIES_LIST,
  CATEGORY_LABELS,
  HERO_EARBUDS_IMG,
  formatNumberFa,
  formatPriceFa,
  toFaDigits,
} from '../data/storeData';
import { useStore } from '../context/StoreContext';
import type { OrderStatus, Product, ProductBadge, ProductCategory } from '../types/store';
import { ProductVisual } from '../components/ProductVisual';

type AdminPanel =
  | 'dashboard'
  | 'orders'
  | 'products'
  | 'users'
  | 'analytics'
  | 'categories'
  | 'coupons'
  | 'settings';

const PANEL_TITLES: Record<AdminPanel, string> = {
  dashboard: 'داشبورد مدیریت',
  orders: 'مدیریت سفارش‌ها',
  products: 'مدیریت محصولات',
  users: 'مدیریت کاربران',
  analytics: 'آمار و تحلیل فروش',
  categories: 'دسته‌بندی‌ها',
  coupons: 'کدهای تخفیف',
  settings: 'تنظیمات فروشگاه',
};

const ORDER_STATUS_META: Record<OrderStatus, { label: string; cls: string }> = {
  pending: { label: 'در انتظار تایید', cls: 'bg-amber-500/15 text-amber-400' },
  processing: { label: 'در حال پردازش', cls: 'bg-[#06b6d4]/15 text-[#06b6d4]' },
  shipped: { label: 'ارسال شده', cls: 'bg-[#7c3aed]/20 text-[#9d5cf6]' },
  delivered: { label: 'تحویل شده', cls: 'bg-emerald-500/15 text-emerald-400' },
  cancelled: { label: 'لغو شده', cls: 'bg-rose-500/15 text-rose-400' },
};

const MONTHLY_REVENUE = [
  { month: 'فروردین', val: 35 },
  { month: 'اردیبهشت', val: 50 },
  { month: 'خرداد', val: 42 },
  { month: 'تیر', val: 65 },
  { month: 'مرداد', val: 55 },
  { month: 'شهریور', val: 80 },
  { month: 'مهر', val: 70 },
  { month: 'آبان', val: 85 },
  { month: 'آذر', val: 60 },
  { month: 'دی', val: 75 },
  { month: 'بهمن', val: 88 },
  { month: 'اسفند', val: 95 },
];

export const AdminPage: React.FC = () => {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    orders,
    users,
    coupons,
    settings,
    updateSettings,
    navigate,
    logout,
    showToast,
  } = useStore();

  const [activePanel, setActivePanel] = useState<AdminPanel>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [chartRange, setChartRange] = useState<'monthly' | 'weekly'>('monthly');
  const [productQuery, setProductQuery] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<'all' | OrderStatus>('all');
  const [orderSearch, setOrderSearch] = useState('');

  // Product modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formName, setFormName] = useState('');
  const [formBrand, setFormBrand] = useState('');
  const [formPrice, setFormPrice] = useState('');
  const [formOldPrice, setFormOldPrice] = useState('');
  const [formCategory, setFormCategory] = useState<ProductCategory>('headphones');
  const [formDesc, setFormDesc] = useState('');
  const [formImg, setFormImg] = useState('');
  const [formBadge, setFormBadge] = useState<string>('');

  // Settings draft
  const [draftSettings, setDraftSettings] = useState(settings);

  const openAddModal = () => {
    setEditingId(null);
    setFormName('');
    setFormBrand('SONIX');
    setFormPrice('');
    setFormOldPrice('');
    setFormCategory('headphones');
    setFormDesc('');
    setFormImg('');
    setFormBadge('');
    setModalOpen(true);
  };

  const openEditModal = (p: Product) => {
    setEditingId(p.id);
    setFormName(p.name);
    setFormBrand(p.brand);
    setFormPrice(String(p.price));
    setFormOldPrice(p.oldPrice ? String(p.oldPrice) : '');
    setFormCategory(p.category);
    setFormDesc(p.desc);
    setFormImg(p.image);
    setFormBadge(p.badge || '');
    setModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) {
      showToast('نام محصول الزامی است.', 'error');
      return;
    }
    const priceNum = Number(formPrice) || 4500000;
    const oldNum = formOldPrice ? Number(formOldPrice) : null;
    const badgeVal = (formBadge || null) as ProductBadge;

    if (editingId !== null) {
      const existing = products.find((p) => p.id === editingId);
      if (existing) {
        updateProduct({
          ...existing,
          name: formName.trim(),
          brand: formBrand.trim() || 'SONIX',
          price: priceNum,
          oldPrice: oldNum,
          category: formCategory,
          desc: formDesc.trim() || existing.desc,
          image: formImg.trim() || existing.image,
          badge: badgeVal,
        });
      }
    } else {
      addProduct({
        name: formName.trim(),
        enName: formName.trim(),
        brand: formBrand.trim() || 'SONIX',
        price: priceNum,
        oldPrice: oldNum,
        category: formCategory,
        desc: formDesc.trim() || 'محصول صوتی باکیفیت کرشندو',
        image: formImg.trim() || HERO_EARBUDS_IMG,
        visualKind: 'photo',
        badge: badgeVal,
        rating: 4.7,
        reviews: 12,
      });
    }
    setModalOpen(false);
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(productQuery.toLowerCase()) ||
      p.brand.toLowerCase().includes(productQuery.toLowerCase())
  );

  const filteredOrders = orders.filter((o) => {
    if (orderStatusFilter !== 'all' && o.status !== orderStatusFilter) return false;
    if (
      orderSearch.trim() &&
      !o.id.toLowerCase().includes(orderSearch.toLowerCase()) &&
      !o.customerName.toLowerCase().includes(orderSearch.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const navItems: { id: AdminPanel; label: string; icon: React.ComponentType<{ className?: string }>; badge?: number }[] = [
    { id: 'dashboard', label: 'داشبورد', icon: Gauge },
    { id: 'orders', label: 'سفارش‌ها', icon: Receipt, badge: orders.length },
    { id: 'products', label: 'محصولات', icon: LayoutGrid },
    { id: 'users', label: 'کاربران', icon: Users },
    { id: 'analytics', label: 'تحلیل و آمار', icon: BarChart3 },
    { id: 'categories', label: 'دسته‌بندی‌ها', icon: Tags },
    { id: 'coupons', label: 'کدهای تخفیف', icon: Ticket },
    { id: 'settings', label: 'تنظیمات', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* RTL Sidebar (Right Side) */}
      <aside
        className={`fixed inset-y-0 right-0 z-50 flex w-64 flex-col border-l border-[#2a2a38] bg-[#111118] py-6 transition-transform duration-200 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#2a2a38] px-6 pb-5">
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="font-brand text-lg font-black tracking-widest text-white"
          >
            CRESC<span className="text-[#9d5cf6]">ENDO</span>
          </button>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="text-[#9898b4] lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 pt-5">
          <div className="px-3 pb-2 text-[11px] font-bold text-[#6c6c84]">مدیریت اصلی</div>
          {navItems.slice(0, 5).map((item) => {
            const Icon = item.icon;
            const active = activePanel === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActivePanel(item.id);
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-right text-sm font-medium transition-colors ${
                  active ? 'bg-[#7c3aed]/15 text-[#9d5cf6]' : 'text-[#9898b4] hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="flex-1">{item.label}</span>
                {item.badge !== undefined && (
                  <span className="rounded-md bg-[#7c3aed] px-2 py-0.5 text-[10px] font-bold text-white tabular-nums">
                    {formatNumberFa(item.badge)}
                  </span>
                )}
              </button>
            );
          })}

          <div className="px-3 pt-4 pb-2 text-[11px] font-bold text-[#6c6c84]">فروشگاه</div>
          {navItems.slice(5).map((item) => {
            const Icon = item.icon;
            const active = activePanel === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActivePanel(item.id);
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-right text-sm font-medium transition-colors ${
                  active ? 'bg-[#7c3aed]/15 text-[#9d5cf6]' : 'text-[#9898b4] hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}

          <div className="px-3 pt-4 pb-2 text-[11px] font-bold text-[#6c6c84]">حساب</div>
          <button
            type="button"
            onClick={() => navigate({ page: 'profile' })}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-right text-sm font-medium text-[#9898b4] hover:bg-white/5 hover:text-white"
          >
            <User className="h-4 w-4" />
            پروفایل من
          </button>
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-right text-sm font-medium text-[#9898b4] hover:bg-white/5 hover:text-white"
          >
            <Store className="h-4 w-4" />
            مشاهده فروشگاه
          </button>
          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-right text-sm font-medium text-rose-400 hover:bg-rose-500/10"
          >
            <LogOut className="h-4 w-4" />
            خروج
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="min-h-screen min-w-0 overflow-x-clip p-4 sm:p-7 lg:mr-64">
        {/* Top Admin Header */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-[#2a2a38] pb-5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="منوی مدیریت"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2a2a38] bg-[#16161f] text-white lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-xl font-extrabold text-white">{PANEL_TITLES[activePanel]}</h1>
              <div className="text-xs text-[#6c6c84]">چهارشنبه، ۲۵ آذر ۱۴۰۵</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              className="inline-flex items-center gap-2 rounded-full border border-[#2a2a38] bg-[#16161f] px-4 py-2 text-xs font-semibold text-[#f1f1f8] hover:border-[#7c3aed]"
            >
              <Store className="h-3.5 w-3.5 text-[#9d5cf6]" />
              بازگشت به فروشگاه
            </button>
          </div>
        </div>

        {/* DASHBOARD PANEL */}
        {activePanel === 'dashboard' && (
          <div className="space-y-6">
            {/* 4 KPI Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                {
                  label: 'درآمد کل ماه',
                  value: '۸۴۲٬۳۰۰٬۰۰۰ تومان',
                  change: '+۱۸.۳٪ نسبت به ماه قبل',
                  up: true,
                  icon: DollarSign,
                  bars: [40, 65, 55, 80, 70, 90, 75, 85, 95, 78, 88, 100],
                  barCls: 'bg-[#7c3aed]/50',
                },
                {
                  label: 'تعداد سفارش‌ها',
                  value: formatNumberFa(1842),
                  change: '+۱۲.۱٪ نسبت به ماه قبل',
                  up: true,
                  icon: Receipt,
                  bars: [50, 60, 45, 70, 80, 65, 75, 85, 70, 90, 80, 95],
                  barCls: 'bg-[#06b6d4]/50',
                },
                {
                  label: 'مشتریان فعال',
                  value: formatNumberFa(12048),
                  change: '+۵.۶٪ رشد ماهانه',
                  up: true,
                  icon: Users,
                  bars: [60, 65, 70, 55, 75, 80, 70, 85, 90, 75, 88, 100],
                  barCls: 'bg-emerald-500/45',
                },
                {
                  label: 'نرخ تبدیل فروش',
                  value: `${toFaDigits('3.48')}٪`,
                  change: '-۰.۴٪ نسبت به هفته قبل',
                  up: false,
                  icon: TrendingUp,
                  bars: [70, 75, 68, 80, 72, 78, 65, 70, 75, 68, 72, 70],
                  barCls: 'bg-amber-500/45',
                },
              ].map((kpi) => {
                const Icon = kpi.icon;
                return (
                  <div
                    key={kpi.label}
                    className="rounded-2xl border border-[#2a2a38] bg-[#16161f] p-5 transition-colors hover:border-[#7c3aed]/40"
                  >
                    <div className="mb-3 flex items-start justify-between">
                      <div>
                        <div className="mb-1 text-xs text-[#6c6c84]">{kpi.label}</div>
                        <div className="text-lg font-extrabold text-white tabular-nums">{kpi.value}</div>
                        <div
                          className={`mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold ${
                            kpi.up ? 'text-emerald-400' : 'text-rose-400'
                          }`}
                        >
                          {kpi.up ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
                          {kpi.change}
                        </div>
                      </div>
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#7c3aed]/15 text-[#9d5cf6]">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <div className="flex h-9 items-end gap-1">
                      {kpi.bars.map((h, i) => (
                        <div key={i} className={`flex-1 rounded-sm ${kpi.barCls}`} style={{ height: `${h}%` }} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="min-w-0 rounded-2xl border border-[#2a2a38] bg-[#16161f] p-4 sm:p-6 lg:col-span-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-sm font-bold text-white">نمای کلی درآمد سالانه</h2>
                  <div className="flex rounded-xl bg-[#111118] p-1 text-xs">
                    <button
                      type="button"
                      onClick={() => setChartRange('monthly')}
                      className={`rounded-lg px-3.5 py-1.5 font-semibold ${
                        chartRange === 'monthly' ? 'bg-[#16161f] text-white' : 'text-[#6c6c84]'
                      }`}
                    >
                      ماهانه
                    </button>
                    <button
                      type="button"
                      onClick={() => setChartRange('weekly')}
                      className={`rounded-lg px-3.5 py-1.5 font-semibold ${
                        chartRange === 'weekly' ? 'bg-[#16161f] text-white' : 'text-[#6c6c84]'
                      }`}
                    >
                      هفتگی
                    </button>
                  </div>
                </div>

                <div className="flex h-44 items-end gap-1 pt-6 sm:gap-2">
                  {MONTHLY_REVENUE.map((item, idx) => {
                    const heightPct = chartRange === 'monthly' ? item.val : Math.min(100, item.val + ((idx % 3) * 8 - 5));
                    return (
                      <div key={item.month} className="group flex flex-1 flex-col items-center">
                        <div className="relative flex h-32 w-full items-end">
                          <div
                            style={{ height: `${heightPct}%` }}
                            className="w-full rounded-t-md bg-gradient-to-t from-[#7c3aed] to-[#9d5cf6] transition-all group-hover:from-[#06b6d4] group-hover:to-[#9d5cf6]"
                          />
                        </div>
                        <span className="mt-2 hidden text-[10px] text-[#6c6c84] sm:block">{item.month}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="min-w-0 rounded-2xl border border-[#2a2a38] bg-[#16161f] p-4 sm:p-6 lg:col-span-4">
                <h2 className="mb-5 text-sm font-bold text-white">سهم فروش دسته‌بندی‌ها</h2>
                <div className="mb-6 flex justify-center">
                  <div
                    className="flex h-28 w-28 items-center justify-center rounded-full"
                    style={{
                      background:
                        'conic-gradient(#7c3aed 0% 45%, #06b6d4 45% 70%, #10b981 70% 85%, #f59e0b 85% 100%)',
                    }}
                  >
                    <div className="h-18 w-18 rounded-full bg-[#16161f]" />
                  </div>
                </div>

                <div className="space-y-2.5 text-xs">
                  {[
                    { name: 'هدفون', pct: '۴۵٪', color: '#7c3aed' },
                    { name: 'ایرباد', pct: '۲۵٪', color: '#06b6d4' },
                    { name: 'اسپیکر', pct: '۱۵٪', color: '#10b981' },
                    { name: 'لوازم جانبی', pct: '۱۵٪', color: '#f59e0b' },
                  ].map((row) => (
                    <div key={row.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-[#9898b4]">
                        <span className="h-2.5 w-2.5 rounded-xs" style={{ backgroundColor: row.color }} />
                        {row.name}
                      </div>
                      <span className="font-bold text-white tabular-nums">{row.pct}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Orders Table */}
            <div className="overflow-hidden rounded-2xl border border-[#2a2a38] bg-[#16161f]">
              <div className="flex items-center justify-between border-b border-[#2a2a38] px-5 py-4">
                <h2 className="text-sm font-bold text-white">آخرین سفارش‌ها</h2>
                <button
                  type="button"
                  onClick={() => setActivePanel('orders')}
                  className="rounded-full border border-[#7c3aed] px-3.5 py-1 text-xs font-semibold text-[#9d5cf6] hover:bg-[#7c3aed] hover:text-white"
                >
                  مشاهده همه
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-right text-sm">
                  <thead className="bg-[#111118] text-xs text-[#6c6c84]">
                    <tr>
                      <th className="px-4 py-3 font-semibold">شماره سفارش</th>
                      <th className="px-4 py-3 font-semibold">مشتری</th>
                      <th className="px-4 py-3 font-semibold">تاریخ</th>
                      <th className="px-4 py-3 font-semibold">وضعیت</th>
                      <th className="px-4 py-3 font-semibold">مبلغ کل</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2a2a38]">
                    {orders.slice(0, 5).map((o) => {
                      const sm = ORDER_STATUS_META[o.status];
                      return (
                        <tr key={o.id} className="hover:bg-white/[0.02]">
                          <td className="font-mono-code px-4 py-3.5 text-xs font-bold text-white">#{o.id}</td>
                          <td className="px-4 py-3.5 text-[#f1f1f8]">{o.customerName}</td>
                          <td className="px-4 py-3.5 text-xs text-[#6c6c84] tabular-nums">{o.date}</td>
                          <td className="px-4 py-3.5">
                            <span className={`rounded-md px-2.5 py-1 text-xs font-semibold ${sm.cls}`}>
                              {sm.label}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 font-bold text-white tabular-nums">{formatPriceFa(o.total)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ORDERS PANEL */}
        {activePanel === 'orders' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {(['all', 'pending', 'processing', 'shipped', 'delivered'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setOrderStatusFilter(st)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                      orderStatusFilter === st
                        ? 'bg-[#7c3aed] text-white'
                        : 'border border-[#2a2a38] bg-[#16161f] text-[#9898b4] hover:text-white'
                    }`}
                  >
                    {st === 'all' ? 'همه' : ORDER_STATUS_META[st].label}
                  </button>
                ))}
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#6c6c84]" />
                <input
                  type="text"
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  placeholder="جستجوی شماره سفارش یا مشتری..."
                  className="w-full rounded-full border border-[#2a2a38] bg-[#16161f] py-2 pr-9 pl-4 text-xs text-white focus:border-[#7c3aed] focus:outline-none"
                />
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#2a2a38] bg-[#16161f]">
              <div className="overflow-x-auto">
                <table className="w-full text-right text-sm">
                  <thead className="bg-[#111118] text-xs text-[#6c6c84]">
                    <tr>
                      <th className="px-4 py-3">شماره سفارش</th>
                      <th className="px-4 py-3">مشتری</th>
                      <th className="px-4 py-3">تعداد اقلام</th>
                      <th className="px-4 py-3">تاریخ</th>
                      <th className="px-4 py-3">وضعیت</th>
                      <th className="px-4 py-3">مبلغ</th>
                      <th className="px-4 py-3">عملیات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2a2a38]">
                    {filteredOrders.map((o) => {
                      const sm = ORDER_STATUS_META[o.status];
                      return (
                        <tr key={o.id} className="hover:bg-white/[0.02]">
                          <td className="font-mono-code px-4 py-3.5 text-xs font-bold text-white">#{o.id}</td>
                          <td className="px-4 py-3.5 text-white">{o.customerName}</td>
                          <td className="px-4 py-3.5 text-xs text-[#9898b4] tabular-nums">{formatNumberFa(o.items)} قلم</td>
                          <td className="px-4 py-3.5 text-xs text-[#6c6c84] tabular-nums">{o.date}</td>
                          <td className="px-4 py-3.5">
                            <span className={`rounded-md px-2.5 py-1 text-xs font-semibold ${sm.cls}`}>{sm.label}</span>
                          </td>
                          <td className="px-4 py-3.5 font-bold text-white tabular-nums">{formatPriceFa(o.total)}</td>
                          <td className="px-4 py-3.5">
                            <button
                              type="button"
                              onClick={() => navigate({ page: 'orders' })}
                              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#2a2a38] text-[#9898b4] hover:text-white"
                              aria-label="مشاهده سفارش"
                            >
                              <Eye className="h-3.5 w-3.5" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS PANEL */}
        {activePanel === 'products' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="relative w-full sm:w-72">
                <Search className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#6c6c84]" />
                <input
                  type="text"
                  value={productQuery}
                  onChange={(e) => setProductQuery(e.target.value)}
                  placeholder="جستجوی محصول..."
                  className="w-full rounded-full border border-[#2a2a38] bg-[#16161f] py-2 pr-9 pl-4 text-xs text-white focus:border-[#7c3aed] focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={openAddModal}
                className="inline-flex items-center gap-2 rounded-full bg-[#7c3aed] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#9d5cf6]"
              >
                <Plus className="h-4 w-4" />
                افزودن محصول جدید
              </button>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#2a2a38] bg-[#16161f]">
              <div className="overflow-x-auto">
                <table className="w-full text-right text-sm">
                  <thead className="bg-[#111118] text-xs text-[#6c6c84]">
                    <tr>
                      <th className="px-4 py-3">محصول</th>
                      <th className="px-4 py-3">دسته‌بندی</th>
                      <th className="px-4 py-3">قیمت</th>
                      <th className="px-4 py-3">امتیاز</th>
                      <th className="px-4 py-3">برچسب</th>
                      <th className="px-4 py-3">عملیات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2a2a38]">
                    {filteredProducts.map((p) => (
                      <tr key={p.id} className="hover:bg-white/[0.02]">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-[#111118]">
                              <ProductVisual product={p} className="h-full w-full" />
                            </div>
                            <div>
                              <div className="text-xs font-bold text-white">{p.name}</div>
                              <div className="font-mono-code text-[11px] text-[#6c6c84]">{p.brand}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-xs text-[#9898b4]">{CATEGORY_LABELS[p.category]}</td>
                        <td className="px-4 py-3 text-xs font-bold text-white tabular-nums">{formatPriceFa(p.price)}</td>
                        <td className="px-4 py-3 text-xs text-amber-400 tabular-nums">★ {toFaDigits(p.rating)}</td>
                        <td className="px-4 py-3 text-xs text-[#9898b4]">
                          {p.badge ? BADGE_LABELS[p.badge] : '—'}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => openEditModal(p)}
                              aria-label="ویرایش محصول"
                              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#2a2a38] text-[#9898b4] hover:text-white"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteProduct(p.id)}
                              aria-label="حذف محصول"
                              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#2a2a38] text-rose-400 hover:bg-rose-500/10"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* USERS PANEL */}
        {activePanel === 'users' && (
          <div className="overflow-hidden rounded-2xl border border-[#2a2a38] bg-[#16161f]">
            <div className="overflow-x-auto">
              <table className="w-full text-right text-sm">
                <thead className="bg-[#111118] text-xs text-[#6c6c84]">
                  <tr>
                    <th className="px-4 py-3">کاربر</th>
                    <th className="px-4 py-3">نقش</th>
                    <th className="px-4 py-3">وضعیت</th>
                    <th className="px-4 py-3">تاریخ عضویت</th>
                    <th className="px-4 py-3">تعداد سفارش</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2a2a38]">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-white/[0.02]">
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#7c3aed] text-xs font-bold text-white">
                            {u.name[0]}
                          </div>
                          <div>
                            <div className="text-xs font-bold text-white">{u.name}</div>
                            <div className="font-mono-code text-[11px] text-[#6c6c84]">{u.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-xs font-semibold text-[#9d5cf6]">
                        {u.role === 'admin' ? 'مدیر' : 'کاربر'}
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                            u.status === 'active'
                              ? 'bg-emerald-500/15 text-emerald-400'
                              : 'bg-rose-500/15 text-rose-400'
                          }`}
                        >
                          {u.status === 'active' ? 'فعال' : 'غیرفعال'}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-[#6c6c84] tabular-nums">{u.joined}</td>
                      <td className="px-4 py-3.5 text-xs font-bold text-white tabular-nums">
                        {formatNumberFa(u.orders || 0)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ANALYTICS PANEL */}
        {activePanel === 'analytics' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-[#2a2a38] bg-[#16161f] p-6 text-center">
                <div className="gradient-text text-2xl font-black tabular-nums">۸۴۲٬۳۰۰٬۰۰۰</div>
                <div className="mt-1 text-xs text-[#6c6c84]">فروش خالص ماه جاری (تومان)</div>
              </div>
              <div className="rounded-2xl border border-[#2a2a38] bg-[#16161f] p-6 text-center">
                <div className="gradient-text text-2xl font-black tabular-nums">{toFaDigits('18.3')}٪</div>
                <div className="mt-1 text-xs text-[#6c6c84]">نرخ رشد ماهانه</div>
              </div>
              <div className="rounded-2xl border border-[#2a2a38] bg-[#16161f] p-6 text-center">
                <div className="gradient-text text-2xl font-black tabular-nums">{toFaDigits('4:42')}</div>
                <div className="mt-1 text-xs text-[#6c6c84]">میانگین زمان حضور کاربر</div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#2a2a38] bg-[#16161f] p-6">
              <h2 className="mb-5 text-sm font-bold text-white">منابع ورودی ترافیک فروشگاه</h2>
              <div className="space-y-4">
                {[
                  { source: 'جستجوی ارگانیک گوگل', pct: 42, color: '#7c3aed' },
                  { source: 'ورود مستقیم', pct: 28, color: '#06b6d4' },
                  { source: 'شبکه‌های اجتماعی', pct: 18, color: '#10b981' },
                  { source: 'ارجاع سایت‌های تخصصی', pct: 8, color: '#f59e0b' },
                  { source: 'خبرنامه ایمیلی', pct: 4, color: '#f43f5e' },
                ].map((row) => (
                  <div key={row.source} className="flex items-center gap-2.5 text-xs sm:gap-4">
                    <span className="w-28 shrink-0 truncate text-[#9898b4] sm:w-40">{row.source}</span>
                    <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#2a2a38]">
                      <div className="h-full rounded-full" style={{ width: `${row.pct}%`, backgroundColor: row.color }} />
                    </div>
                    <span className="w-10 text-left font-bold text-white tabular-nums">{toFaDigits(row.pct)}٪</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CATEGORIES PANEL */}
        {activePanel === 'categories' && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {CATEGORIES_LIST.map((c) => (
              <div
                key={c.id}
                className="flex items-center justify-between rounded-2xl border border-[#2a2a38] bg-[#16161f] p-5"
              >
                <div>
                  <div className="text-sm font-bold text-white">{c.name}</div>
                  <div className="mt-1 text-xs text-[#6c6c84] tabular-nums">{formatNumberFa(c.count)} محصول</div>
                </div>
                <span className="rounded-md bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-400">
                  فعال
                </span>
              </div>
            ))}
          </div>
        )}

        {/* COUPONS PANEL */}
        {activePanel === 'coupons' && (
          <div className="overflow-hidden rounded-2xl border border-[#2a2a38] bg-[#16161f]">
            <div className="overflow-x-auto">
              <table className="w-full text-right text-sm">
                <thead className="bg-[#111118] text-xs text-[#6c6c84]">
                  <tr>
                    <th className="px-4 py-3">کد تخفیف</th>
                    <th className="px-4 py-3">مقدار</th>
                    <th className="px-4 py-3">نوع</th>
                    <th className="px-4 py-3">میزان مصرف</th>
                    <th className="px-4 py-3">انقضا</th>
                    <th className="px-4 py-3">وضعیت</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2a2a38]">
                  {coupons.map((c) => (
                    <tr key={c.code}>
                      <td className="font-mono-code px-4 py-3.5 text-xs font-bold text-[#9d5cf6]">{c.code}</td>
                      <td className="px-4 py-3.5 text-xs font-bold text-white tabular-nums">{c.discountLabel}</td>
                      <td className="px-4 py-3.5 text-xs text-[#9898b4]">
                        {c.type === 'percentage' ? 'درصدی' : 'مبلغ ثابت'}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-[#9898b4] tabular-nums">{c.usage}</td>
                      <td className="px-4 py-3.5 text-xs text-[#6c6c84] tabular-nums">{c.expiry}</td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                            c.active ? 'bg-emerald-500/15 text-emerald-400' : 'bg-rose-500/15 text-rose-400'
                          }`}
                        >
                          {c.active ? 'فعال' : 'منقضی‌شده'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SETTINGS PANEL */}
        {activePanel === 'settings' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateSettings(draftSettings);
              }}
              className="space-y-4 rounded-2xl border border-[#2a2a38] bg-[#16161f] p-6"
            >
              <h2 className="text-base font-bold text-white">تنظیمات عمومی فروشگاه</h2>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">نام فروشگاه</label>
                <input
                  type="text"
                  value={draftSettings.storeName}
                  onChange={(e) => setDraftSettings({ ...draftSettings, storeName: e.target.value })}
                  className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-4 py-2.5 text-sm text-white focus:border-[#7c3aed] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">ایمیل پشتیبانی</label>
                <input
                  type="email"
                  dir="ltr"
                  value={draftSettings.storeEmail}
                  onChange={(e) => setDraftSettings({ ...draftSettings, storeEmail: e.target.value })}
                  className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-4 py-2.5 text-sm text-white focus:border-[#7c3aed] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">نرخ مالیات (درصد)</label>
                <input
                  type="number"
                  value={draftSettings.taxPercent}
                  onChange={(e) => setDraftSettings({ ...draftSettings, taxPercent: Number(e.target.value) })}
                  className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-4 py-2.5 text-sm text-white tabular-nums focus:border-[#7c3aed] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">حداقل مبلغ ارسال رایگان (تومان)</label>
                <input
                  type="number"
                  value={draftSettings.freeShippingThreshold}
                  onChange={(e) =>
                    setDraftSettings({ ...draftSettings, freeShippingThreshold: Number(e.target.value) })
                  }
                  className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-4 py-2.5 text-sm text-white tabular-nums focus:border-[#7c3aed] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#7c3aed] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#9d5cf6]"
              >
                <Check className="h-4 w-4" />
                ذخیره تنظیمات
              </button>
            </form>

            <div className="space-y-3 rounded-2xl border border-[#2a2a38] bg-[#16161f] p-6">
              <h2 className="mb-2 text-base font-bold text-white">قابلیت‌های فعال فروشگاه</h2>
              {[
                { key: 'maintenanceMode' as const, title: 'حالت نگهداری', desc: 'غیرفعال‌سازی موقت ویترین فروشگاه' },
                { key: 'reviews' as const, title: 'ثبت دیدگاه مشتریان', desc: 'اجازه درج نظر و امتیاز روی محصولات' },
                { key: 'wishlist' as const, title: 'لیست علاقه‌مندی‌ها', desc: 'فعال‌سازی دکمه ذخیره کالاها' },
                { key: 'emailNotifications' as const, title: 'اعلان‌های ایمیلی', desc: 'ارسال خودکار رسید ثبت سفارش' },
              ].map((t) => {
                const enabled = draftSettings.toggles[t.key];
                return (
                  <div
                    key={t.key}
                    className="flex items-center justify-between rounded-xl border border-[#2a2a38] bg-[#111118] p-4"
                  >
                    <div>
                      <div className="text-sm font-bold text-white">{t.title}</div>
                      <div className="text-xs text-[#6c6c84]">{t.desc}</div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={enabled}
                      onClick={() => {
                        const updated = {
                          ...draftSettings,
                          toggles: { ...draftSettings.toggles, [t.key]: !enabled },
                        };
                        setDraftSettings(updated);
                        updateSettings(updated);
                      }}
                      className={`relative h-6 w-11 rounded-full transition-colors ${
                        enabled ? 'bg-[#7c3aed]' : 'bg-[#2a2a38]'
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${
                          enabled ? 'left-0.5' : 'right-0.5'
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* Add/Edit Product Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#2a2a38] bg-[#16161f] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#2a2a38] px-6 py-4">
              <h3 className="text-base font-bold text-white">
                {editingId !== null ? 'ویرایش محصول' : 'افزودن محصول جدید'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#2a2a38] text-[#9898b4] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4 p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">نام محصول</label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="مثال: هدفون بی‌سیم Z10"
                    className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-3.5 py-2.5 text-sm text-white focus:border-[#7c3aed] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">برند</label>
                  <input
                    type="text"
                    value={formBrand}
                    onChange={(e) => setFormBrand(e.target.value)}
                    placeholder="SONIX"
                    className="font-mono-code w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-3.5 py-2.5 text-sm text-white focus:border-[#7c3aed] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">قیمت (تومان)</label>
                  <input
                    type="number"
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    placeholder="6850000"
                    className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-3.5 py-2.5 text-sm text-white tabular-nums focus:border-[#7c3aed] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">قیمت قبلی (اختیاری)</label>
                  <input
                    type="number"
                    value={formOldPrice}
                    onChange={(e) => setFormOldPrice(e.target.value)}
                    placeholder="7900000"
                    className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-3.5 py-2.5 text-sm text-white tabular-nums focus:border-[#7c3aed] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">دسته‌بندی</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as ProductCategory)}
                    className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-3.5 py-2.5 text-sm text-white focus:border-[#7c3aed] focus:outline-none"
                  >
                    <option value="headphones">هدفون</option>
                    <option value="earbuds">ایرباد بی‌سیم</option>
                    <option value="speakers">اسپیکر</option>
                    <option value="accessories">لوازم جانبی</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">برچسب</label>
                  <select
                    value={formBadge}
                    onChange={(e) => setFormBadge(e.target.value)}
                    className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-3.5 py-2.5 text-sm text-white focus:border-[#7c3aed] focus:outline-none"
                  >
                    <option value="">بدون برچسب</option>
                    <option value="new">جدید</option>
                    <option value="sale">تخفیف ویژه</option>
                    <option value="hot">پرفروش</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#9898b4]">توضیحات</label>
                <textarea
                  rows={3}
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  placeholder="توضیحات کوتاه درباره ویژگی‌های محصول..."
                  className="w-full rounded-xl border border-[#2a2a38] bg-[#111118] px-3.5 py-2.5 text-sm text-white focus:border-[#7c3aed] focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 border-t border-[#2a2a38] pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full border border-[#2a2a38] px-5 py-2 text-xs font-semibold text-[#9898b4] hover:text-white"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#7c3aed] px-6 py-2 text-xs font-bold text-white hover:bg-[#9d5cf6]"
                >
                  <Check className="h-4 w-4" />
                  ذخیره محصول
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
