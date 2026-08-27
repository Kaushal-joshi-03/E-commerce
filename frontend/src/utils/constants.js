export const ROLES = {
  CUSTOMER: 'CUSTOMER',
  SELLER: 'SELLER',
  ADMIN: 'ADMIN',
};

export const ORDER_STATUS = {
  PENDING: 'PENDING',
  PROCESSING: 'PROCESSING',
  SHIPPED: 'SHIPPED',
  OUT_FOR_DELIVERY: 'OUT_FOR_DELIVERY',
  DELIVERED: 'DELIVERED',
  CANCELLED: 'CANCELLED',
  RETURN_REQUESTED: 'RETURN_REQUESTED',
  RETURNED: 'RETURNED',
};

export const ORDER_STATUS_COLORS = {
  PENDING: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  PROCESSING: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  SHIPPED: { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200' },
  OUT_FOR_DELIVERY: { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
  DELIVERED: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  CANCELLED: { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200' },
  RETURN_REQUESTED: { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200' },
  RETURNED: { bg: 'bg-slate-100', text: 'text-slate-700', border: 'border-slate-300' },
};

export const SELLER_STATUS_COLORS = {
  VERIFIED: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  PENDING: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  REJECTED: { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200' },
  SUSPENDED: { bg: 'bg-slate-100', text: 'text-slate-700', border: 'border-slate-300' },
};

export const USER_STATUS_COLORS = {
  ACTIVE: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  SUSPENDED: { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200' },
  UNVERIFIED: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
};

export const DEFAULT_PAGE_LIMIT = 12;

export const SORT_OPTIONS = [
  { label: 'Most Popular', value: 'popular' },
  { label: 'Newest Arrivals', value: 'newest' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Highest Rated', value: 'rating_desc' },
];

export const NAV_CATEGORIES = [
  { name: 'Electronics & Gadgets', slug: 'electronics', icon: 'Smartphone' },
  { name: 'Fashion & Apparel', slug: 'fashion', icon: 'Shirt' },
  { name: 'Home & Living', slug: 'home-living', icon: 'Home' },
  { name: 'Audio & Acoustics', slug: 'audio', icon: 'Headphones' },
  { name: 'Gaming & VR', slug: 'gaming', icon: 'Gamepad2' },
  { name: 'Wearables & Smartwatches', slug: 'wearables', icon: 'Watch' },
];

export const COUPON_CODES = {
  AURORA20: { code: 'AURORA20', discountPercent: 20, minSpend: 50, description: '20% off orders over $50' },
  WELCOME10: { code: 'WELCOME10', discountPercent: 10, minSpend: 0, description: '10% off for new explorers' },
  TECH50: { code: 'TECH50', discountAmount: 50, minSpend: 250, description: '$50 flat off orders over $250' },
};
