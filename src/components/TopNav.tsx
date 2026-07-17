/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { MapPin, Search, Bell, Heart, User, ShoppingCart, Sparkles, ChevronDown, Check, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function TopNav() {
  const {
    page,
    setPage,
    searchQuery,
    setSearchQuery,
    cart,
    wishlist,
    notifications,
    markNotificationsRead,
    deliveryAddress,
    setDeliveryAddress,
    setActiveProductId
  } = useMarketplace();

  const [showLocationModal, setShowLocationModal] = useState(false);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [newAddressInput, setNewAddressInput] = useState(deliveryAddress);

  const unreadNotifsCount = notifications.filter(n => !n.isRead).length;
  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  const presetAddresses = [
    'Home - 42 Flavor Street, NY',
    'Office - Tech Park Center, Floor 4, NY',
    'Gym - FitLife Arena, Brooklyn, NY',
    'Central Park West, NY'
  ];

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    if (page !== 'search') {
      setPage('search');
    }
  };

  const selectAddress = (addr: string) => {
    setDeliveryAddress(addr);
    setNewAddressInput(addr);
    setShowLocationModal(false);
  };

  const submitCustomAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (newAddressInput.trim()) {
      setDeliveryAddress(newAddressInput);
      setShowLocationModal(false);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white border-b border-gray-100 shadow-sm backdrop-blur-md bg-opacity-95">
        <div className="px-4 mx-auto max-w-7xl">
          <div className="flex items-center justify-between h-16 gap-4">
            
            {/* LOGO */}
            <div 
              onClick={() => { setSearchQuery(''); setPage('home'); }} 
              className="flex items-center gap-2 cursor-pointer select-none shrink-0"
              id="top-logo"
            >
              <div className="flex items-center justify-center w-10 h-10 font-bold text-white bg-gradient-to-br from-yellow-400 to-amber-500 rounded-xl shadow-md shadow-amber-500/20">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <div className="hidden sm:block">
                <div className="text-xl font-black tracking-tight text-gray-900">
                  FLASH<span className="text-emerald-500">CART</span>
                </div>
                <div className="text-[9px] font-medium tracking-widest text-amber-500 uppercase">
                  Hyperlocal Market
                </div>
              </div>
            </div>

            {/* LOCATION SELECTOR */}
            <div 
              onClick={() => setShowLocationModal(true)}
              className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 hover:bg-gray-100 border border-gray-100 rounded-full cursor-pointer max-w-[150px] sm:max-w-[240px] md:max-w-[280px] shrink-0 transition"
              id="location-selector"
            >
              <div className="flex items-center justify-center w-6 h-6 bg-amber-100 rounded-full shrink-0">
                <MapPin className="w-3.5 h-3.5 text-amber-600" />
              </div>
              <div className="overflow-hidden text-left">
                <div className="text-[10px] font-semibold text-gray-400 uppercase leading-none">Delivering To</div>
                <div className="text-xs font-bold text-gray-800 truncate leading-tight flex items-center gap-1">
                  {deliveryAddress.split(' - ')[0]}
                  <ChevronDown className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                </div>
              </div>
            </div>

            {/* SEARCH BAR (STICKY/CENTER) */}
            <div className="relative flex-1 max-w-md hidden md:block" id="search-input-container">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                <Search className="w-4 h-4 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search premium products, fresh vegetables, snacks..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full h-11 pl-10 pr-4 text-sm font-medium bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:bg-white placeholder-gray-400 transition-all duration-200"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-xs text-gray-400 hover:text-gray-600 font-bold"
                >
                  Clear
                </button>
              )}
            </div>

            {/* QUICK ACTIONS */}
            <div className="flex items-center gap-2 sm:gap-4 shrink-0" id="nav-actions">
              
              {/* WISHLIST */}
              <button 
                onClick={() => setPage('wishlist')}
                className={`relative p-2 rounded-xl transition ${page === 'wishlist' ? 'bg-red-50 text-red-500' : 'text-gray-600 hover:bg-gray-100'}`}
                title="Wishlist"
                id="wishlist-btn"
              >
                <Heart className="w-5.5 h-5.5" />
                {wishlist.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-4 h-4 text-[9px] font-bold text-white bg-red-500 rounded-full flex items-center justify-center animate-bounce">
                    {wishlist.length}
                  </span>
                )}
              </button>

              {/* NOTIFICATIONS */}
              <div className="relative">
                <button 
                  onClick={() => {
                    setShowNotifDropdown(!showNotifDropdown);
                    markNotificationsRead();
                  }}
                  className={`p-2 rounded-xl transition ${showNotifDropdown ? 'bg-gray-100 text-emerald-500' : 'text-gray-600 hover:bg-gray-100'}`}
                  title="Notifications"
                  id="notif-btn"
                >
                  <Bell className="w-5.5 h-5.5" />
                  {unreadNotifsCount > 0 && (
                    <span className="absolute top-1 right-1 w-5 h-5 text-[10px] font-bold text-white bg-amber-500 rounded-full border-2 border-white flex items-center justify-center animate-pulse">
                      {unreadNotifsCount}
                    </span>
                  )}
                </button>

                {/* NOTIFICATIONS DROPDOWN */}
                <AnimatePresence>
                  {showNotifDropdown && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setShowNotifDropdown(false)} />
                      <motion.div 
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute right-0 mt-2 w-80 bg-white border border-gray-100 rounded-2xl shadow-xl z-50 overflow-hidden"
                      >
                        <div className="p-4 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                          <h4 className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
                            <Bell className="w-4 h-4 text-emerald-500" /> Notifications
                          </h4>
                          <span className="text-[10px] font-semibold text-gray-400">Live Updates</span>
                        </div>
                        <div className="max-h-72 overflow-y-auto divide-y divide-gray-50">
                          {notifications.length === 0 ? (
                            <div className="p-6 text-center text-xs text-gray-400">
                              No updates at this moment
                            </div>
                          ) : (
                            notifications.map(notif => (
                              <div 
                                key={notif.id} 
                                className={`p-4 hover:bg-gray-50 transition cursor-pointer ${!notif.isRead ? 'bg-emerald-50/10' : ''}`}
                                onClick={() => {
                                  if (notif.productId) {
                                    setActiveProductId(notif.productId);
                                    setPage('product-details');
                                  }
                                  setShowNotifDropdown(false);
                                }}
                              >
                                <div className="flex items-start gap-2.5">
                                  <div className="mt-0.5">
                                    {notif.type === 'success' && <span className="text-emerald-500">✅</span>}
                                    {notif.type === 'error' && <span className="text-red-500">❌</span>}
                                    {notif.type === 'warning' && <span className="text-amber-500">⚠️</span>}
                                    {notif.type === 'flash_sale' && <span className="text-yellow-500">⚡</span>}
                                    {notif.type === 'info' && <span className="text-blue-500">ℹ️</span>}
                                  </div>
                                  <div className="flex-1">
                                    <div className="text-xs font-bold text-gray-800 leading-snug">{notif.title}</div>
                                    <div className="text-[11px] text-gray-500 mt-0.5 leading-relaxed">{notif.message}</div>
                                    <span className="text-[9px] text-gray-400 mt-1 block font-medium">{notif.time}</span>
                                  </div>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                        <div className="p-3 border-t border-gray-50 text-center bg-gray-50/35">
                          <button 
                            onClick={() => { setPage('profile'); setShowNotifDropdown(false); }}
                            className="text-xs font-bold text-emerald-600 hover:text-emerald-700 transition"
                          >
                            View All Notification Settings
                          </button>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              {/* VENDOR DASHBOARD BUTTON */}
              <button
                onClick={() => setPage('vendor-dashboard')}
                className={`hidden lg:flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold border rounded-xl transition ${page === 'vendor-dashboard' ? 'bg-emerald-600 text-white border-emerald-600 shadow-md' : 'border-emerald-200 text-emerald-600 hover:bg-emerald-50'}`}
                id="vendor-toggle-btn"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Vendor Panel
              </button>

              {/* PROFILE TRIGGER */}
              <button 
                onClick={() => setPage('profile')}
                className={`p-2 rounded-xl transition ${page === 'profile' ? 'bg-emerald-50 text-emerald-500' : 'text-gray-600 hover:bg-gray-100'}`}
                title="Profile Account"
                id="profile-btn"
              >
                <User className="w-5.5 h-5.5" />
              </button>

              {/* CART QUICK STATS */}
              <button 
                onClick={() => setPage('cart')}
                className="flex items-center gap-2 px-4 h-11 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl shadow-md shadow-emerald-600/20 transition active:scale-95"
                id="floating-cart-nav"
              >
                <div className="relative">
                  <ShoppingCart className="w-4.5 h-4.5" />
                  {cartItemsCount > 0 && (
                    <span className="absolute -top-2.5 -right-2.5 w-5 h-5 text-[10px] font-bold text-emerald-600 bg-white rounded-full flex items-center justify-center shadow-md animate-bounce">
                      {cartItemsCount}
                    </span>
                  )}
                </div>
                <div className="text-left hidden sm:block">
                  <div className="text-[9px] opacity-80 uppercase leading-none font-semibold">My Cart</div>
                  <div className="text-xs font-bold leading-tight">
                    {cartItemsCount > 0 ? `$${cartTotal.toFixed(2)}` : 'Empty'}
                  </div>
                </div>
              </button>

            </div>

          </div>
        </div>
      </header>

      {/* LOCATION SELECTOR MODAL */}
      <AnimatePresence>
        {showLocationModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowLocationModal(false)}
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden z-10"
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-black text-gray-900">Select Delivery Location</h3>
                  <button 
                    onClick={() => setShowLocationModal(false)}
                    className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg"
                  >
                    ✕
                  </button>
                </div>
                
                <p className="text-xs text-gray-500 mb-4 leading-relaxed flex items-center gap-1.5 bg-emerald-50 p-2.5 rounded-xl border border-emerald-100">
                  <Info className="w-4.5 h-4.5 text-emerald-600 shrink-0" />
                  We optimize your fulfillment layout by connecting stores closest to your location automatically.
                </p>

                {/* PRESETS */}
                <div className="space-y-2 mb-6">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Saved Addresses</label>
                  {presetAddresses.map(addr => {
                    const isSelected = deliveryAddress === addr;
                    return (
                      <div 
                        key={addr}
                        onClick={() => selectAddress(addr)}
                        className={`flex items-center justify-between p-3 rounded-2xl cursor-pointer border transition ${isSelected ? 'border-emerald-500 bg-emerald-50/50 text-emerald-800' : 'border-gray-100 hover:bg-gray-50 text-gray-700'}`}
                      >
                        <div className="flex items-center gap-2.5">
                          <MapPin className={`w-4 h-4 ${isSelected ? 'text-emerald-600' : 'text-gray-400'}`} />
                          <span className="text-xs font-bold">{addr}</span>
                        </div>
                        {isSelected && <Check className="w-4 h-4 text-emerald-600" />}
                      </div>
                    );
                  })}
                </div>

                {/* CUSTOM INPUT */}
                <form onSubmit={submitCustomAddress} className="space-y-3">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Enter Custom Location</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      value={newAddressInput}
                      onChange={e => setNewAddressInput(e.target.value)}
                      placeholder="e.g. Apartment, Street Name, Zip Code"
                      className="w-full h-11 pl-4 pr-12 text-xs font-bold text-gray-800 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition"
                    />
                    <button 
                      type="submit"
                      className="absolute right-1.5 top-1.5 h-8 px-3 text-xs font-bold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 transition"
                    >
                      Update
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
