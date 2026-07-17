/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, Store, CartItem, Order, Notification, PageType } from '../types';
import { INITIAL_PRODUCTS, STORES } from '../data/mockData';

interface MarketplaceContextProps {
  page: PageType;
  setPage: (page: PageType) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeStoreId: string | null;
  setActiveStoreId: (id: string | null) => void;
  activeProductId: string | null;
  setActiveProductId: (id: string | null) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  products: Product[];
  stores: Store[];
  cart: CartItem[];
  wishlist: string[];
  notifications: Notification[];
  orders: Order[];
  activeOrderId: string | null;
  setActiveOrderId: (id: string | null) => void;
  
  // Flash sale / Reservation state
  reservationActive: boolean;
  reservationTimer: number;
  reservationProduct: Product | null;
  waitingQueueProduct: Product | null;
  waitingQueuePosition: number;
  waitingQueueActive: boolean;
  
  // Vendor State
  vendorActiveStoreId: string;
  setVendorActiveStoreId: (id: string) => void;

  // Actions
  addToCart: (product: Product, quantity: number) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  addNotification: (type: 'info' | 'success' | 'warning' | 'error' | 'flash_sale', title: string, message: string, productId?: string) => void;
  markNotificationsRead: () => void;
  placeOrder: (address: string) => Order;
  reorder: (orderId: string) => void;
  startFlashSaleReservation: (product: Product) => void;
  cancelFlashSaleReservation: () => void;
  completeFlashSalePurchase: () => void;
  joinWaitingQueue: (product: Product) => void;
  leaveWaitingQueue: () => void;
  updateVendorSubOrderStatus: (orderId: string, storeId: string, status: 'preparing' | 'ready' | 'picked_up') => void;
  triggerMockStockChange: (productId: string, newStock: number) => void;
  deliveryAddress: string;
  setDeliveryAddress: (address: string) => void;
}

const MarketplaceContext = createContext<MarketplaceContextProps | undefined>(undefined);

export function MarketplaceProvider({ children }: { children: ReactNode }) {
  const [page, setPage] = useState<PageType>('home');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeStoreId, setActiveStoreId] = useState<string | null>(null);
  const [activeProductId, setActiveProductId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [stores] = useState<Store[]>(STORES);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [deliveryAddress, setDeliveryAddress] = useState<string>('Home - 204, Shanti Nagar, Bandra West, Mumbai');
  
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 'n-init-1',
      type: 'flash_sale',
      title: 'Flash Sale Starting!',
      message: 'Miyazaki Premium Mangoes are on flash sale with 80% Off! Only a few left in stock.',
      time: 'Just now',
      isRead: false,
      productId: 'fs-2'
    },
    {
      id: 'n-init-2',
      type: 'info',
      title: 'Free Delivery Active',
      message: 'You have free delivery on your first order from any local store today!',
      time: '5 mins ago',
      isRead: true
    }
  ]);
  
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeOrderId, setActiveOrderId] = useState<string | null>(null);
  
  // Flash sale timers & Waiting Queue
  const [reservationActive, setReservationActive] = useState<boolean>(false);
  const [reservationTimer, setReservationTimer] = useState<number>(30);
  const [reservationProduct, setReservationProduct] = useState<Product | null>(null);
  
  const [waitingQueueProduct, setWaitingQueueProduct] = useState<Product | null>(null);
  const [waitingQueuePosition, setWaitingQueuePosition] = useState<number>(0);
  const [waitingQueueActive, setWaitingQueueActive] = useState<boolean>(false);
  
  // Vendor states
  const [vendorActiveStoreId, setVendorActiveStoreId] = useState<string>('store-3'); // Default to Green Organic Store

  // Dynamic Stock & Views simulation (WebSocket-like representation)
  useEffect(() => {
    const interval = setInterval(() => {
      // 1. Update Flash Sale item timers and views
      setProducts(prevProducts => 
        prevProducts.map(p => {
          let updated = { ...p };
          
          // Tick down flash sale timers
          if (updated.isFlashSale && updated.flashSaleTimer && updated.flashSaleTimer > 0) {
            updated.flashSaleTimer -= 1;
          }
          
          // Randomly fluctuate viewer count
          if (updated.isFlashSale && updated.views) {
            const delta = Math.floor(Math.random() * 9) - 4; // -4 to +4
            updated.views = Math.max(10, updated.views + delta);
          }
          
          return updated;
        })
      );
      
      // 2. Tick down checkout reservation timer if active
      setReservationActive(active => {
        if (active) {
          setReservationTimer(time => {
            if (time <= 1) {
              // Reservation EXPIRED!
              setReservationActive(false);
              setReservationProduct(p => {
                if (p) {
                  // Release stock back
                  setProducts(prev => prev.map(prod => {
                    if (prod.id === p.id) {
                      return {
                        ...prod,
                        stock: prod.stock + 1,
                        reservedStock: Math.max(0, prod.reservedStock - 1),
                        reservationProgress: Math.max(0, Math.floor(((prod.totalStock - (prod.stock + 1)) / prod.totalStock) * 100))
                      };
                    }
                    return prod;
                  }));
                  
                  // Notify user
                  addNotification(
                    'error',
                    'Reservation Expired',
                    `Your 30s reservation for ${p.name} expired. Stock has been released to other shoppers.`,
                    p.id
                  );
                }
                return null;
              });
              return 30;
            }
            return time - 1;
          });
        }
        return active;
      });
    }, 1000);
    
    return () => clearInterval(interval);
  }, [reservationActive, reservationProduct]);

  // Secondary interval for slower live background events (simulating other users purchasing, items restocking)
  useEffect(() => {
    const interval = setInterval(() => {
      // Randomly pick an item to change stock
      const randomIndex = Math.floor(Math.random() * products.length);
      const product = products[randomIndex];
      
      if (!product) return;
      
      // Don't modify if it's currently reserved or out of stock in a blocking way
      if (product.stock > 0 && Math.random() > 0.5) {
        // Decrement stock (simulated other user bought it)
        const newStock = product.stock - 1;
        
        setProducts(prev => prev.map(p => {
          if (p.id === product.id) {
            return {
              ...p,
              stock: newStock,
              reservationProgress: Math.floor(((p.totalStock - newStock) / p.totalStock) * 100)
            };
          }
          return p;
        }));
        
        // Notify if stock is getting critically low
        if (newStock <= 2 && newStock > 0) {
          addNotification(
            'warning',
            'Running Out Fast!',
            `Only ${newStock} units left of ${product.name} at ${product.storeName}!`,
            product.id
          );
        } else if (newStock === 0) {
          addNotification(
            'error',
            'Out of Stock',
            `${product.name} is now sold out at ${product.storeName}.`,
            product.id
          );
        }
      } else if (product.stock <= 5 && Math.random() > 0.6) {
        // Restock / back in stock event!
        const added = Math.floor(Math.random() * 5) + 3;
        const newStock = product.stock + added;
        
        setProducts(prev => prev.map(p => {
          if (p.id === product.id) {
            return {
              ...p,
              stock: newStock,
              isBackInStock: true,
              reservationProgress: Math.floor(((p.totalStock - newStock) / p.totalStock) * 100)
            };
          }
          return p;
        }));
        
        addNotification(
          'success',
          'Back In Stock! ⚡',
          `${product.name} has been restocked at ${product.storeName}. Grab yours now!`,
          product.id
        );
      }
    }, 12000); // every 12 seconds
    
    return () => clearInterval(interval);
  }, [products]);

  // Queue progression interval
  useEffect(() => {
    if (!waitingQueueActive || !waitingQueueProduct) return;
    
    const interval = setInterval(() => {
      setWaitingQueuePosition(pos => {
        if (pos <= 1) {
          // You are first! Trigger reservation automatically
          clearInterval(interval);
          setWaitingQueueActive(false);
          setWaitingQueueProduct(null);
          
          // Grant the user a success reservation
          // Temporarily add 1 stock to allow them to reserve
          setProducts(prev => prev.map(p => {
            if (p.id === waitingQueueProduct.id) {
              return { ...p, stock: Math.max(0, p.stock) }; // Mock stock available
            }
            return p;
          }));
          
          addNotification(
            'success',
            'Queue Cleared! 🎉',
            `You are next in line for ${waitingQueueProduct.name}! Your 30s reservation has started.`,
            waitingQueueProduct.id
          );
          
          startFlashSaleReservation(waitingQueueProduct);
          return 0;
        }
        return pos - 1;
      });
    }, 4000); // reduces every 4 seconds
    
    return () => clearInterval(interval);
  }, [waitingQueueActive, waitingQueueProduct]);

  // Helper helper to generate alerts
  const addNotification = (
    type: 'info' | 'success' | 'warning' | 'error' | 'flash_sale',
    title: string,
    message: string,
    productId?: string
  ) => {
    const newNotif = {
      id: `n-${Date.now()}-${Math.random()}`,
      type,
      title,
      message,
      time: 'Just now',
      isRead: false,
      productId
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  // Cart Actions
  const addToCart = (product: Product, quantity: number) => {
    // If it's a flash sale product with NO stock, force join queue
    if (product.isFlashSale && product.stock <= 0) {
      joinWaitingQueue(product);
      return;
    }
    
    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(item => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        const newQty = updated[existingIndex].quantity + quantity;
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: Math.min(product.stock, newQty)
        };
        return updated;
      } else {
        return [...prevCart, { product, quantity, storeId: product.storeId }];
      }
    });
    
    addNotification(
      'success',
      'Added to Cart',
      `Added ${quantity}x ${product.name} to your cart.`
    );
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    setCart(prevCart => {
      if (quantity <= 0) {
        return prevCart.filter(item => item.product.id !== productId);
      }
      return prevCart.map(item => {
        if (item.product.id === productId) {
          return { ...item, quantity: Math.min(item.product.stock, quantity) };
        }
        return item;
      });
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Wishlist Action
  const toggleWishlist = (productId: string) => {
    setWishlist(prev => {
      const isFav = prev.includes(productId);
      const prod = products.find(p => p.id === productId);
      if (isFav) {
        if (prod) {
          addNotification('info', 'Removed from Wishlist', `${prod.name} removed from your wishlist.`);
        }
        return prev.filter(id => id !== productId);
      } else {
        if (prod) {
          addNotification('success', 'Added to Wishlist ❤️', `${prod.name} added to your wishlist! We will notify you of stock & price drops.`);
        }
        return [...prev, productId];
      }
    });
  };

  // Flash Sale Reservation Actions
  const startFlashSaleReservation = (product: Product) => {
    // Check if stock exists
    if (product.stock <= 0) {
      joinWaitingQueue(product);
      return;
    }

    // Deduct 1 stock from live products
    setProducts(prev => prev.map(p => {
      if (p.id === product.id) {
        const newStock = Math.max(0, p.stock - 1);
        return {
          ...p,
          stock: newStock,
          reservedStock: p.reservedStock + 1,
          reservationProgress: Math.floor(((p.totalStock - newStock) / p.totalStock) * 100)
        };
      }
      return p;
    }));

    setReservationProduct(product);
    setReservationTimer(30);
    setReservationActive(true);
    setPage('checkout'); // Immediately route to checkout for payment
  };

  const cancelFlashSaleReservation = () => {
    if (!reservationProduct) return;

    // Return stock back
    setProducts(prev => prev.map(p => {
      if (p.id === reservationProduct.id) {
        return {
          ...p,
          stock: p.stock + 1,
          reservedStock: Math.max(0, p.reservedStock - 1),
          reservationProgress: Math.max(0, Math.floor(((p.totalStock - (p.stock + 1)) / p.totalStock) * 100))
        };
      }
      return p;
    }));

    addNotification(
      'info',
      'Reservation Cancelled',
      `Your reservation for ${reservationProduct.name} was cancelled and returned to stock.`
    );

    setReservationActive(false);
    setReservationProduct(null);
    setPage('home');
  };

  const completeFlashSalePurchase = () => {
    if (!reservationProduct) return;

    // Successful purchase!
    // Construct single item checkout
    const checkoutItem: CartItem = {
      product: reservationProduct,
      quantity: 1,
      storeId: reservationProduct.storeId
    };

    // Construct order
    const savings = Math.round((reservationProduct.originalPrice ? (reservationProduct.originalPrice - reservationProduct.price) : 0) * 100) / 100;
    const taxes = Math.round((reservationProduct.price * 0.05) * 100) / 100;
    const deliveryFee = 1.50;
    const total = Math.round((reservationProduct.price + taxes + deliveryFee) * 100) / 100;

    const newOrder: Order = {
      id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString(),
      items: [checkoutItem],
      total,
      savings,
      taxes,
      deliveryFee,
      status: 'placed',
      timeline: { placed: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
      address: deliveryAddress,
      estimatedArrival: '12 mins',
      deliveryPartner: {
        name: 'Rohan Sharma',
        phone: '+1 (555) 019-2831',
        rating: 4.8,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60'
      },
      storeProgress: {
        [reservationProduct.storeId]: {
          storeName: reservationProduct.storeName,
          status: 'preparing',
          items: [{ name: reservationProduct.name, qty: 1 }]
        }
      }
    };

    // Remove from flash sale reservedStock
    setProducts(prev => prev.map(p => {
      if (p.id === reservationProduct.id) {
        return {
          ...p,
          reservedStock: Math.max(0, p.reservedStock - 1)
        };
      }
      return p;
    }));

    setOrders(prev => [newOrder, ...prev]);
    setActiveOrderId(newOrder.id);
    setReservationActive(false);
    setReservationProduct(null);
    
    // Clear cart if this product was also in it
    setCart(prev => prev.filter(item => item.product.id !== reservationProduct.id));

    // Success notify
    addNotification(
      'success',
      'Flash Sale Secured! 🏆',
      `Incredible! You secured and purchased ${reservationProduct.name} at a massive discount!`
    );

    setPage('tracking');

    // Simulate delivery timeline steps for vendor sub-orders
    simulateOrderTimeline(newOrder.id);
  };

  // Waiting Queue Actions
  const joinWaitingQueue = (product: Product) => {
    setWaitingQueueProduct(product);
    // Random position between 3 and 7
    const randomPos = Math.floor(Math.random() * 5) + 3;
    setWaitingQueuePosition(randomPos);
    setWaitingQueueActive(true);
    
    addNotification(
      'info',
      'Joined Waiting Queue',
      `You are in position #${randomPos} for the popular ${product.name}. We will notify you live when it becomes available!`
    );
  };

  const leaveWaitingQueue = () => {
    if (!waitingQueueProduct) return;
    
    addNotification(
      'info',
      'Left Queue',
      `You left the waiting queue for ${waitingQueueProduct.name}.`
    );
    
    setWaitingQueueActive(false);
    setWaitingQueueProduct(null);
    setWaitingQueuePosition(0);
  };

  // Standard Order Placement with Smart Multi-Shop Fulfillment
  const placeOrder = (address: string) => {
    if (cart.length === 0) {
      throw new Error("Cart is empty");
    }

    // Calculate totals
    const itemSubtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
    const savings = cart.reduce((acc, item) => {
      const orig = item.product.originalPrice || item.product.price;
      return acc + ((orig - item.product.price) * item.quantity);
    }, 0);
    
    const taxes = Math.round((itemSubtotal * 0.05) * 100) / 100;
    // Set a unified dynamic delivery fee based on distinct stores
    const distinctStores = Array.from(new Set(cart.map(item => item.storeId)));
    const deliveryFee = 40 + (distinctStores.length - 1) * 20;
    const total = Math.round((itemSubtotal + taxes + deliveryFee) * 100) / 100;

    // Create store assignments
    const storeProgress: Order['storeProgress'] = {};
    cart.forEach(item => {
      if (!storeProgress[item.storeId]) {
        storeProgress[item.storeId] = {
          storeName: item.product.storeName,
          status: 'preparing',
          items: []
        };
      }
      storeProgress[item.storeId].items.push({
        name: item.product.name,
        qty: item.quantity
      });
    });

    const newOrder: Order = {
      id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString(),
      items: [...cart],
      total,
      savings: Math.round(savings * 100) / 100,
      taxes,
      deliveryFee,
      status: 'placed',
      timeline: { placed: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
      address,
      estimatedArrival: '18 mins',
      deliveryPartner: {
        name: 'Arjun Mehta',
        phone: '+91 98765 43210',
        rating: 4.9,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=60'
      },
      storeProgress
    };

    // Deduct stock for all ordered items
    setProducts(prevProducts => {
      return prevProducts.map(p => {
        const cartItem = cart.find(item => item.product.id === p.id);
        if (cartItem) {
          const newStock = Math.max(0, p.stock - cartItem.quantity);
          return {
            ...p,
            stock: newStock,
            reservationProgress: Math.floor(((p.totalStock - newStock) / p.totalStock) * 100)
          };
        }
        return p;
      });
    });

    setOrders(prev => [newOrder, ...prev]);
    setActiveOrderId(newOrder.id);
    setCart([]); // Clear shopping cart
    setPage('tracking');

    addNotification(
      'success',
      'Order Confirmed! 🎉',
      `Your smart multi-store order has been placed. Fulfilling across ${distinctStores.length} stores!`
    );

    // Simulate delivery tracking updates over time
    simulateOrderTimeline(newOrder.id);

    return newOrder;
  };

  const reorder = (orderId: string) => {
    const historical = orders.find(o => o.id === orderId);
    if (!historical) return;

    // Load items back to cart
    setCart([]);
    historical.items.forEach(item => {
      // Find latest product instance
      const latest = products.find(p => p.id === item.product.id) || item.product;
      addToCart(latest, item.quantity);
    });

    setPage('cart');
    addNotification('info', 'Cart Reloaded', 'Items from your previous order have been added to your cart.');
  };

  // Simulate progress of orders on a timeline automatically
  const simulateOrderTimeline = (orderId: string) => {
    // 1. Accepted (after 4s)
    setTimeout(() => {
      setOrders(prevOrders => prevOrders.map(o => {
        if (o.id === orderId) {
          const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          return {
            ...o,
            status: 'accepted',
            timeline: { ...o.timeline, accepted: time }
          };
        }
        return o;
      }));
      addNotification('info', 'Order Accepted', `Your order ${orderId} has been accepted by our stores.`);
    }, 4000);

    // 2. Preparing (after 10s)
    setTimeout(() => {
      setOrders(prevOrders => prevOrders.map(o => {
        if (o.id === orderId) {
          const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          // Also set sub-store orders to preparing
          const updatedProgress = { ...o.storeProgress };
          Object.keys(updatedProgress).forEach(sid => {
            updatedProgress[sid].status = 'preparing';
          });
          return {
            ...o,
            status: 'preparing',
            timeline: { ...o.timeline, preparing: time },
            storeProgress: updatedProgress
          };
        }
        return o;
      }));
    }, 10000);

    // 3. Ready for pickup / individual store completions (after 18s and 25s)
    setTimeout(() => {
      setOrders(prevOrders => prevOrders.map(o => {
        if (o.id === orderId) {
          const updatedProgress = { ...o.storeProgress };
          const storeIds = Object.keys(updatedProgress);
          if (storeIds.length > 0) {
            updatedProgress[storeIds[0]].status = 'ready'; // First store ready
          }
          return {
            ...o,
            storeProgress: updatedProgress
          };
        }
        return o;
      }));
      addNotification('info', 'Fulfillment Update', `Store 1 has packed and readied your items.`);
    }, 18000);

    setTimeout(() => {
      setOrders(prevOrders => prevOrders.map(o => {
        if (o.id === orderId) {
          const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          const updatedProgress = { ...o.storeProgress };
          Object.keys(updatedProgress).forEach(sid => {
            updatedProgress[sid].status = 'ready'; // All stores ready
          });
          return {
            ...o,
            status: 'ready_for_pickup',
            timeline: { ...o.timeline, ready_for_pickup: time },
            storeProgress: updatedProgress
          };
        }
        return o;
      }));
    }, 25000);

    // 4. Out for delivery (after 35s)
    setTimeout(() => {
      setOrders(prevOrders => prevOrders.map(o => {
        if (o.id === orderId) {
          const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          return {
            ...o,
            status: 'out_for_delivery',
            timeline: { ...o.timeline, out_for_delivery: time }
          };
        }
        return o;
      }));
      addNotification('warning', 'Out for Delivery! 🛵', `Our delivery partner is on the way to your address!`);
    }, 35000);

    // 5. Delivered (after 50s)
    setTimeout(() => {
      setOrders(prevOrders => prevOrders.map(o => {
        if (o.id === orderId) {
          const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          return {
            ...o,
            status: 'delivered',
            timeline: { ...o.timeline, delivered: time }
          };
        }
        return o;
      }));
      addNotification('success', 'Order Delivered! 🏡', `Your order ${orderId} has been successfully delivered. Enjoy!`);
    }, 50000);
  };

  // Vendor Action: Manually updating sub-order status in the Vendor Dashboard
  const updateVendorSubOrderStatus = (
    orderId: string,
    storeId: string,
    status: 'preparing' | 'ready' | 'picked_up'
  ) => {
    setOrders(prevOrders => prevOrders.map(o => {
      if (o.id === orderId) {
        const updatedProgress = { ...o.storeProgress };
        if (updatedProgress[storeId]) {
          updatedProgress[storeId].status = status;
        }

        // Auto transition overall status if all sub-orders are ready
        let overallStatus = o.status;
        const allReady = Object.values(updatedProgress).every((sp: any) => sp.status === 'ready');
        if (allReady && o.status === 'preparing') {
          overallStatus = 'ready_for_pickup';
        }

        return {
          ...o,
          status: overallStatus,
          storeProgress: updatedProgress
        };
      }
      return o;
    }));

    addNotification(
      'info',
      'Sub-Order Status Updated',
      `Store sub-order state updated to ${status.replace('_', ' ')}.`
    );
  };

  // Trigger manually-induced stock events
  const triggerMockStockChange = (productId: string, newStock: number) => {
    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        return {
          ...p,
          stock: newStock,
          reservationProgress: Math.floor(((p.totalStock - newStock) / p.totalStock) * 100)
        };
      }
      return p;
    }));
    
    const prod = products.find(p => p.id === productId);
    if (prod) {
      if (newStock === 0) {
        addNotification('error', 'Item Sold Out', `${prod.name} has just gone out of stock!`);
      } else {
        addNotification('success', 'Stock Update', `${prod.name} stock modified to ${newStock}.`);
      }
    }
  };

  return (
    <MarketplaceContext.Provider value={{
      page,
      setPage,
      searchQuery,
      setSearchQuery,
      activeStoreId,
      setActiveStoreId,
      activeProductId,
      setActiveProductId,
      selectedCategory,
      setSelectedCategory,
      products,
      stores,
      cart,
      wishlist,
      notifications,
      orders,
      activeOrderId,
      setActiveOrderId,
      reservationActive,
      reservationTimer,
      reservationProduct,
      waitingQueueProduct,
      waitingQueuePosition,
      waitingQueueActive,
      vendorActiveStoreId,
      setVendorActiveStoreId,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      addNotification,
      markNotificationsRead,
      placeOrder,
      reorder,
      startFlashSaleReservation,
      cancelFlashSaleReservation,
      completeFlashSalePurchase,
      joinWaitingQueue,
      leaveWaitingQueue,
      updateVendorSubOrderStatus,
      triggerMockStockChange,
      deliveryAddress,
      setDeliveryAddress
    }}>
      {children}
    </MarketplaceContext.Provider>
  );
}

export function useMarketplace() {
  const context = useContext(MarketplaceContext);
  if (!context) {
    throw new Error('useMarketplace must be used within a MarketplaceProvider');
  }
  return context;
}
