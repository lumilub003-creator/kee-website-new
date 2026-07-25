export interface ColorOption {
  name: string;
  value: string; // hex code or Tailwind color
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  status?: 'pending' | 'approved' | 'hidden';
  productId?: string;
}

export interface Product {
  id: string; // Used as SKU or unique ID
  name: string;
  tagline?: string;
  brand?: string;
  sku?: string;
  collection: 'Kurtis' | 'Raw Silk Kurtis' | 'Maxi Dresses' | 'Co-ord Sets' | 'Party Wear' | 'Western Wear' | string;
  price: number; // in INR
  originalPrice?: number; // for discount
  images: string[];
  sizes: ('XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL')[];
  colors: ColorOption[];
  fabric: string;
  washCare: string;
  stock: number; // 0 means Sold Out
  description: string;
  tags?: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
  isFeatured?: boolean;
  isHide?: boolean;
  soldOut?: boolean;
  rating: number;
  reviews: Review[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface CartItem {
  product: Product;
  selectedSize: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';
  selectedColor: ColorOption;
  quantity: number;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  ctaText: string;
  ctaView: string; // 'shop' | 'about' | 'contact' etc.
  ctaArg?: string;
  isActive: boolean;
  order?: number;
}

export interface CustomerUser {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  totalSpent?: number;
  ordersCount?: number;
}

export interface OrderCustomerInfo {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
}

export interface OrderPricing {
  subtotal: number;
  deliveryCharge: number;
  discountAmount: number;
  grandTotal: number;
  appliedCoupon: string | null;
}

export interface OrderPayment {
  method: 'upi' | 'razorpay' | 'phonepe' | 'cod';
  upiRefNo?: string;
  receiptName?: string | null;
  transactionId?: string;
  status?: 'Pending' | 'Paid' | 'Failed';
}

export type OrderStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Packed'
  | 'Shipped'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled'
  | 'Returned';

export interface Order {
  orderId: string;
  items: CartItem[];
  customer: OrderCustomerInfo;
  pricing: OrderPricing;
  payment: OrderPayment;
  date: string;
  status: OrderStatus;
  estimatedDelivery: string;
  trackingAWB?: string;
  trackingCourier?: string;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: 'percentage' | 'flat';
  discountValue: number;
  minOrderValue: number;
  expiryDate: string;
  usageLimit: number;
  usedCount: number;
  isActive: boolean;
}

export interface CategoryItem {
  id: string;
  name: string;
  image: string;
  description: string;
  slug: string;
}

export interface StateShippingRate {
  state: string;
  charge: number;
}

export interface StoreSettings {
  storeName: string;
  logoUrl: string;
  faviconUrl: string;
  whatsappNumber: string;
  instagramLink: string;
  facebookLink: string;
  contactEmail: string;
  address: string;
  shippingCharges: number;
  freeShippingLimit: number;
  returnPolicy: string;
  privacyPolicy: string;
  termsConditions: string;
  codEnabled: boolean;
  razorpayEnabled: boolean;
  razorpayKeyId: string;
  razorpayKeySecret: string;
  phonePeEnabled: boolean;
  phonePeMerchantId: string;
  upiEnabled: boolean;
  upiId: string;
  shippingByState: StateShippingRate[];
}

export interface AdminNotification {
  id: string;
  title: string;
  message: string;
  type: 'order' | 'stock' | 'review';
  read: boolean;
  createdAt: string;
  link?: string;
}
