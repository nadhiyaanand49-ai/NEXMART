/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { Star, MapPin, Clock, Search, ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import ProductCard from './ProductCard';
import { motion } from 'motion/react';

export default function StorePageView() {
  const { 
    activeStoreId, 
    setActiveStoreId, 
    stores, 
    products, 
    setPage 
  } = useMarketplace();

  const [localSearch, setLocalSearch] = useState('');
  const [localCategory, setLocalCategory] = useState('all');

  // Find store details
  const store = stores.find(s => s.id === activeStoreId);

  if (!store) {
    return (
      <div className="text-center py-16">
        <p className="text-xs text-gray-400">Store information not found.</p>
        <button onClick={() => setPage('home')} className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold">
          Go Back Home
        </button>
      </div>
    );
  }

  // Filter products for this store
  const storeProducts = products.filter(p => p.storeId === store.id);

  // Categories in this store
  const categoriesList: string[] = ['all', ...(Array.from(new Set(storeProducts.map(p => p.category))) as string[])];

  // Apply filters
  const filteredProducts = storeProducts.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(localSearch.toLowerCase()) || 
                          p.description.toLowerCase().includes(localSearch.toLowerCase());
    const matchesCategory = localCategory === 'all' || p.category === localCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="relative pb-16" id="store-page-container">
      
      {/* STORE HERO Landscape COVER */}
      <div className="relative h-48 sm:h-64 bg-gray-100 overflow-hidden">
        <img 
          src={store.banner} 
          alt={store.name} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
        
        {/* BACK ACTION */}
        <button 
          onClick={() => { setActiveStoreId(null); setPage('home'); }}
          className="absolute top-4 left-4 w-9 h-9 bg-white/25 hover:bg-white/45 backdrop-blur-md rounded-full text-white flex items-center justify-center transition active:scale-95"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        {/* STORE DETAILS OVERLAY */}
        <div className="absolute bottom-4 left-4 right-4 text-white text-left">
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="text-[10px] font-black uppercase bg-emerald-600 px-2.5 py-0.5 rounded-lg border border-emerald-500/20">
              Verified Local Vendor
            </span>
            <div className="flex items-center gap-0.5 text-xs font-bold text-amber-400">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>{store.rating} ({store.reviewsCount} reviews)</span>
            </div>
          </div>
          
          <h1 className="text-xl sm:text-2xl font-black tracking-tight">{store.name}</h1>
          
          <div className="flex items-center gap-4 text-xs font-semibold text-gray-200 mt-2 flex-wrap">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" /> {store.distance}km away
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-emerald-400" /> Delivers in {store.deliveryTime}
            </span>
          </div>
        </div>
      </div>

      <div className="px-4 mx-auto max-w-7xl mt-6 space-y-6">
        
        {/* FILTERS HUD */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 border border-gray-100 rounded-3xl shadow-sm">
          
          {/* SEARCH INSIDE STORE */}
          <div className="relative max-w-xs w-full">
            <input 
              type="text"
              placeholder={`Search within ${store.name.split(' ')[0]}...`}
              value={localSearch}
              onChange={e => setLocalSearch(e.target.value)}
              className="w-full h-10 pl-9 pr-4 text-xs font-bold text-gray-800 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
          </div>

          {/* STORE CATEGORY TABS */}
          <div className="flex gap-2 overflow-x-auto pb-1.5 sm:pb-0 scrollbar-none">
            {categoriesList.map(cat => {
              const isSelected = localCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setLocalCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider shrink-0 border transition ${isSelected ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-gray-50 border-gray-100 text-gray-500 hover:bg-gray-100'}`}
                >
                  {cat.replace('&', 'and')}
                </button>
              );
            })}
          </div>

        </div>

        {/* TRUST ACCENT CARD */}
        <div className="flex items-start gap-2.5 p-3.5 bg-emerald-50/50 rounded-2xl border border-emerald-100 text-xs text-left">
          <ShieldCheck className="w-5 h-5 text-emerald-600 mt-0.5 shrink-0" />
          <div>
            <span className="font-extrabold text-emerald-800 block">Unified Dispatch Guarantee</span>
            <span className="text-gray-500 font-medium">
              You can shop from this vendor exclusively or mix and match with other nearby shops. We bundle your purchases into a single payment and one delivery route!
            </span>
          </div>
        </div>

        {/* PRODUCTS FEED */}
        <div className="space-y-4">
          <h2 className="text-sm font-black text-gray-400 uppercase tracking-widest text-left">Available Products ({filteredProducts.length})</h2>
          
          {filteredProducts.length === 0 ? (
            <div className="py-16 text-center text-gray-400 bg-gray-50 rounded-3xl border border-gray-100">
              No products found matching your active filters.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredProducts.map(p => (
                <div key={p.id}>
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
