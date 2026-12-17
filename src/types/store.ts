export type ProductCategory =
  | 'headphones'
  | 'earbuds'
  | 'speakers'
  | 'accessories'
  | 'gaming';

export type ProductBadge = 'new' | 'sale' | 'hot' | null;

export type VisualKind =
  | 'photo'
  | 'bassbox'
  | 'airbud'
  | 'charger'
  | 'anc-headphone'
  | 'mini-speaker'
  | 'cable'
  | 'stand';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: number;
  name: string;
  enName: string;
  brand: string;
  category: ProductCategory;
  price: number;
  oldPrice: number | null;
  rating: number;
  reviews: number;
  badge: ProductBadge;
  image: string;
  visualKind?: VisualKind;
  desc: string;
  features?: string[];
  specs?: ProductSpec[];
}

export interface CartItem extends Product {
  qty: number;
  selectedColor?: string;
}

export type OrderStatus =
  | 'pending'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export interface Order {
  id: string;
  customerName: string;
  date: string;
  status: OrderStatus;
  items: number;
  productIds: number[];
  total: number;
  trackingCode?: string;
}

export interface UserAccount {
  id?: number;
  name: string;
  email: string;
  phone?: string;
  bio?: string;
  role: 'admin' | 'user';
  status?: 'active' | 'inactive';
  joined?: string;
  orders?: number;
}

export interface CouponItem {
  code: string;
  discountLabel: string;
  type: 'percentage' | 'fixed';
  value: number;
  usage: string;
  expiry: string;
  active: boolean;
}

export interface CategorySummary {
  id: string;
  slug: ProductCategory | 'all';
  name: string;
  count: number;
  iconKey: 'headphones' | 'earbuds' | 'speakers' | 'accessories' | 'gaming' | 'smart' | 'mic' | 'battery';
  image?: string;
  fromPrice?: number;
  active: boolean;
}

export type RoutePage =
  | 'home'
  | 'products'
  | 'categories'
  | 'product-detail'
  | 'cart'
  | 'checkout'
  | 'wishlist'
  | 'orders'
  | 'profile'
  | 'about'
  | 'login'
  | 'register'
  | 'admin';

export interface RouteState {
  page: RoutePage;
  productId?: number;
  category?: string;
  filter?: string;
  query?: string;
}

export interface StoreSettings {
  storeName: string;
  storeEmail: string;
  currency: string;
  taxPercent: number;
  freeShippingThreshold: number;
  toggles: {
    maintenanceMode: boolean;
    reviews: boolean;
    wishlist: boolean;
    productComparison: boolean;
    emailNotifications: boolean;
    liveChat: boolean;
  };
}
