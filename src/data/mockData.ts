/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Store, Product } from '../types';

export const STORES: Store[] = [
  {
    id: 'store-1',
    name: 'Fresh Mart Supermarket',
    distance: 1.2,
    rating: 4.8,
    reviewsCount: 1420,
    image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    deliveryTime: '10-15 mins',
    banner: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=1200&auto=format&fit=crop&q=80',
    logo: '🥬',
    location: { x: 30, y: 40 }
  },
  {
    id: 'store-2',
    name: 'Daily Grocery Hub',
    distance: 2.1,
    rating: 4.6,
    reviewsCount: 890,
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    deliveryTime: '15-20 mins',
    banner: 'https://images.unsplash.com/photo-1534723452862-4c874018d66d?w=1200&auto=format&fit=crop&q=80',
    logo: '🛒',
    location: { x: 75, y: 25 }
  },
  {
    id: 'store-3',
    name: 'Green Field Organic Store',
    distance: 0.8,
    rating: 4.9,
    reviewsCount: 2130,
    image: 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    deliveryTime: '8-12 mins',
    banner: 'https://images.unsplash.com/photo-1543083505-590d22e4fa72?w=1200&auto=format&fit=crop&q=80',
    logo: '🍏',
    location: { x: 45, y: 70 }
  },
  {
    id: 'store-4',
    name: 'Sweet Bliss Artisan Bakery',
    distance: 3.5,
    rating: 4.7,
    reviewsCount: 640,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    deliveryTime: '20-25 mins',
    banner: 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?w=1200&auto=format&fit=crop&q=80',
    logo: '🥐',
    location: { x: 90, y: 80 }
  }
];

export const CATEGORIES = [
  { id: 'all', name: 'All Items', icon: '✨', count: 24 },
  { id: 'vegetables', name: 'Vegetables & Fruits', icon: '🥦', count: 8 },
  { id: 'dairy', name: 'Dairy, Bread & Eggs', icon: '🥛', count: 6 },
  { id: 'snacks', name: 'Snacks & Munchies', icon: '🍿', count: 5 },
  { id: 'instant', name: 'Instant Food', icon: '🍜', count: 4 },
  { id: 'bakery', name: 'Bakery & Sweets', icon: '🧁', count: 3 }
];

export const INITIAL_PRODUCTS: Product[] = [
  // Vegetables & Fruits
  {
    id: 'p-1',
    name: 'Organic Vine Tomatoes',
    description: 'Fresh, juicy vine-ripened organic tomatoes. Hand-picked from sustainable local greenhouses. Perfect for salads, soups, or gourmet sauces.',
    price: 45,
    originalPrice: 60,
    image: 'https://images.unsplash.com/photo-1595855759920-86582396756a?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    category: 'vegetables',
    storeId: 'store-3',
    storeName: 'Green Field Organic Store',
    distance: 0.8,
    rating: 4.9,
    stock: 12,
    reservedStock: 0,
    totalStock: 30,
    unit: '500g'
  },
  {
    id: 'p-2',
    name: 'Fresh Cavendish Bananas',
    description: 'Naturally sweet and perfectly ripe yellow bananas. Loaded with potassium and instant energy. Clean and pesticide-free.',
    price: 50,
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    category: 'vegetables',
    storeId: 'store-3',
    storeName: 'Green Field Organic Store',
    distance: 0.8,
    rating: 4.8,
    stock: 25,
    reservedStock: 0,
    totalStock: 50,
    unit: '1 bunch (approx. 5-6 pcs)'
  },
  {
    id: 'p-3',
    name: 'California Seedless Red Grapes',
    description: 'Premium quality sweet red grapes, crunchy and plump. Rinsed and ready to eat. Perfect snack for kids and adults alike.',
    price: 180,
    originalPrice: 240,
    image: 'https://images.unsplash.com/photo-1537084642907-629340c7e09e?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    category: 'vegetables',
    storeId: 'store-1',
    storeName: 'Fresh Mart Supermarket',
    distance: 1.2,
    rating: 4.7,
    stock: 8,
    reservedStock: 0,
    totalStock: 15,
    unit: '500g'
  },
  {
    id: 'p-4',
    name: 'Crispy Iceberg Lettuce',
    description: 'Fresh and highly crunchy green iceberg lettuce head. Locally farmed, pesticide-screened, and packed under climate control.',
    price: 90,
    image: 'https://images.unsplash.com/photo-1622484211148-717af993b2de?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    category: 'vegetables',
    storeId: 'store-3',
    storeName: 'Green Field Organic Store',
    distance: 0.8,
    rating: 4.6,
    stock: 14,
    reservedStock: 0,
    totalStock: 25,
    unit: '1 head'
  },

  // Dairy, Bread & Eggs
  {
    id: 'p-5',
    name: 'Amul Pure Salted Butter',
    description: 'Deliciously creamy and smooth pasteurized salted butter, loved globally. Ideal for cooking, baking, or spreading over hot toast.',
    price: 275,
    image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    category: 'dairy',
    storeId: 'store-1',
    storeName: 'Fresh Mart Supermarket',
    distance: 1.2,
    rating: 4.9,
    stock: 18,
    reservedStock: 0,
    totalStock: 40,
    unit: '500g'
  },
  {
    id: 'p-6',
    name: 'Organic Whole Pasture Milk',
    description: 'Fresh grass-fed organic cow milk. Flash pasteurized to retain essential nutrients and maximum creaminess. Homogenized.',
    price: 85,
    originalPrice: 110,
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    category: 'dairy',
    storeId: 'store-3',
    storeName: 'Green Field Organic Store',
    distance: 0.8,
    rating: 4.9,
    stock: 22,
    reservedStock: 0,
    totalStock: 45,
    unit: '1 Litre'
  },
  {
    id: 'p-7',
    name: 'Farm Fresh Brown Eggs (Free Range)',
    description: 'Grade-A free-range brown eggs laid by healthy, grain-fed hens. Packed with protein and healthy fats. Guaranteed crack-free delivery.',
    price: 140,
    image: 'https://images.unsplash.com/photo-1516448620398-c5f44bf9f441?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    category: 'dairy',
    storeId: 'store-2',
    storeName: 'Daily Grocery Hub',
    distance: 2.1,
    rating: 4.7,
    stock: 15,
    reservedStock: 0,
    totalStock: 30,
    unit: '12 pcs'
  },

  // Snacks & Munchies
  {
    id: 'p-8',
    name: 'Lay\'s Classic Salted Chips',
    description: 'Crispy golden potato chips salted to perfection. The ultimate snack for parties, movies, or evening munchies. Gluten-free.',
    price: 50,
    originalPrice: 60,
    image: 'https://images.unsplash.com/photo-1566478431375-738563a1b3b2?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    category: 'snacks',
    storeId: 'store-2',
    storeName: 'Daily Grocery Hub',
    distance: 2.1,
    rating: 4.5,
    stock: 32,
    reservedStock: 0,
    totalStock: 60,
    unit: '130g'
  },
  {
    id: 'p-9',
    name: 'Gourmet Cheddar Cheese Popcorn',
    description: 'Light, fluffy popcorn tossed with premium, real Wisconsin cheddar cheese. Decadent savory crunch in every handful.',
    price: 150,
    image: 'https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    category: 'snacks',
    storeId: 'store-1',
    storeName: 'Fresh Mart Supermarket',
    distance: 1.2,
    rating: 4.6,
    stock: 9,
    reservedStock: 0,
    totalStock: 20,
    unit: '150g'
  },

  // Instant Food
  {
    id: 'p-10',
    name: 'Nongshim Shin Ramyun Noodles',
    description: 'Fiery and bold instant ramyun noodles with deep gourmet beef broth, dried vegetables, and rich red pepper flakes. Ready in 4 minutes.',
    price: 110,
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    category: 'instant',
    storeId: 'store-2',
    storeName: 'Daily Grocery Hub',
    distance: 2.1,
    rating: 4.8,
    stock: 45,
    reservedStock: 0,
    totalStock: 100,
    unit: '120g'
  },

  // Bakery & Sweets
  {
    id: 'p-11',
    name: 'Freshly Baked Butter Croissants',
    description: 'Flaky, buttery, golden French-style croissants baked from scratch every morning. Melt-in-mouth layers of airy pastry.',
    price: 120,
    originalPrice: 160,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    category: 'bakery',
    storeId: 'store-4',
    storeName: 'Sweet Bliss Artisan Bakery',
    distance: 3.5,
    rating: 4.9,
    stock: 6,
    reservedStock: 0,
    totalStock: 15,
    unit: '2 pcs'
  },

  // HIGH-URGENCY FLASH SALE ITEMS (Stock is extremely limited and fluctuates)
  {
    id: 'fs-1',
    name: 'Premium Truffle Sourdough Loaf',
    description: 'Exquisite, hand-crafted artisan sourdough loaf infused with real Italian black truffle shavings. Super crispy crust with a soft, cloud-like center. Flash Sale pricing strictly limited!',
    price: 199,
    originalPrice: 499,
    image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    category: 'bakery',
    storeId: 'store-4',
    storeName: 'Sweet Bliss Artisan Bakery',
    distance: 3.5,
    rating: 4.9,
    stock: 3, // Very low!
    reservedStock: 1,
    totalStock: 15,
    isFlashSale: true,
    flashSaleDiscount: 60,
    flashSaleTimer: 450, // seconds
    unit: '450g',
    views: 42,
    reservationProgress: 80
  },
  {
    id: 'fs-2',
    name: 'Miyazaki Premium Mango (Imported)',
    description: 'Legendary Japanese Miyazaki mango, world-renowned for its melt-in-mouth creamy sweetness, flawless deep red color, and high sugar content (15%+). Shipped in luxury gift cases. 80% discount flash exclusive!',
    price: 999,
    originalPrice: 4999,
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    category: 'vegetables',
    storeId: 'store-3',
    storeName: 'Green Field Organic Store',
    distance: 0.8,
    rating: 5.0,
    stock: 2, // Very low!
    reservedStock: 0,
    totalStock: 10,
    isFlashSale: true,
    flashSaleDiscount: 80,
    flashSaleTimer: 180, // seconds
    unit: '1 pc (350g)',
    views: 118,
    reservationProgress: 90
  },
  {
    id: 'fs-3',
    name: 'Organic Madagascan Vanilla Ice Cream',
    description: 'Crafted with pasture-fed rich cream, organic egg yolks, and pure double-fold Madagascar bourbon vanilla bean extract. High-density churning for an unforgettable mouthfeel.',
    price: 249,
    originalPrice: 599,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    category: 'bakery',
    storeId: 'store-1',
    storeName: 'Fresh Mart Supermarket',
    distance: 1.2,
    rating: 4.9,
    stock: 1, // On the verge of finishing!
    reservedStock: 1,
    totalStock: 8,
    isFlashSale: true,
    flashSaleDiscount: 58,
    flashSaleTimer: 85, // seconds
    unit: '450ml tub',
    views: 84,
    reservationProgress: 95
  }
];
