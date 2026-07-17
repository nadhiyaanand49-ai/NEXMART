/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Store {
  id: string;
  name: string;
  distance: number; // in km
  rating: number;
  reviewsCount: number;
  image: string;
  deliveryTime: string; // e.g. "10-15 mins"
  banner: string;
  logo: string;
  location: { x: number; y: number }; // Relative coordinates for mock map
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  storeId: string;
  storeName: string;
  distance: number;
  rating: number;
  stock: number;         // Available stock
  reservedStock: number; // Stock currently reserved in countdowns
  totalStock: number;    // Initial stock
  isFlashSale?: boolean;
  flashSaleDiscount?: number; // e.g. 30 for 30%
  flashSaleTimer?: number; // Countdown in seconds
  unit: string;          // e.g. "500g", "1 litre", "1 pack"
  views?: number;        // Live view count for flash sale urgency
  reservationProgress?: number; // percentage of stock reserved
  isBackInStock?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  storeId: string;
  reservedUntil?: number; // Timestamp for flash sale items
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  savings: number;
  taxes: number;
  deliveryFee: number;
  status: 'placed' | 'accepted' | 'preparing' | 'ready_for_pickup' | 'picked_up' | 'out_for_delivery' | 'delivered';
  timeline: {
    placed: string;
    accepted?: string;
    preparing?: string;
    ready_for_pickup?: string;
    picked_up?: string;
    out_for_delivery?: string;
    delivered?: string;
  };
  address: string;
  estimatedArrival: string;
  deliveryPartner?: {
    name: string;
    phone: string;
    rating: number;
    avatar: string;
  };
  // Store-wise breakdown of independent tracking progress
  storeProgress: {
    [storeId: string]: {
      storeName: string;
      status: 'preparing' | 'ready' | 'picked_up';
      items: { name: string; qty: number }[];
    };
  };
}

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'flash_sale';
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  productId?: string;
}

export type PageType = 
  | 'home' 
  | 'search' 
  | 'product-details' 
  | 'store-details' 
  | 'cart' 
  | 'checkout' 
  | 'tracking' 
  | 'history' 
  | 'wishlist' 
  | 'profile' 
  | 'vendor-dashboard';

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(price);
};

