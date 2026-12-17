import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { navigate } = useStore();

  return (
    <footer className="border-t border-[#2a2a38] bg-[#111118] pt-14 pb-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="font-brand mb-4 text-xl font-black tracking-widest text-white">
              CRESC<span className="text-[#9d5cf6]">ENDO</span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-[#6c6c84]">
              تجهیزات صوتی مرجع و لوازم جانبی فناوری. مهندسی‌شده برای صدابرداران و عاشقان موسیقی شفاف.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h4 className="mb-4 text-xs font-bold tracking-wider text-[#f1f1f8]">فروشگاه</h4>
            <ul className="space-y-2.5 text-sm text-[#6c6c84]">
              <li>
                <button type="button" onClick={() => navigate({ page: 'products' })} className="transition-colors hover:text-[#9d5cf6]">
                  همه محصولات
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'categories' })} className="transition-colors hover:text-[#9d5cf6]">
                  دسته‌بندی‌ها
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'products', filter: 'sale' })} className="transition-colors hover:text-[#9d5cf6]">
                  فروش ویژه
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'products', filter: 'new' })} className="transition-colors hover:text-[#9d5cf6]">
                  جدیدترین‌ها
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'products', filter: 'hot' })} className="transition-colors hover:text-[#9d5cf6]">
                  پرفروش‌ترین‌ها
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="mb-4 text-xs font-bold tracking-wider text-[#f1f1f8]">حساب کاربری</h4>
            <ul className="space-y-2.5 text-sm text-[#6c6c84]">
              <li>
                <button type="button" onClick={() => navigate({ page: 'login' })} className="transition-colors hover:text-[#9d5cf6]">
                  ورود
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'register' })} className="transition-colors hover:text-[#9d5cf6]">
                  ثبت‌نام
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'profile' })} className="transition-colors hover:text-[#9d5cf6]">
                  پروفایل کاربری
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'orders' })} className="transition-colors hover:text-[#9d5cf6]">
                  سفارش‌های من
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'wishlist' })} className="transition-colors hover:text-[#9d5cf6]">
                  علاقه‌مندی‌ها
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="mb-4 text-xs font-bold tracking-wider text-[#f1f1f8]">پشتیبانی</h4>
            <ul className="space-y-2.5 text-sm text-[#6c6c84]">
              <li>
                <button type="button" onClick={() => navigate({ page: 'about' })} className="transition-colors hover:text-[#9d5cf6]">
                  درباره کرشندو
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'admin' })} className="transition-colors hover:text-[#9d5cf6]">
                  پنل مدیریت
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'orders' })} className="transition-colors hover:text-[#9d5cf6]">
                  پیگیری مرسوله
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate({ page: 'products' })} className="transition-colors hover:text-[#9d5cf6]">
                  ضمانت ۲۴ ماهه
                </button>
              </li>
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-2">
            <h4 className="mb-4 text-xs font-bold tracking-wider text-[#f1f1f8]">تماس با ما</h4>
            <ul className="space-y-3 text-sm text-[#6c6c84]">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#9d5cf6]" />
                <span>تهران، بلوار نلسون ماندلا، پلاک ۱۲۳</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[#9d5cf6]" />
                <span className="font-mono-code break-all text-xs">hello@crescendo.store</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[#9d5cf6]" />
                <span className="tabular-nums">۰۲۱-۸۸۰۰۴۴۰۰</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#2a2a38] pt-6 text-xs text-[#6c6c84] sm:flex-row">
          <span>© ۱۴۰۵ کرشندو (CRESCENDO). تمامی حقوق محفوظ است.</span>
          <div className="flex items-center gap-6">
            <button type="button" onClick={() => navigate({ page: 'about' })} className="hover:text-[#f1f1f8]">
              حریم خصوصی
            </button>
            <button type="button" onClick={() => navigate({ page: 'about' })} className="hover:text-[#f1f1f8]">
              قوانین و مقررات
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
