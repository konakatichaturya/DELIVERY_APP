export interface Restaurant {
  id: string;
  name: string;
  imageUrl: string;
  /** Rotates on the Home screen card; falls back to [imageUrl] if empty. */
  galleryImageUrls: string[];
  rating: number;
  ratingCount: number;
  cuisines: string[];
  deliveryTimeMinutes: number;
  deliveryFee: number;
  priceLevel: 1 | 2 | 3;
  distanceKm: number;
  promoted?: boolean;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  isVeg: boolean;
  isPopular?: boolean;
  spiceLevel?: 0 | 1 | 2 | 3;
}

export interface CartItem {
  menuItemId: string;
  restaurantId: string;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
}

export const ORDER_STATUS_SEQUENCE = ['placed', 'preparing', 'out_for_delivery', 'delivered'] as const;

export type OrderStatus = (typeof ORDER_STATUS_SEQUENCE)[number] | 'cancelled';

export interface OrderStatusEvent {
  status: OrderStatus;
  timestamp: string;
}

export type CardBrand = 'Visa' | 'Mastercard' | 'Amex' | 'Card';

export interface PaymentInfo {
  brand: CardBrand;
  last4: string;
}

export interface Order {
  id: string;
  restaurantId: string;
  restaurantName: string;
  restaurantImageUrl: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  deliveryAddress: string;
  status: OrderStatus;
  statusHistory: OrderStatusEvent[];
  createdAt: string;
  estimatedDeliveryMinutes: number;
  payment: PaymentInfo;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface SavedAddress {
  id: string;
  label: string;
  address: string;
}
