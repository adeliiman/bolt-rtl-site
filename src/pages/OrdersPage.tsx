import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  Clock,
  Cog,
  Eye,
  Package,
  Truck,
  X,
  XCircle,
} from 'lucide-react';
import { formatNumberFa, formatPriceFa } from '../data/storeData';
import { useStore } from '../context/StoreContext';
import type { Order, OrderStatus } from '../types/store';
import { ProductVisual } from '../components/ProductVisual';

const STATUS_CONFIG: Record<
  OrderStatus,
  { label: string; badgeClass: string; icon: React.ComponentType<{ className?: string }> }
> = {
  pending: { label: 'در انتظار تایید', badgeClass: 'bg-amber-500/15 text-amber-400', icon: Clock },
  processing: { label: 'در حال پردازش', badgeClass: 'bg-[#06b6d4]/15 text-[#06b6d4]', icon: Cog },
  shipped: { label: 'ارسال شده', badgeClass: 'bg-[#7c3aed]/20 text-[#9d5cf6]', icon: Truck },
  delivered: { label: 'تحویل شده', badgeClass: 'bg-emerald-500/15 text-emerald-400', icon: CheckCircle2 },
  cancelled: { label: 'لغو شده', badgeClass: 'bg-rose-500/15 text-rose-400', icon: XCircle },
};

export const OrdersPage: React.FC = () => {
  const { orders, products, navigate } = useStore();
  const [filter, setFilter] = useState<'all' | OrderStatus>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filtered = filter === 'all' ? orders : orders.filter((o) => o.status === filter);

  const steps: OrderStatus[] = ['pending', 'processing', 'shipped', 'delivered'];

  return (
    <div className="pt-16">
      <div className="border-b border-[#2a2a38] bg-gradient-to-br from-[#0a0a0f] to-[#110b20] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-2 flex items-center gap-2 text-xs text-[#6c6c84]">
            <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#9d5cf6]">
              خانه
            </button>
            <ChevronLeft className="h-3.5 w-3.5" />
            <button type="button" onClick={() => navigate({ page: 'profile' })} className="hover:text-[#9d5cf6]">
              پروفایل
            </button>
            <ChevronLeft className="h-3.5 w-3.5" />
            <span className="font-medium text-[#f1f1f8]">سفارش‌های من</span>
          </div>
          <h1 className="text-2xl font-black text-white sm:text-3xl">سفارش‌های من</h1>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap gap-2">
          {[
            { key: 'all' as const, label: 'همه سفارش‌ها' },
            { key: 'pending' as const, label: 'در انتظار تایید' },
            { key: 'processing' as const, label: 'در حال پردازش' },
            { key: 'shipped' as const, label: 'ارسال شده' },
            { key: 'delivered' as const, label: 'تحویل شده' },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                filter === tab.key
                  ? 'bg-[#7c3aed] text-white'
                  : 'border border-[#2a2a38] bg-[#16161f] text-[#9898b4] hover:border-[#7c3aed] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-[#2a2a38] bg-[#16161f] py-16 text-center">
            <Package className="mx-auto mb-3 h-12 w-12 text-[#6c6c84]" />
            <h3 className="mb-1 text-lg font-bold text-white">سفارشی در این وضعیت یافت نشد</h3>
            <p className="text-sm text-[#9898b4]">فیلتر دیگری را انتخاب کنید.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((order) => {
              const sc = STATUS_CONFIG[order.status];
              const StatusIcon = sc.icon;
              const orderProducts = order.productIds
                .map((id) => products.find((p) => p.id === id))
                .filter((p): p is NonNullable<typeof p> => Boolean(p));

              return (
                <div
                  key={order.id}
                  className="overflow-hidden rounded-2xl border border-[#2a2a38] bg-[#16161f] transition-colors hover:border-[#7c3aed]/40"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2a2a38] bg-[#111118] px-5 py-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <div>
                        <div className="font-mono-code text-sm font-bold text-white">#{order.id}</div>
                        <div className="text-xs text-[#6c6c84] tabular-nums">{order.date}</div>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold ${sc.badgeClass}`}
                      >
                        <StatusIcon className="h-3.5 w-3.5" />
                        {sc.label}
                      </span>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="text-sm font-extrabold text-white tabular-nums">
                        {formatPriceFa(order.total)}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(order)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#7c3aed] px-4 py-1.5 text-xs font-semibold text-[#9d5cf6] hover:bg-[#7c3aed] hover:text-white"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        جزئیات
                      </button>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-2.5">
                        {orderProducts.map((p) => (
                          <div
                            key={p.id}
                            className="h-14 w-14 overflow-hidden rounded-xl border border-[#2a2a38] bg-[#111118]"
                          >
                            <ProductVisual product={p} className="h-full w-full" />
                          </div>
                        ))}
                      </div>
                      <span className="text-xs text-[#9898b4] tabular-nums">
                        {formatNumberFa(order.items)} قلم کالا
                      </span>
                    </div>

                    {order.status === 'shipped' && (
                      <div className="mt-4 rounded-xl border border-[#7c3aed]/25 bg-[#7c3aed]/10 p-3.5">
                        <div className="mb-1 flex items-center gap-2 text-xs font-bold text-white">
                          <Truck className="h-4 w-4 text-[#9d5cf6]" />
                          کد رهگیری پستی: <span className="font-mono-code">{order.trackingCode || 'IR-TRK-847200'}</span>
                        </div>
                        <div className="text-xs text-[#9898b4]">زمان تحویل تخمینی: ۲۲ تیر ۱۴۰۵</div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#2a2a38] bg-[#16161f] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#2a2a38] px-6 py-4">
              <h3 className="text-base font-bold text-white">
                جزئیات سفارش <span className="font-mono-code text-[#9d5cf6]">#{selectedOrder.id}</span>
              </h3>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#2a2a38] text-[#9898b4] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6">
              {/* Progress */}
              <div className="mb-6 flex items-center justify-between gap-2 overflow-x-auto pb-2">
                {steps.map((s, idx) => {
                  const activeIdx = steps.indexOf(selectedOrder.status);
                  const reached = idx <= activeIdx;
                  return (
                    <React.Fragment key={s}>
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        <div
                          className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                            reached ? 'bg-[#7c3aed] text-white' : 'bg-[#111118] text-[#6c6c84]'
                          }`}
                        >
                          {formatNumberFa(idx + 1)}
                        </div>
                        <span className={`text-xs font-semibold ${reached ? 'text-white' : 'text-[#6c6c84]'}`}>
                          {STATUS_CONFIG[s].label}
                        </span>
                      </div>
                      {idx < steps.length - 1 && (
                        <div className={`h-0.5 min-w-4 flex-1 ${idx < activeIdx ? 'bg-[#7c3aed]' : 'bg-[#2a2a38]'}`} />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              <h4 className="mb-3 text-sm font-bold text-white">اقلام سفارش</h4>
              <div className="mb-5 space-y-2.5">
                {selectedOrder.productIds.map((pid) => {
                  const prod = products.find((p) => p.id === pid) || products[0];
                  return (
                    <div
                      key={pid}
                      className="flex items-center gap-3 rounded-xl bg-[#111118] p-3"
                    >
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-[#16161f]">
                        <ProductVisual product={prod} className="h-full w-full" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-bold text-white">{prod.name}</div>
                        <div className="font-mono-code text-xs text-[#6c6c84]">{prod.brand}</div>
                      </div>
                      <div className="text-sm font-bold text-white tabular-nums">{formatPriceFa(prod.price)}</div>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-2 border-t border-[#2a2a38] pt-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#9898b4]">جمع کل</span>
                  <span className="text-white tabular-nums">{formatPriceFa(selectedOrder.total)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#9898b4]">ارسال</span>
                  <span className="text-emerald-400">رایگان</span>
                </div>
                <div className="flex justify-between border-t border-[#2a2a38] pt-2">
                  <span className="font-extrabold text-white">مبلغ نهایی</span>
                  <span className="font-black text-[#9d5cf6] tabular-nums">{formatPriceFa(selectedOrder.total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
