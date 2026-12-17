import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_COUPONS,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_SETTINGS,
  INITIAL_USERS,
} from '../data/storeData';
import type {
  CartItem,
  CouponItem,
  Order,
  Product,
  RoutePage,
  RouteState,
  StoreSettings,
  UserAccount,
} from '../types/store';

interface ToastState {
  visible: boolean;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface StoreContextValue {
  route: RouteState;
  navigate: (next: RouteState) => void;
  products: Product[];
  addProduct: (p: Omit<Product, 'id'>) => void;
  updateProduct: (p: Product) => void;
  deleteProduct: (id: number) => void;
  cart: CartItem[];
  addToCart: (productId: number, qty?: number, selectedColor?: string) => void;
  removeFromCart: (productId: number) => void;
  updateCartQty: (productId: number, delta: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  wishlist: Product[];
  toggleWishlist: (productId: number) => boolean;
  removeFromWishlist: (productId: number) => void;
  isWishlisted: (productId: number) => boolean;
  currentUser: UserAccount | null;
  login: (user: UserAccount) => void;
  logout: () => void;
  updateProfile: (patch: Partial<UserAccount>) => void;
  orders: Order[];
  placeNewOrder: (customerName: string, total: number, productIds: number[], itemCount: number) => Order;
  users: UserAccount[];
  coupons: CouponItem[];
  settings: StoreSettings;
  updateSettings: (next: StoreSettings) => void;
  toast: ToastState;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function safeReadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<RouteState>({ page: 'home' });
  const [products, setProducts] = useState<Product[]>(() =>
    safeReadStorage<Product[]>('crescendo_fa_products', INITIAL_PRODUCTS)
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    safeReadStorage<CartItem[]>('crescendo_fa_cart', [])
  );
  const [wishlist, setWishlist] = useState<Product[]>(() =>
    safeReadStorage<Product[]>('crescendo_fa_wishlist', [])
  );
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() =>
    safeReadStorage<UserAccount | null>('crescendo_fa_user', null)
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    safeReadStorage<Order[]>('crescendo_fa_orders', INITIAL_ORDERS)
  );
  const [users] = useState<UserAccount[]>(INITIAL_USERS);
  const [coupons] = useState<CouponItem[]>(INITIAL_COUPONS);
  const [settings, setSettings] = useState<StoreSettings>(() =>
    safeReadStorage<StoreSettings>('crescendo_fa_settings', INITIAL_SETTINGS)
  );

  const [toast, setToast] = useState<ToastState>({
    visible: false,
    message: '',
    type: 'success',
  });

  useEffect(() => {
    try {
      localStorage.setItem('crescendo_fa_products', JSON.stringify(products));
    } catch {
      // ignore storage quota
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem('crescendo_fa_cart', JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('crescendo_fa_wishlist', JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem('crescendo_fa_user', JSON.stringify(currentUser));
      } else {
        localStorage.removeItem('crescendo_fa_user');
      }
    } catch {
      // ignore
    }
  }, [currentUser]);

  useEffect(() => {
    try {
      localStorage.setItem('crescendo_fa_orders', JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem('crescendo_fa_settings', JSON.stringify(settings));
    } catch {
      // ignore
    }
  }, [settings]);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ visible: true, message, type });
  };

  useEffect(() => {
    if (!toast.visible) return;
    const id = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 3200);
    return () => window.clearTimeout(id);
  }, [toast.visible, toast.message]);

  const navigate = (next: RouteState) => {
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (productId: number, qty = 1, selectedColor?: string) => {
    const prod = products.find((p) => p.id === productId);
    if (!prod) return;
    setCart((prev) => {
      const existing = prev.find((c) => c.id === productId);
      if (existing) {
        return prev.map((c) => (c.id === productId ? { ...c, qty: c.qty + qty } : c));
      }
      return [...prev, { ...prod, qty, selectedColor }];
    });
    showToast(`«${prod.name}» به سبد خرید اضافه شد.`, 'success');
  };

  const removeFromCart = (productId: number) => {
    setCart((prev) => prev.filter((c) => c.id !== productId));
  };

  const updateCartQty = (productId: number, delta: number) => {
    setCart((prev) =>
      prev.map((c) => (c.id === productId ? { ...c, qty: Math.max(1, c.qty + delta) } : c))
    );
  };

  const clearCart = () => {
    setCart([]);
    showToast('سبد خرید خالی شد.', 'info');
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const isWishlisted = (productId: number) => wishlist.some((w) => w.id === productId);

  const toggleWishlist = (productId: number): boolean => {
    const prod = products.find((p) => p.id === productId);
    if (!prod) return false;
    const exists = wishlist.some((w) => w.id === productId);
    if (exists) {
      setWishlist((prev) => prev.filter((w) => w.id !== productId));
      showToast('از لیست علاقه‌مندی‌ها حذف شد.', 'info');
      return false;
    } else {
      setWishlist((prev) => [...prev, prod]);
      showToast(`«${prod.name}» به علاقه‌مندی‌ها اضافه شد.`, 'success');
      return true;
    }
  };

  const removeFromWishlist = (productId: number) => {
    setWishlist((prev) => prev.filter((w) => w.id !== productId));
    showToast('کالا از علاقه‌مندی‌ها حذف شد.', 'info');
  };

  const login = (user: UserAccount) => {
    setCurrentUser(user);
  };

  const logout = () => {
    setCurrentUser(null);
    showToast('با موفقیت از حساب کاربری خارج شدید.', 'info');
    navigate({ page: 'login' });
  };

  const updateProfile = (patch: Partial<UserAccount>) => {
    setCurrentUser((prev) => (prev ? { ...prev, ...patch } : prev));
    showToast('اطلاعات حساب کاربری با موفقیت ذخیره شد.', 'success');
  };

  const addProduct = (p: Omit<Product, 'id'>) => {
    const nextId = products.length ? Math.max(...products.map((x) => x.id)) + 1 : 1;
    setProducts((prev) => [{ ...p, id: nextId }, ...prev]);
    showToast('محصول جدید با موفقیت اضافه شد.', 'success');
  };

  const updateProduct = (updated: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    showToast('تغییرات محصول ذخیره شد.', 'success');
  };

  const deleteProduct = (id: number) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast('محصول حذف شد.', 'info');
  };

  const placeNewOrder = (
    customerName: string,
    total: number,
    productIds: number[],
    itemCount: number
  ): Order => {
    const orderNum = Math.floor(1050 + Math.random() * 8900);
    const newOrder: Order = {
      id: `ORD-${orderNum}`,
      customerName: customerName || currentUser?.name || 'مشتری کرشندو',
      date: '۱۴۰۵/۰۹/۲۵',
      status: 'processing',
      items: itemCount,
      productIds: productIds.length ? productIds : [1],
      total,
      trackingCode: `IR-TRK-${orderNum}92`,
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    return newOrder;
  };

  const updateSettings = (next: StoreSettings) => {
    setSettings(next);
    showToast('تنظیمات فروشگاه ذخیره شد.', 'success');
  };

  return (
    <StoreContext.Provider
      value={{
        route,
        navigate,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        cart,
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart,
        cartTotal,
        cartCount,
        wishlist,
        toggleWishlist,
        removeFromWishlist,
        isWishlisted,
        currentUser,
        login,
        logout,
        updateProfile,
        orders,
        placeNewOrder,
        users,
        coupons,
        settings,
        updateSettings,
        toast,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}

export type { RoutePage };
