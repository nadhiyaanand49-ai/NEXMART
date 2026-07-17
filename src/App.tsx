/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MarketplaceProvider, useMarketplace } from './context/MarketplaceContext';
import { 
  Sparkles, Star, MapPin, Clock, Search, Heart, ShoppingBag, 
  ArrowRight, ArrowLeft, Check, Filter, SlidersHorizontal, ChevronRight, 
  IndianRupee, ShieldCheck, HelpCircle, User, FileText, Settings, Navigation, Bike, Plus, AlertCircle, Percent, RefreshCw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { formatPrice } from './types';

// Modular components
import TopNav from './components/TopNav';
import BottomNav from './components/BottomNav';
import ProductCard from './components/ProductCard';
import FlashSaleSection from './components/FlashSaleSection';
import CartDrawer from './components/CartDrawer';
import StorePageView from './components/StorePageView';
import OrderTrackingView from './components/OrderTrackingView';
import FulfillmentVisualizer from './components/FulfillmentVisualizer';
import WaitingQueueModal from './components/WaitingQueueModal';
import ReservationModal from './components/ReservationModal';
import VendorDashboardView from './components/VendorDashboardView';

// User Experience enhancements
import OnboardingTour from './components/OnboardingTour';
import CommandPalette from './components/CommandPalette';
import AIAssistant from './components/AIAssistant';

function AppContent() {
  const { 
    page, 
    setPage, 
    products, 
    stores, 
    wishlist, 
    cart, 
    orders, 
    reorder, 
    placeOrder, 
    setActiveStoreId, 
    activeProductId, 
    setActiveProductId, 
    selectedCategory, 
    setSelectedCategory,
    deliveryAddress,
    setDeliveryAddress,
    addToCart,
    updateCartQuantity,
    startFlashSaleReservation,
    setSearchQuery,
    searchQuery
  } = useMarketplace();

  // Search view filters state
  const [priceFilter, setPriceFilter] = useState<string>('all');
  const [distanceFilter, setDistanceFilter] = useState<string>('all');
  const [ratingFilter, setRatingFilter] = useState<boolean>(false);
  const [stockOnlyFilter, setStockOnlyFilter] = useState<boolean>(false);
  const [sortOption, setSortOption] = useState<string>('popular');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Detail view zoom effect
  const [isZoomed, setIsZoomed] = useState(false);

  // Checkout Stepper State
  const [checkoutStep, setCheckoutStep] = useState<number>(1); // 1. Address, 2. Optimized Assignments, 3. Payment
  const [cardHolder, setCardHolder] = useState('John Doe');
  const [cardNumber, setCardNumber] = useState('4111 2222 3333 4444');
  const [isPaying, setIsPaying] = useState(false);

  // -------------------------------------------------------------
  // RENDER SUB-VIEWS
  // -------------------------------------------------------------

  // View: HOME
  const renderHome = () => {
    // Filter product feed by category
    const filteredProducts = products.filter(p => {
      if (p.isFlashSale) return false; // don't show flash sale items in main feed
      if (selectedCategory === 'all') return true;
      return p.category === selectedCategory;
    });

    return (
      <div className="space-y-8 pb-16">
        
        {/* HERO CAROUSEL BANNER */}
        <div className="relative rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-teal-800 text-white overflow-hidden p-6 sm:p-8 shadow-md" id="home-hero-banner">
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl -mr-10 -mt-10" />
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-emerald-500/10 rounded-full blur-2xl" />
          
          <div className="max-w-md text-left space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-black uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-yellow-300 fill-current animate-pulse" /> 10-Min Super Fast Delivery
            </span>
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
              One Unified Basket.<br />Multiple Shelves.
            </h1>
            <p className="text-xs sm:text-sm text-emerald-100 font-semibold leading-relaxed">
              Order groceries, dairy, and bakery treats together. Our smart system coordinates a single optimized route to fulfill your cart at lowest cost!
            </p>
            <div className="pt-2">
              <button 
                onClick={() => { setSearchQuery('fresh'); setPage('search'); }}
                className="px-6 py-3 bg-yellow-400 hover:bg-yellow-500 text-gray-950 font-black text-xs rounded-xl shadow-lg transition active:scale-95 flex items-center gap-2"
              >
                <span>Shop Fresh Produce Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* POPULAR CATEGORIES BENTO GRID */}
        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <h2 className="text-sm font-black text-gray-400 uppercase tracking-widest text-left">Popular Categories</h2>
            <button onClick={() => setPage('search')} className="text-xs font-bold text-emerald-600">View All Categories</button>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {[
              { id: 'all', name: 'All Shelves', icon: '✨', color: 'bg-indigo-50 border-indigo-100 text-indigo-700' },
              { id: 'vegetables', name: 'Veg & Fruits', icon: '🥬', color: 'bg-emerald-50 border-emerald-100 text-emerald-700' },
              { id: 'dairy', name: 'Milk & Bread', icon: '🥛', color: 'bg-blue-50 border-blue-100 text-blue-700' },
              { id: 'snacks', name: 'Snacks', icon: '🍿', color: 'bg-amber-50 border-amber-100 text-amber-700' },
              { id: 'instant', name: 'Instant Cup', icon: '🍜', color: 'bg-red-50 border-red-100 text-red-700' },
              { id: 'bakery', name: 'Bakes & Sweets', icon: '🧁', color: 'bg-purple-50 border-purple-100 text-purple-700' }
            ].map(cat => {
              const isSelected = selectedCategory === cat.id;
              return (
                <div 
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex items-center gap-3 p-3.5 rounded-2xl cursor-pointer border transition duration-200 active:scale-95 ${isSelected ? 'border-emerald-600 bg-emerald-600 text-white shadow-md' : 'bg-white border-gray-100 hover:bg-gray-50'}`}
                >
                  <span className="text-2xl">{cat.icon}</span>
                  <div className="text-left">
                    <span className={`text-xs font-black leading-none block ${isSelected ? 'text-white' : 'text-gray-900'}`}>{cat.name}</span>
                    <span className={`text-[9px] font-bold block mt-1 uppercase ${isSelected ? 'text-emerald-100' : 'text-gray-400'}`}>Browse</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* INTEGRATED CRITICAL FLASH SALE ROW */}
        <FlashSaleSection />

        {/* NEARBY STORES GRID */}
        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <h2 className="text-sm font-black text-gray-400 uppercase tracking-widest text-left">Your Nearest Local Stores</h2>
            <span className="text-xs font-bold text-gray-400">Connected & Live</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stores.map(store => (
              <div 
                key={store.id}
                onClick={() => { setActiveStoreId(store.id); setPage('store-details'); }}
                className="group relative bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1.5 cursor-pointer transition-all duration-300 text-left"
              >
                <div className="aspect-video w-full bg-gray-50 relative overflow-hidden">
                  <img src={store.image} alt={store.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                  <div className="absolute top-2 left-2 px-2.5 py-1 text-[10px] font-black text-white bg-black/75 backdrop-blur-sm rounded-lg flex items-center gap-1 shadow-sm">
                    <span>{store.logo}</span>
                    <span>{store.name.split(' ')[0]}</span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-xs font-black text-gray-900 group-hover:text-emerald-600 transition-colors line-clamp-1">{store.name}</h3>
                  <div className="flex items-center gap-3 text-[10px] font-bold text-gray-400 mt-2">
                    <span className="flex items-center gap-0.5 text-amber-500">
                      ★ {store.rating}
                    </span>
                    <span>•</span>
                    <span>{store.distance}km</span>
                    <span>•</span>
                    <span className="text-emerald-600">{store.deliveryTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* MAIN RECOMENDED PRODUCT FEED */}
        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <h2 className="text-sm font-black text-gray-400 uppercase tracking-widest text-left">
              {selectedCategory === 'all' ? 'Recommended For You' : `${selectedCategory.toUpperCase()} PRODUCTS`}
            </h2>
            <span className="text-xs font-bold text-gray-400">Updated seconds ago</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredProducts.map(p => (
              <div key={p.id}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
          
          <div className="pt-8 text-center">
            <button 
              onClick={() => setPage('search')}
              className="px-6 h-11 border border-gray-200 text-gray-600 hover:bg-gray-50 rounded-xl text-xs font-bold transition active:scale-95"
            >
              Load More Products
            </button>
          </div>
        </div>

      </div>
    );
  };

  // View: SEARCH
  const renderSearch = () => {
    // Apply filters & sort on products
    let filtered = products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.category.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesPrice = priceFilter === 'all' 
        ? true 
        : priceFilter === 'low' 
          ? p.price < 100 
          : priceFilter === 'mid' 
            ? p.price >= 100 && p.price <= 300 
            : p.price > 300;

      const matchesDistance = distanceFilter === 'all' 
        ? true 
        : p.distance <= parseFloat(distanceFilter);

      const matchesRating = !ratingFilter || p.rating >= 4.7;
      const matchesStock = !stockOnlyFilter || p.stock > 0;

      return matchesSearch && matchesPrice && matchesDistance && matchesRating && matchesStock;
    });

    // Apply sorting
    filtered = [...filtered].sort((a, b) => {
      if (sortOption === 'lowPrice') return a.price - b.price;
      if (sortOption === 'rating') return b.rating - a.rating;
      if (sortOption === 'nearest') return a.distance - b.distance;
      return b.views ? b.views - (a.views || 0) : 0; // Default to popular
    });

    return (
      <div className="flex flex-col lg:flex-row gap-6 text-left pb-16" id="search-main-view">
        
        {/* LEFT COLUMN: FILTERS PANEL */}
        <aside className="w-full lg:w-64 bg-white border border-gray-100 rounded-3xl p-5 shadow-sm shrink-0 h-fit space-y-6">
          <div className="flex justify-between items-center pb-2.5 border-b border-gray-100">
            <h3 className="text-xs font-black text-gray-900 uppercase tracking-wide flex items-center gap-1.5">
              <Filter className="w-4 h-4 text-emerald-600" /> Filter Shelves
            </h3>
            <button 
              onClick={() => {
                setPriceFilter('all');
                setDistanceFilter('all');
                setRatingFilter(false);
                setStockOnlyFilter(false);
                setSortOption('popular');
              }}
              className="text-[10px] font-bold text-gray-400 hover:text-gray-600 uppercase"
            >
              Reset
            </button>
          </div>

          {/* SORT */}
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Sort Products By</label>
            <select 
              value={sortOption}
              onChange={e => setSortOption(e.target.value)}
              className="w-full h-10 px-3 text-xs font-bold bg-gray-50 border border-gray-200 rounded-xl focus:outline-none"
            >
              <option value="popular">Popularity</option>
              <option value="lowPrice">Price: Low to High</option>
              <option value="rating">Highest Rating</option>
              <option value="nearest">Nearest Fulfillments</option>
            </select>
          </div>

          {/* PRICE FILTER */}
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Price Tier</label>
            <div className="flex flex-col gap-1.5">
              {[
                { id: 'all', label: 'All Prices' },
                { id: 'low', label: 'Under ₹100' },
                { id: 'mid', label: '₹100 - ₹300' },
                { id: 'high', label: 'Over ₹300' }
              ].map(tier => (
                <label key={tier.id} className="flex items-center gap-2 cursor-pointer text-xs font-bold text-gray-600">
                  <input 
                    type="radio" 
                    name="price_filter" 
                    checked={priceFilter === tier.id}
                    onChange={() => setPriceFilter(tier.id)}
                    className="accent-emerald-600"
                  />
                  <span>{tier.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* DISTANCE FILTER */}
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Store Distance Limit</label>
            <select 
              value={distanceFilter}
              onChange={e => setDistanceFilter(e.target.value)}
              className="w-full h-10 px-3 text-xs font-bold bg-gray-50 border border-gray-200 rounded-xl focus:outline-none"
            >
              <option value="all">Any Distance</option>
              <option value="1.0">Under 1.0 km (Super Fast)</option>
              <option value="2.0">Under 2.0 km</option>
              <option value="3.0">Under 3.0 km</option>
            </select>
          </div>

          {/* BOOLEAN TOGGLES */}
          <div className="space-y-3 pt-3 border-t border-gray-100">
            <label className="flex items-center gap-2.5 cursor-pointer text-xs font-bold text-gray-600">
              <input 
                type="checkbox"
                checked={ratingFilter}
                onChange={e => setRatingFilter(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 accent-emerald-600"
              />
              <span>Top Rated Only (4.7+ ★)</span>
            </label>
            
            <label className="flex items-center gap-2.5 cursor-pointer text-xs font-bold text-gray-600">
              <input 
                type="checkbox"
                checked={stockOnlyFilter}
                onChange={e => setStockOnlyFilter(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 accent-emerald-600"
              />
              <span>In Stock Only</span>
            </label>
          </div>

        </aside>

        {/* RIGHT COLUMN: RESULTS GRID */}
        <div className="flex-1 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <h2 className="text-lg font-black text-gray-900 tracking-tight">
              {searchQuery ? `Search Results for "${searchQuery}"` : 'Explore Catalogue'}
            </h2>
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-gray-400">{filtered.length} products found</span>
              <div className="inline-flex rounded-xl bg-gray-100 p-0.5 border border-gray-100">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-black transition ${viewMode === 'grid' ? 'bg-white text-gray-950 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  Grid
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-black transition ${viewMode === 'list' ? 'bg-white text-gray-950 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  List
                </button>
              </div>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white border border-gray-100 rounded-3xl p-16 text-center space-y-4">
              <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 mx-auto">
                <Search className="w-6 h-6" />
              </div>
              <p className="text-xs font-bold text-gray-500">No matching items located.</p>
              <p className="text-[10px] text-gray-400 max-w-xs mx-auto">Try resetting filters or search broad keywords like "vegetables", "milk", or "sourdough".</p>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {filtered.map(p => (
                <div key={p.id}>
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map(p => {
                const isFav = wishlist.includes(p.id);
                const itemInCart = cart.find(it => it.product.id === p.id);
                const qtyInCart = itemInCart ? itemInCart.quantity : 0;
                
                return (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-4 bg-white border border-gray-100 rounded-3xl p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 cursor-pointer transition-all duration-200"
                    onClick={() => { setActiveProductId(p.id); setPage('product-details'); }}
                  >
                    <img 
                      src={p.image} 
                      alt={p.name} 
                      className="w-16 h-16 object-cover rounded-2xl shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    
                    <div className="flex-1 min-w-0 text-left">
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] font-black tracking-wider text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded uppercase">
                          {p.category}
                        </span>
                        <span className="text-[10px] text-gray-400 font-bold">
                          ★ {p.rating}
                        </span>
                      </div>
                      <h3 className="text-sm font-black text-gray-900 mt-1 truncate leading-tight">
                        {p.name}
                      </h3>
                      <p className="text-[10px] text-gray-400 font-semibold truncate leading-normal mt-0.5">
                        Delivered from <span className="text-gray-600 font-bold">{p.storeName}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <span className="text-sm font-black text-gray-950 block">{formatPrice(p.price)}</span>
                        <span className="text-[9px] text-gray-400 font-bold block">{p.unit}</span>
                      </div>

                      <div onClick={(e) => e.stopPropagation()}>
                        {qtyInCart > 0 ? (
                          <div className="flex items-center bg-emerald-600 text-white rounded-xl h-9 px-1">
                            <button
                              onClick={() => updateCartQuantity(p.id, qtyInCart - 1)}
                              className="w-6 h-6 flex items-center justify-center font-bold text-white hover:bg-white/10 rounded-lg"
                            >
                              -
                            </button>
                            <span className="px-2 text-xs font-black min-w-4 text-center">{qtyInCart}</span>
                            <button
                              onClick={() => p.stock > qtyInCart && updateCartQuantity(p.id, qtyInCart + 1)}
                              className="w-6 h-6 flex items-center justify-center font-bold text-white hover:bg-white/10 rounded-lg"
                            >
                              +
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => {
                              if (p.isFlashSale) startFlashSaleReservation(p);
                              else if (p.stock > 0) addToCart(p, 1);
                            }}
                            className="h-9 px-4 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black rounded-xl shadow-sm transition active:scale-95"
                          >
                            Add
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>

      </div>
    );
  };

  // View: PRODUCT DETAILS
  const renderProductDetails = () => {
    const product = products.find(p => p.id === activeProductId);
    if (!product) return <p className="text-center text-xs">Loading product details...</p>;

    const isFavorited = wishlist.includes(product.id);
    const cartItem = cart.find(item => item.product.id === product.id);
    const inCartQty = cartItem ? cartItem.quantity : 0;

    // Related products from same store
    const related = products
      .filter(p => p.storeId === product.storeId && p.id !== product.id)
      .slice(0, 4);

    return (
      <div className="space-y-10 text-left pb-16" id="product-detail-view">
        
        {/* BACK ANCHOR */}
        <button 
          onClick={() => setPage('home')}
          className="flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-gray-800 transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to shelves
        </button>

        {/* DETAILS ROW */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          
          {/* GALERY IMAGE (WITH ZOOM SIM) */}
          <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden p-6 relative flex items-center justify-center shadow-sm">
            
            {/* FAVORITE BUTTON */}
            <button 
              className="absolute top-4 right-4 p-2 bg-white rounded-full shadow border text-red-500 hover:scale-110 transition z-10"
              title="Add to Wishlist"
            >
              <Heart className={`w-5 h-5 ${isFavorited ? 'fill-current' : 'text-gray-400'}`} />
            </button>

            <div 
              className="relative aspect-square w-full max-w-sm cursor-zoom-in overflow-hidden rounded-2xl"
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
            >
              <motion.img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover transition duration-300"
                style={{ scale: isZoomed ? 1.4 : 1 }}
                referrerPolicy="no-referrer"
              />
            </div>
            {isZoomed && (
              <span className="absolute bottom-4 left-4 px-2 py-1 text-[10px] font-bold text-white bg-black/60 rounded-lg uppercase tracking-wider">
                1.4x Micro Zoom Enabled
              </span>
            )}
          </div>

          {/* SPECS */}
          <div className="space-y-6">
            
            {/* BRAND */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg">
                Fulfilling by {product.storeName}
              </span>
              <span className="text-xs font-bold text-gray-400">({product.distance}km away)</span>
            </div>

            {/* TITLE */}
            <div className="space-y-1.5">
              <h1 className="text-xl sm:text-2xl font-black text-gray-900 leading-tight">{product.name}</h1>
              <p className="text-sm font-black text-emerald-600">{product.unit} pack</p>
            </div>

            {/* DESCRIPTION */}
            <div className="space-y-1">
              <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Item Bio</h4>
              <p className="text-xs text-gray-500 leading-relaxed font-semibold">
                {product.description}
              </p>
            </div>

            {/* DETAILS ACCENT */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 bg-gray-50 rounded-2xl border border-gray-100">
                <span className="text-[9px] font-bold text-gray-400 uppercase block">Shelf Rating</span>
                <span className="text-sm font-black text-gray-800 mt-1 block">★ {product.rating}</span>
              </div>
              <div className="p-3 bg-gray-50 rounded-2xl border border-gray-100">
                <span className="text-[9px] font-bold text-gray-400 uppercase block">Distance</span>
                <span className="text-sm font-black text-gray-800 mt-1 block">{product.distance} km</span>
              </div>
              <div className="p-3 bg-gray-50 rounded-2xl border border-gray-100">
                <span className="text-[9px] font-bold text-gray-400 uppercase block">Estimated Delivery</span>
                <span className="text-sm font-black text-emerald-600 mt-1 block">10-15m</span>
              </div>
            </div>

            {/* PRICING & ACTIONS */}
            <div className="p-4 bg-gray-50 rounded-3xl border border-gray-100 flex items-center justify-between gap-4">
              <div className="flex flex-col">
                {product.originalPrice && (
                  <span className="text-xs text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
                )}
                <span className="text-2xl font-black text-gray-900">{formatPrice(product.price)}</span>
              </div>

              {product.stock <= 0 ? (
                <button 
                  onClick={() => addToCart(product, 1)}
                  className="px-6 h-11 text-xs font-black text-white bg-gray-900 hover:bg-gray-950 rounded-xl shadow transition active:scale-95"
                >
                  Join Waiting Queue
                </button>
              ) : (
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => {
                      if (product.isFlashSale) {
                        startFlashSaleReservation(product);
                      } else {
                        addToCart(product, 1);
                      }
                    }}
                    className="px-6 h-11 text-xs font-black text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-md shadow-emerald-600/15 transition active:scale-95"
                  >
                    {product.isFlashSale ? 'SECURE FLASH PURCHASE' : 'ADD TO BASKET'}
                  </button>
                </div>
              )}
            </div>

          </div>

        </div>

        {/* RELATED PRODUCTS */}
        <div className="space-y-4 pt-4 border-t border-gray-100">
          <h2 className="text-sm font-black text-gray-400 uppercase tracking-widest">More From {product.storeName}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {related.map(p => (
              <div key={p.id}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </div>

      </div>
    );
  };

  // View: WISHLIST
  const renderWishlist = () => {
    const favProducts = products.filter(p => wishlist.includes(p.id));

    return (
      <div className="space-y-6 text-left pb-16" id="wishlist-page">
        <div>
          <h2 className="text-xl font-black text-gray-900 tracking-tight">Your Favourites ❤️</h2>
          <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mt-0.5">Stock alerts are configured automatically</p>
        </div>

        {favProducts.length === 0 ? (
          <div className="bg-white border border-gray-100 rounded-3xl p-16 text-center space-y-4">
            <div className="w-12 h-12 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto">
              <Heart className="w-6 h-6 fill-current" />
            </div>
            <p className="text-xs font-bold text-gray-500">Your Favourites is Empty</p>
            <p className="text-[10px] text-gray-400 max-w-xs mx-auto">Tap the heart icon on standard item cards to save them in this panel.</p>
            <button 
              onClick={() => setPage('home')}
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black transition"
            >
              Browse Groceries
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {favProducts.map(p => (
              <div key={p.id}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        )}

      </div>
    );
  };

  // View: CHECKOUT PAGE (STEPPER CONTROL)
  const renderCheckout = () => {
    if (cart.length === 0) {
      return (
        <div className="text-center py-16">
          <p className="text-xs text-gray-400">No active items marked for checkout.</p>
          <button onClick={() => setPage('home')} className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold">
            Back to Shop
          </button>
        </div>
      );
    }

    const itemSubtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
    const totalSavings = cart.reduce((acc, item) => {
      const orig = item.product.originalPrice || item.product.price;
      return acc + ((orig - item.product.price) * item.quantity);
    }, 0);
    const taxes = Math.round((itemSubtotal * 0.05) * 100) / 100;
    const distinctStores = Array.from(new Set(cart.map(item => item.storeId)));
    const deliveryFee = Math.round((1.50 + (distinctStores.length - 1) * 0.75) * 100) / 100;
    const overallTotal = Math.round((itemSubtotal + taxes + deliveryFee) * 100) / 100;

    const handleConfirmPayment = () => {
      setIsPaying(true);
      setTimeout(() => {
        setIsPaying(false);
        placeOrder(deliveryAddress);
        setCheckoutStep(1); // Reset step
      }, 2500); // Simulate secure connection
    };

    return (
      <div className="px-4 py-6 mx-auto max-w-3xl space-y-6 text-left" id="checkout-stepper-view">
        
        {/* STEPPER TRACK */}
        <div className="flex items-center justify-between pb-6 border-b border-gray-100">
          {[
            { step: 1, label: 'Delivery Address' },
            { step: 2, label: 'Fulfill Plan' },
            { step: 3, label: 'Secure Pay' }
          ].map(s => {
            const isDone = checkoutStep > s.step;
            const isAct = checkoutStep === s.step;
            return (
              <div key={s.step} className="flex items-center gap-2">
                <div className={`w-7 h-7 rounded-full text-xs font-black flex items-center justify-center border transition ${isDone ? 'bg-emerald-600 border-emerald-600 text-white' : isAct ? 'bg-emerald-50 border-emerald-500 text-emerald-800' : 'bg-gray-50 border-gray-100 text-gray-400'}`}>
                  {isDone ? '✓' : s.step}
                </div>
                <span className={`text-xs font-bold hidden sm:inline ${isAct ? 'text-gray-900' : 'text-gray-400'}`}>{s.label}</span>
              </div>
            );
          })}
        </div>

        {/* STEP 1: DELIVERY ADDRESS */}
        {checkoutStep === 1 && (
          <div className="space-y-4">
            <h3 className="text-base font-black text-gray-900 tracking-tight">Set Delivery Destination</h3>
            
            <div className="p-5 bg-white border border-gray-100 rounded-3xl space-y-4">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">Confirm Address</label>
              <textarea 
                value={deliveryAddress}
                onChange={e => setDeliveryAddress(e.target.value)}
                className="w-full h-24 p-3 text-xs font-bold text-gray-800 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
              />
              <p className="text-[10px] text-gray-400 font-medium leading-relaxed">
                By entering a precise location, our backend coordinates proximity filters across nearest stores to secure fastest times.
              </p>
            </div>

            <button 
              onClick={() => setCheckoutStep(2)}
              className="w-full h-12 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-2xl text-xs flex items-center justify-center gap-1 transition"
            >
              CONTINUE TO FULFILLMENT DESIGN <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* STEP 2: OPTIMIZED ASSIGNMENT */}
        {checkoutStep === 2 && (
          <div className="space-y-4">
            <h3 className="text-base font-black text-gray-900 tracking-tight">Review Smart Fulfillment Route</h3>
            
            {/* Fulfillment map preview visualizer */}
            <FulfillmentVisualizer />

            <div className="flex gap-4">
              <button 
                onClick={() => setCheckoutStep(1)}
                className="flex-1 h-12 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-2xl text-xs transition"
              >
                Back
              </button>
              
              <button 
                onClick={() => setCheckoutStep(3)}
                className="flex-1 h-12 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-2xl text-xs flex items-center justify-center gap-1 transition"
              >
                PROCEED TO PAYMENT <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: PAYMENTS */}
        {checkoutStep === 3 && (
          <div className="space-y-4">
            <h3 className="text-base font-black text-gray-900 tracking-tight">Secure Payment Gateway</h3>
            
            <div className="p-5 bg-white border border-gray-100 rounded-3xl space-y-4">
              <div className="flex items-center gap-2 p-3 bg-blue-50/50 rounded-2xl border border-blue-100 text-xs text-blue-800 font-medium">
                <ShieldCheck className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
                <span>Single Checkout Protocol: Behind the scenes, we partition your payments directly to different store accounts automatically.</span>
              </div>

              {/* CARD DETAILS */}
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">Cardholder Name</label>
                  <input 
                    type="text" 
                    value={cardHolder}
                    onChange={e => setCardHolder(e.target.value)}
                    className="w-full h-11 px-3.5 text-xs font-bold text-gray-800 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none"
                  />
                </div>
                
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">Card Number</label>
                  <input 
                    type="text" 
                    value={cardNumber}
                    onChange={e => setCardNumber(e.target.value)}
                    className="w-full h-11 px-3.5 text-xs font-bold text-gray-800 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none font-mono"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">Expiry</label>
                    <input 
                      type="text" 
                      placeholder="MM/YY"
                      className="w-full h-11 px-3.5 text-xs font-bold text-gray-800 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">CVV</label>
                    <input 
                      type="password" 
                      placeholder="***"
                      className="w-full h-11 px-3.5 text-xs font-bold text-gray-800 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* PAYMENT SUMMARY CARD */}
              <div className="pt-3 border-t border-gray-100 flex justify-between items-center text-xs">
                <div>
                  <span className="text-[10px] font-bold text-gray-400 block">Total Payable Sum</span>
                  <span className="text-lg font-black text-gray-900">{formatPrice(overallTotal)}</span>
                </div>
                {totalSavings > 0 && (
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg">
                    Saved {formatPrice(totalSavings)}!
                  </span>
                )}
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => setCheckoutStep(2)}
                disabled={isPaying}
                className="flex-1 h-12 bg-gray-50 hover:bg-gray-100 text-gray-500 font-bold rounded-2xl text-xs transition disabled:opacity-40"
              >
                Back
              </button>
              
              <button 
                onClick={handleConfirmPayment}
                disabled={isPaying}
                className="flex-1 h-12 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-2xl text-xs flex items-center justify-center gap-1.5 transition shadow-lg shadow-emerald-600/15"
              >
                {isPaying ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>AUTHORIZING PAYMENT...</span>
                  </>
                ) : (
                  <>
                    <span>CONFIRM & PLACE ORDER</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

      </div>
    );
  };

  // View: ORDER HISTORY
  const renderHistory = () => {
    return (
      <div className="px-4 py-6 mx-auto max-w-3xl space-y-6 text-left" id="order-history-page">
        <div>
          <h2 className="text-xl font-black text-gray-900 tracking-tight">Your Orders History</h2>
          <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mt-0.5">Explore your multi-store grocery logs</p>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white border border-gray-100 rounded-3xl p-16 text-center space-y-4">
            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 mx-auto">
              <FileText className="w-6 h-6" />
            </div>
            <p className="text-xs font-bold text-gray-500">No Orders Logged Yet</p>
            <p className="text-[10px] text-gray-400 max-w-xs mx-auto">Once you check out grocery items, they will be catalogued in this order database.</p>
            <button 
              onClick={() => setPage('home')}
              className="px-5 py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-black transition"
            >
              Start Grocery Haul
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map(o => (
              <div 
                key={o.id} 
                className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm space-y-4"
              >
                <div className="flex justify-between items-start pb-2 border-b border-gray-50 flex-wrap gap-2">
                  <div>
                    <span className="text-xs font-black text-gray-900 block">{o.id}</span>
                    <span className="text-[10px] text-gray-400 font-medium block mt-0.5">Ordered on {o.date}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-black text-gray-950 block">{formatPrice(o.total)}</span>
                    <span className="text-[9px] font-black text-emerald-600 uppercase mt-0.5 block">{o.status.replace(/_/g, ' ')}</span>
                  </div>
                </div>

                {/* Items preview */}
                <div className="space-y-1.5">
                  {o.items.map((it, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs">
                      <span className="text-gray-500 font-medium">{it.product.name} ({it.product.unit})</span>
                      <span className="font-bold text-gray-800">x{it.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-gray-50 flex justify-between items-center gap-3">
                  <button 
                    onClick={() => { setActiveProductId(null); setPage('tracking'); }}
                    className="text-xs font-bold text-emerald-600 hover:text-emerald-700 bg-emerald-50 px-3.5 py-1.5 rounded-lg border border-emerald-100 transition"
                  >
                    Track Shipment Live
                  </button>
                  
                  <button 
                    onClick={() => reorder(o.id)}
                    className="text-xs font-bold text-gray-700 hover:text-gray-900 bg-gray-50 px-3.5 py-1.5 rounded-lg border border-gray-200 transition"
                  >
                    Quick Reorder
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    );
  };

  // View: PROFILE VIEW
  const renderProfile = () => {
    return (
      <div className="px-4 py-6 mx-auto max-w-2xl space-y-6 text-left" id="profile-dashboard">
        
        {/* HEADER */}
        <div className="flex items-center gap-4 bg-white p-5 border border-gray-100 rounded-3xl shadow-sm">
          <div className="w-16 h-16 bg-emerald-600 text-white rounded-full flex items-center justify-center text-2xl font-black">
            JD
          </div>
          <div>
            <h2 className="text-lg font-black text-gray-900 leading-tight">John Doe</h2>
            <p className="text-xs text-gray-500 font-semibold mt-1">nadhiyaanand49@gmail.com</p>
            <span className="inline-block mt-2 px-2 py-0.5 text-[9px] font-black tracking-wider text-emerald-600 bg-emerald-100 rounded uppercase">
              Elite Fulfillments Tier
            </span>
          </div>
        </div>

        {/* ACCOUNT NAVIGATION CARDS */}
        <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm divide-y divide-gray-50">
          
          <div className="p-4 flex items-center justify-between hover:bg-gray-50 cursor-pointer" onClick={() => setPage('history')}>
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-gray-400" />
              <div>
                <span className="text-xs font-black text-gray-900 block">My Fulfillments History</span>
                <span className="text-[10px] text-gray-400 mt-0.5 block font-semibold">Track past single and multi-store receipts</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </div>

          <div className="p-4 flex items-center justify-between hover:bg-gray-50 cursor-pointer" onClick={() => setPage('wishlist')}>
            <div className="flex items-center gap-3">
              <Heart className="w-5 h-5 text-gray-400" />
              <div>
                <span className="text-xs font-black text-gray-900 block">Saved Wishlist</span>
                <span className="text-[10px] text-gray-400 mt-0.5 block font-semibold">Saved produce with live alert locks</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </div>

          <div className="p-4 flex items-center justify-between hover:bg-gray-50 cursor-pointer" onClick={() => setPage('vendor-dashboard')}>
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-emerald-500" />
              <div>
                <span className="text-xs font-black text-emerald-900 block">Vendor Admin Console</span>
                <span className="text-[10px] text-emerald-600 mt-0.5 block font-semibold">Switch to shop-keeper mode (Edit inventory, pack orders)</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-emerald-400" />
          </div>

        </div>

        {/* DETAILS INFO */}
        <div className="bg-gray-50 rounded-3xl border border-gray-100 p-5 space-y-4">
          <h3 className="text-xs font-black text-gray-900 uppercase tracking-wide">Developer System Metadata</h3>
          <div className="space-y-2 text-[11px] font-mono font-semibold text-gray-500 leading-normal">
            <div>DEVELOPER_APP_URL: <span className="text-gray-700 font-bold">https://ais-dev-4nfdu57twwigxgtsz2qsp4-144337016034.asia-southeast1.run.app</span></div>
            <div>EMAIL: <span className="text-gray-700 font-bold">nadhiyaanand49@gmail.com</span></div>
            <div>FIBER_CHANNELS: <span className="text-emerald-600 font-bold">SIM_SOCKET_ACTIVE</span></div>
          </div>
        </div>

      </div>
    );
  };

  // -------------------------------------------------------------
  // MASTER PAGE RENDERING ROUTER
  // -------------------------------------------------------------
  const renderMainContent = () => {
    switch (page) {
      case 'home':
        return renderHome();
      case 'search':
        return renderSearch();
      case 'product-details':
        return renderProductDetails();
      case 'store-details':
        return <StorePageView />;
      case 'cart':
        return <CartDrawer />;
      case 'checkout':
        return renderCheckout();
      case 'tracking':
        return <OrderTrackingView />;
      case 'history':
        return renderHistory();
      case 'wishlist':
        return renderWishlist();
      case 'profile':
        return renderProfile();
      case 'vendor-dashboard':
        return <VendorDashboardView />;
      default:
        return renderHome();
    }
  };

  // Vendor Dashboard page has its own full sidebar layout, so let's check
  const isVendorPage = page === 'vendor-dashboard';

  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col font-sans select-none antialiased">
      
      {/* 1. TOP HEADER NAVIGATION (Except Vendor Admin to save space) */}
      {!isVendorPage && <TopNav />}

      {/* 2. BODY CONTENT */}
      <div className={`flex-1 ${isVendorPage ? 'w-full' : 'px-4 mx-auto max-w-7xl w-full pt-6 pb-20 sm:pb-6'}`}>
        {renderMainContent()}
      </div>

      {/* 3. FLOATING MOBILE BOTTOM NAVIGATION BAR */}
      <BottomNav />

      {/* 4. REAL-TIME OVERLAYS (Waiting Queues & 30-Second reservations) */}
      <WaitingQueueModal />
      <ReservationModal />

      {/* 5. USER EXPERIENCE ENHANCEMENTS OVERLAYS */}
      <OnboardingTour />
      <CommandPalette />
      <AIAssistant />

    </div>
  );
}

export default function App() {
  return (
    <MarketplaceProvider>
      <AppContent />
    </MarketplaceProvider>
  );
}
