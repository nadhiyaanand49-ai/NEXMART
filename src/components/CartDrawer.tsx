/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { formatPrice } from '../types';
import { ShoppingBag, Trash2, ArrowRight, Minus, Plus, ShoppingCart, Percent, ShieldCheck, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

export default function CartDrawer() {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    setPage,
    deliveryAddress,
    clearCart
  } = useMarketplace();

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const itemSubtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  
  // Calculate savings
  const totalSavings = cart.reduce((acc, item) => {
    const orig = item.product.originalPrice || item.product.price;
    return acc + ((orig - item.product.price) * item.quantity);
  }, 0);

  const taxes = Math.round((itemSubtotal * 0.05) * 100) / 100;
  
  // Dynamic delivery fee based on distinct stores
  const distinctStoreIds = Array.from(new Set(cart.map(item => item.storeId)));
  const deliveryFee = cart.length === 0 ? 0 : 40 + (distinctStoreIds.length - 1) * 20;
  const overallTotal = Math.round((itemSubtotal + taxes + deliveryFee) * 100) / 100;

  // Group items by store
  const storeGroupedItems: { [storeId: string]: { storeName: string; distance: number; items: typeof cart } } = {};
  
  cart.forEach(item => {
    if (!storeGroupedItems[item.storeId]) {
      storeGroupedItems[item.storeId] = {
        storeName: item.product.storeName,
        distance: item.product.distance,
        items: []
      };
    }
    storeGroupedItems[item.storeId].items.push(item);
  });

  const handleCheckoutClick = () => {
    setPage('checkout');
  };

  return (
    <div className="px-4 py-6 mx-auto max-w-3xl" id="cart-container">
      
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-10 h-10 bg-emerald-50 rounded-xl text-emerald-600">
            <ShoppingCart className="w-5.5 h-5.5" />
          </div>
          <div>
            <h2 className="text-xl font-black text-gray-900 tracking-tight">Shopping Basket</h2>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mt-0.5">
              {cartItemsCount} items • Fulfilling via {distinctStoreIds.length} stores
            </p>
          </div>
        </div>
        {cart.length > 0 && (
          <button 
            onClick={clearCart}
            className="text-xs font-bold text-red-500 hover:text-red-600 flex items-center gap-1 bg-red-50 px-2.5 py-1.5 rounded-lg border border-red-100 transition active:scale-95"
          >
            <Trash2 className="w-3.5 h-3.5" /> Clear Cart
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex flex-col items-center justify-center py-16 text-center bg-gray-50 rounded-3xl border border-gray-100 p-8"
          id="cart-empty-state"
        >
          <div className="flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-md mb-4 text-emerald-500">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h3 className="text-base font-black text-gray-900">Your Basket is Empty</h3>
          <p className="text-xs text-gray-400 mt-1.5 max-w-xs leading-relaxed">
            Browse our categories or critical flash sales to fill up your cart with fresh local produce.
          </p>
          <button 
            onClick={() => setPage('home')}
            className="mt-6 px-6 py-2.5 text-xs font-black text-white bg-emerald-600 rounded-xl hover:bg-emerald-700 transition"
          >
            Start Shopping
          </button>
        </motion.div>
      ) : (
        <div className="space-y-6">
          
          {/* GROUPED CART ITEMS (STORES SEGREGATION) */}
          <div className="space-y-4" id="grouped-stores-cart">
            {Object.keys(storeGroupedItems).map(storeId => {
              const group = storeGroupedItems[storeId];
              return (
                <div 
                  key={storeId} 
                  className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm"
                >
                  
                  {/* STORE SUB-HEADER */}
                  <div className="px-4 py-3 bg-gray-50/50 border-b border-gray-50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-gray-900">{group.storeName}</span>
                      <span className="text-gray-300 text-xs">•</span>
                      <span className="text-[10px] text-gray-400 font-semibold flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-emerald-500" />
                        {group.distance}km
                      </span>
                    </div>
                    <span className="text-[9px] font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-2 py-0.5 rounded-md">
                      Store Shelf Fulfilling
                    </span>
                  </div>

                  {/* ITEMS IN THIS STORE */}
                  <div className="divide-y divide-gray-50">
                    {group.items.map(item => {
                      const isLowStock = item.product.stock <= 2;
                      return (
                        <div 
                          key={item.product.id}
                          className="p-4 flex gap-3.5 sm:gap-5 items-start justify-between"
                        >
                          <div className="flex gap-3.5 items-start">
                            <img 
                              src={item.product.image} 
                              alt={item.product.name}
                              className="w-14 h-14 object-cover rounded-xl border border-gray-100 bg-gray-50"
                              referrerPolicy="no-referrer"
                            />
                            <div>
                              <h4 className="text-xs font-black text-gray-900 leading-tight">
                                {item.product.name}
                              </h4>
                              <span className="text-[10px] text-gray-400 block mt-0.5">{item.product.unit}</span>
                              
                              {/* Stock warning or Reservation Details */}
                              {item.product.isFlashSale ? (
                                <span className="inline-block mt-2 px-2 py-0.5 text-[8px] font-black tracking-wider text-red-500 bg-red-50 rounded uppercase animate-pulse">
                                  ⚡ Reserved Flash Deal (1x qty)
                                </span>
                              ) : isLowStock ? (
                                <span className="inline-block mt-1.5 text-[9px] font-bold text-red-500">
                                  ⚠️ Only {item.product.stock} units left!
                                </span>
                              ) : null}
                            </div>
                          </div>

                          {/* QUANTITY CONTROL & PRICE */}
                          <div className="flex flex-col items-end gap-2.5">
                            <span className="text-xs font-black text-gray-900">
                              {formatPrice(item.product.price * item.quantity)}
                            </span>
                            
                            {/* Quantity buttons */}
                            {item.product.isFlashSale ? (
                              <span className="text-[10px] text-gray-400 font-bold">Qty: 1</span>
                            ) : (
                              <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl h-7 px-1">
                                <button 
                                  onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                                  className="w-5 h-5 flex items-center justify-center text-gray-500 hover:text-red-500 rounded-md transition"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="w-6 text-center text-xs font-bold text-gray-800">
                                  {item.quantity}
                                </span>
                                <button 
                                  onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                                  disabled={item.product.stock <= item.quantity}
                                  className="w-5 h-5 flex items-center justify-center text-gray-500 hover:text-emerald-500 rounded-md transition disabled:opacity-40"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                            )}
                          </div>

                        </div>
                      );
                    })}
                  </div>

                </div>
              );
            })}
          </div>

          {/* DELIVERING DETAILS PIN */}
          <div className="bg-emerald-50/50 p-4 rounded-3xl border border-emerald-100/50 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white text-emerald-600 rounded-full flex items-center justify-center shadow-sm">
                <MapPin className="w-4.5 h-4.5" />
              </div>
              <div className="text-left">
                <div className="text-[10px] font-bold text-emerald-800 uppercase tracking-wide leading-none">Delivering To</div>
                <div className="text-xs font-bold text-gray-800 mt-1">{deliveryAddress}</div>
              </div>
            </div>
            <button 
              onClick={() => setPage('profile')}
              className="text-xs font-bold text-emerald-600 hover:text-emerald-700 bg-white px-3 py-1.5 rounded-xl border border-emerald-100 shadow-sm"
            >
              Change
            </button>
          </div>

          {/* SINGLE PAYMENT ORDER BILL SUMMARY */}
          <div className="bg-gray-50 rounded-3xl border border-gray-100 p-5 space-y-3.5">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wide pb-1 border-b border-gray-200/50">
              Payment Summary (Single Transaction)
            </h3>
            
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-gray-500 font-semibold">
                <span>Basket Subtotal</span>
                <span>{formatPrice(itemSubtotal)}</span>
              </div>
              
              {totalSavings > 0 && (
                <div className="flex justify-between text-xs text-emerald-600 font-bold">
                  <span className="flex items-center gap-1">
                    <Percent className="w-3.5 h-3.5" /> Direct Promo Discounts
                  </span>
                  <span>-{formatPrice(totalSavings)}</span>
                </div>
              )}
              
              <div className="flex justify-between text-xs text-gray-500 font-semibold">
                <span>Unified Delivery Fee ({distinctStoreIds.length} stores pooled)</span>
                <span>{formatPrice(deliveryFee)}</span>
              </div>
              
              <div className="flex justify-between text-xs text-gray-500 font-semibold">
                <span>Taxes & Handling (5%)</span>
                <span>{formatPrice(taxes)}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-200/50 flex justify-between items-center">
              <div>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Total Payable</span>
                <span className="text-xl font-black text-gray-900">{formatPrice(overallTotal)}</span>
              </div>
              
              {totalSavings > 0 && (
                <span className="px-2.5 py-1 text-[10px] font-extrabold text-emerald-600 bg-emerald-100 rounded-lg animate-pulse">
                  SAVED {formatPrice(totalSavings)} ON THIS ORDER!
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 p-2 bg-white rounded-xl border border-gray-100 text-[10px] text-gray-500 mt-2 font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>We charge once. Behind the scenes, we divide payment sub-slices directly to relevant local stores.</span>
            </div>
          </div>

          {/* SUBMIT BUTTON */}
          <button
            onClick={handleCheckoutClick}
            className="w-full h-12 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-2xl shadow-lg shadow-emerald-600/20 transition duration-200 active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <span>PROCEED TO SMART CHECKOUT</span>
            <ArrowRight className="w-4 h-4" />
          </button>

        </div>
      )}

    </div>
  );
}
