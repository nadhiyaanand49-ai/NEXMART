/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { 
  Briefcase, BarChart3, Package, ShoppingBag, ListOrdered, Settings, 
  User, Sparkles, TrendingUp, IndianRupee, Activity, AlertTriangle, 
  Trash2, RefreshCw, Eye, Flame, MapPin, Bike, Search, Plus, SlidersHorizontal, Check, Edit
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import FulfillmentVisualizer from './FulfillmentVisualizer';
import { formatPrice } from '../types';

export default function VendorDashboardView() {
  const { 
    products, 
    stores, 
    orders, 
    vendorActiveStoreId, 
    setVendorActiveStoreId,
    updateVendorSubOrderStatus,
    triggerMockStockChange
  } = useMarketplace();

  const [activeTab, setActiveTab] = useState<'home' | 'products' | 'orders' | 'inventory' | 'analytics' | 'routes'>('home');
  const [productSearch, setProductSearch] = useState('');
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [newStockInput, setNewStockInput] = useState<number>(0);

  // Active store being managed
  const activeStore = stores.find(s => s.id === vendorActiveStoreId) || stores[0];

  // Filter products belonging to this vendor/store
  const storeProducts = products.filter(p => p.storeId === activeStore.id);

  // Get active vendor sub-orders
  const storeSubOrders = orders.filter(o => o.storeProgress[activeStore.id] !== undefined);

  // Compute stats for current store
  const storeRevenue = storeSubOrders.reduce((acc, o) => {
    // Calculate subtotal for items belonging to this store
    const subtotal = o.items
      .filter(item => item.storeId === activeStore.id)
      .reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    return acc + subtotal;
  }, 0);

  const pendingCount = storeSubOrders.filter(o => o.storeProgress[activeStore.id]?.status === 'preparing').length;
  const completedCount = storeSubOrders.filter(o => o.status === 'delivered').length;
  const lowStockCount = storeProducts.filter(p => p.stock <= 2 && p.stock > 0).length;
  const outOfStockCount = storeProducts.filter(p => p.stock === 0).length;

  const handleStockUpdateSubmit = (productId: string) => {
    triggerMockStockChange(productId, newStockInput);
    setEditingProductId(null);
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-gray-50/50" id="vendor-dashboard-wrapper">
      
      {/* VENDOR CONTROL PANEL SIDEBAR */}
      <aside className="w-full lg:w-64 bg-white border-b lg:border-b-0 lg:border-r border-gray-100 p-4 flex flex-col shrink-0">
        
        {/* STORE ACCOUNT TABS */}
        <div className="mb-6">
          <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest block mb-2">Switch Active Store</label>
          <select 
            value={vendorActiveStoreId}
            onChange={(e) => setVendorActiveStoreId(e.target.value)}
            className="w-full h-11 px-3 text-xs font-bold bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          >
            {stores.map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2 px-3 py-2 bg-[#F5F1EA] text-[#2E2E2E] rounded-xl border border-gray-200 mb-6">
          <Briefcase className="w-4 h-4 shrink-0 text-[#8FAF9D]" />
          <div className="text-left">
            <span className="text-[10px] font-bold block uppercase leading-none text-[#8FAF9D]">Vendor Management Portal</span>
            <span className="text-[11px] font-black truncate block mt-0.5 max-w-[150px]">{activeStore.name}</span>
          </div>
        </div>

        {/* NAVIGATION LINX */}
        <nav className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-1.5 pb-2 lg:pb-0">
          {[
            { id: 'home', label: 'Console Home', icon: Activity },
            { id: 'products', label: 'Vendor Products', icon: Package },
            { id: 'orders', label: 'Sub-Orders', icon: ListOrdered, badge: pendingCount },
            { id: 'inventory', label: 'Inventory Desk', icon: BarChart3 },
            { id: 'analytics', label: 'Metrics', icon: TrendingUp },
            { id: 'routes', label: 'Rider Maps', icon: Bike }
          ].map(tab => {
            const Icon = tab.icon;
            const isSel = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2.5 px-3 py-2 text-xs font-bold rounded-xl transition shrink-0 ${isSel ? 'bg-[#8FAF9D] text-white shadow-md shadow-[#8FAF9D]/10' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-800'}`}
              >
                <Icon className="w-4.5 h-4.5" />
                <span>{tab.label}</span>
                {tab.badge !== undefined && tab.badge > 0 ? (
                  <span className={`min-w-4 h-4 px-1 rounded-full text-[9px] font-black flex items-center justify-center ${isSel ? 'bg-white text-[#8FAF9D]' : 'bg-[#C97B63] text-white animate-pulse'}`}>
                    {tab.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        {/* FOOTER METRICS SUMMARY */}
        <div className="mt-auto pt-6 border-t border-gray-100 hidden lg:block text-left">
          <div className="text-[9px] font-bold text-gray-400 uppercase tracking-widest leading-none">Overall Store Rating</div>
          <div className="flex items-center gap-1 mt-1">
            <span className="text-lg font-black text-gray-900">★ {activeStore.rating}</span>
            <span className="text-[10px] text-gray-400">({activeStore.reviewsCount} reviews)</span>
          </div>
        </div>

      </aside>

      {/* DASHBOARD CONTENT BODY */}
      <main className="flex-1 p-4 lg:p-6 overflow-x-hidden">
        
        {/* TAB 1: CONSOLE HOME */}
        {activeTab === 'home' && (
          <div className="space-y-6">
            
            {/* HERO STAT CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Store Revenue</span>
                  <div className="w-8 h-8 bg-[#F5F1EA] text-[#8FAF9D] rounded-xl flex items-center justify-center">
                    <IndianRupee className="w-4.5 h-4.5" />
                  </div>
                </div>
                <div className="text-2xl font-black text-gray-900">{formatPrice(storeRevenue)}</div>
                <p className="text-[10px] text-[#8FAF9D] font-bold mt-1">▲ 14% vs. previous week</p>
              </div>

              <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Active Sub-Orders</span>
                  <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                    <ListOrdered className="w-4.5 h-4.5" />
                  </div>
                </div>
                <div className="text-2xl font-black text-gray-900">{storeSubOrders.length}</div>
                <p className="text-[10px] text-gray-400 font-semibold mt-1">{pendingCount} preparing, {completedCount} delivered</p>
              </div>

              <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Critical Inventory Alerts</span>
                  <div className="w-8 h-8 bg-red-50 text-red-600 rounded-xl flex items-center justify-center">
                    <AlertTriangle className="w-4.5 h-4.5" />
                  </div>
                </div>
                <div className="text-2xl font-black text-red-500">{lowStockCount + outOfStockCount}</div>
                <p className="text-[10px] text-red-500 font-bold mt-1">🚨 {outOfStockCount} items fully depleted!</p>
              </div>

              <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Active Flash Sales</span>
                  <div className="w-8 h-8 bg-yellow-50 text-yellow-600 rounded-xl flex items-center justify-center">
                    <Flame className="w-4.5 h-4.5" />
                  </div>
                </div>
                <div className="text-2xl font-black text-amber-500">
                  {storeProducts.filter(p => p.isFlashSale).length}
                </div>
                <p className="text-[10px] text-amber-600 font-bold mt-1">⚡ Dynamic countdown active</p>
              </div>

            </div>

            {/* QUICK ORDER TRACKER & ACTIVITIES */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* LATEST INCOMING ORDERS */}
              <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                  <h3 className="text-xs font-black text-gray-900 uppercase tracking-wide">Latest Dispatch Tickets</h3>
                  <button onClick={() => setActiveTab('orders')} className="text-[11px] font-bold text-emerald-600">View All</button>
                </div>
                
                <div className="space-y-3.5">
                  {storeSubOrders.length === 0 ? (
                    <p className="text-xs text-gray-400 py-6 text-center">No sub-order tickets logged yet</p>
                  ) : (
                    storeSubOrders.slice(0, 3).map(o => {
                      const subStatus = o.storeProgress[activeStore.id]?.status;
                      return (
                        <div key={o.id} className="p-3 bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-between">
                          <div className="text-left">
                            <span className="text-xs font-black text-gray-900 block">{o.id}</span>
                            <span className="text-[10px] text-gray-400 block font-medium mt-0.5">{o.address.split(',')[0]}</span>
                          </div>
                          <span className={`text-[10px] font-black px-2 py-0.5 rounded ${subStatus === 'ready' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                            {subStatus === 'ready' ? 'Packed' : 'Preparing'}
                          </span>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* RECENT INVENTORY CHANGER */}
              <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                  <h3 className="text-xs font-black text-gray-900 uppercase tracking-wide">Real-time Shelf Stocks</h3>
                  <button onClick={() => setActiveTab('inventory')} className="text-[11px] font-bold text-emerald-600">Manage</button>
                </div>
                
                <div className="space-y-3">
                  {storeProducts.slice(0, 3).map(p => (
                    <div key={p.id} className="flex justify-between items-center text-xs">
                      <span className="font-bold text-gray-700 truncate max-w-[150px]">{p.name}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-gray-400 font-medium">{p.unit}</span>
                        <span className={`font-black ${p.stock <= 2 ? 'text-red-500' : 'text-gray-800'}`}>{p.stock} units</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* TAB 2: VENDOR PRODUCT MANAGEMENT */}
        {activeTab === 'products' && (
          <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm space-y-5 text-left">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-gray-100">
              <div>
                <h3 className="text-base font-black text-gray-900 tracking-tight">Vendor Catalog Dashboard</h3>
                <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Configure item visibility, prices & flash statuses</p>
              </div>
              <div className="relative max-w-xs w-full">
                <input 
                  type="text"
                  placeholder="Search store items..."
                  value={productSearch}
                  onChange={e => setProductSearch(e.target.value)}
                  className="w-full h-10 pl-9 pr-4 text-xs font-bold text-gray-800 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
                <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              </div>
            </div>

            {/* PRODUCTS LIST TABLE */}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-gray-100 text-gray-400 uppercase text-[10px] font-black tracking-wider">
                    <th className="py-3 px-2">Item Detail</th>
                    <th className="py-3 px-2">Weight/Unit</th>
                    <th className="py-3 px-2">Price</th>
                    <th className="py-3 px-2">Available Stock</th>
                    <th className="py-3 px-2">Status</th>
                    <th className="py-3 px-2 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 font-medium text-gray-700">
                  {storeProducts
                    .filter(p => p.name.toLowerCase().includes(productSearch.toLowerCase()))
                    .map(p => (
                      <tr key={p.id} className="hover:bg-gray-50/50 transition">
                        <td className="py-3.5 px-2 flex items-center gap-2.5">
                          <img 
                            src={p.image} 
                            alt={p.name}
                            className="w-9 h-9 object-cover rounded-lg border border-gray-100 bg-gray-50"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <span className="font-black text-gray-900 block">{p.name}</span>
                            <span className="text-[10px] text-gray-400 block mt-0.5">{p.category}</span>
                          </div>
                        </td>
                        <td className="py-3.5 px-2 text-gray-400 font-semibold">{p.unit}</td>
                        <td className="py-3.5 px-2 font-black text-gray-900">{formatPrice(p.price)}</td>
                        <td className="py-3.5 px-2">
                          {editingProductId === p.id ? (
                            <div className="flex items-center gap-1.5" onClick={e => e.stopPropagation()}>
                              <input 
                                type="number"
                                value={newStockInput}
                                onChange={e => setNewStockInput(parseInt(e.target.value) || 0)}
                                className="w-14 h-7 px-1 text-center bg-gray-100 rounded border border-gray-200 text-xs font-black"
                              />
                              <button 
                                onClick={() => handleStockUpdateSubmit(p.id)}
                                className="p-1 bg-[#C97B63] text-white rounded hover:bg-[#B26952] shadow"
                              >
                                <Check className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : (
                            <div className="flex items-center gap-1.5">
                              <span className={`font-black ${p.stock <= 2 ? 'text-red-500 bg-red-50 px-1.5 py-0.5 rounded' : 'text-gray-800'}`}>
                                {p.stock} units
                              </span>
                              <button 
                                onClick={() => { setEditingProductId(p.id); setNewStockInput(p.stock); }}
                                className="text-gray-400 hover:text-[#8FAF9D]"
                                title="Quick Edit Stock"
                              >
                                <Edit className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </td>
                        <td className="py-3.5 px-2">
                          {p.isFlashSale ? (
                            <span className="px-2 py-0.5 text-[9px] font-black tracking-wider text-red-600 bg-red-100 rounded uppercase">Flash Active</span>
                          ) : (
                            <span className="px-2 py-0.5 text-[9px] font-black tracking-wider text-emerald-600 bg-emerald-100 rounded uppercase">Standard</span>
                          )}
                        </td>
                        <td className="py-3.5 px-2 text-right">
                          <button 
                            onClick={() => triggerMockStockChange(p.id, 0)}
                            className="text-gray-300 hover:text-red-500 p-1"
                            title="Mock Sell Out"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: VENDOR ORDERS */}
        {activeTab === 'orders' && (
          <div className="space-y-4 text-left">
            <div className="pb-1">
              <h3 className="text-base font-black text-gray-900 tracking-tight">Vendor Sub-Order Dispatches</h3>
              <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Process items belonging specifically to your counter shelves</p>
            </div>

            {storeSubOrders.length === 0 ? (
              <div className="bg-white border border-gray-100 rounded-3xl p-10 text-center text-gray-400">
                No tickets allocated to this store shelf yet. Try checkout an item on the client frontend!
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {storeSubOrders.map(o => {
                  const subState = o.storeProgress[activeStore.id];
                  return (
                    <div key={o.id} className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm space-y-4">
                      
                      {/* HEADER */}
                      <div className="flex justify-between items-center pb-2 border-b border-gray-50">
                        <div>
                          <span className="text-xs font-black text-gray-900 block">{o.id}</span>
                          <span className="text-[10px] text-gray-400 font-medium block mt-0.5">Allocated Fulfillments</span>
                        </div>
                        <span className={`text-[10px] font-black px-2 py-1 rounded uppercase tracking-wider ${subState?.status === 'ready' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                          {subState?.status === 'ready' ? 'Ready for Pickup' : 'Preparing'}
                        </span>
                      </div>

                      {/* ITEMS TO PACK */}
                      <div className="space-y-2">
                        <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest block">Items to Pack</label>
                        {subState?.items.map((it, index) => (
                          <div key={index} className="flex justify-between items-center text-xs bg-gray-50 p-2 rounded-xl">
                            <span className="font-bold text-gray-700">{it.name}</span>
                            <span className="font-black text-gray-900 bg-white border border-gray-100 px-2.5 py-0.5 rounded-lg">x{it.qty}</span>
                          </div>
                        ))}
                      </div>

                      {/* ACTION ACTION */}
                      <div className="pt-2 flex justify-between items-center gap-3">
                        <div className="text-left">
                          <span className="text-[9px] font-bold text-gray-400 uppercase block leading-none">Rider Assigned</span>
                          <span className="text-xs font-black text-gray-700 mt-0.5 block">{o.deliveryPartner?.name || 'In route'}</span>
                        </div>
                        {subState?.status === 'preparing' && (
                          <button
                            onClick={() => updateVendorSubOrderStatus(o.id, activeStore.id, 'ready')}
                            className="h-9 px-4 text-xs font-black text-white bg-[#C97B63] hover:bg-[#B26952] rounded-xl shadow-md transition active:scale-95"
                          >
                            Mark Packed & Ready
                          </button>
                        )}
                      </div>

                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: INVENTORY MANAGEMENT */}
        {activeTab === 'inventory' && (
          <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm text-left space-y-6">
            <div>
              <h3 className="text-base font-black text-gray-900 tracking-tight">Active Shelf Inventory Gauge</h3>
              <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Monitor available, reserved, and critical depletion items</p>
            </div>

            <div className="space-y-5">
              {storeProducts.map(p => {
                const totalStock = p.totalStock || 30;
                const progressPercent = (p.stock / totalStock) * 100;
                const isCrit = p.stock <= 2;

                return (
                  <div key={p.id} className="p-4 bg-gray-50 rounded-2xl space-y-3 border border-gray-100">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <img 
                          src={p.image} 
                          alt={p.name}
                          className="w-10 h-10 object-cover rounded-lg shrink-0 border border-gray-100"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <span className="text-xs font-black text-gray-900 block">{p.name}</span>
                          <span className="text-[10px] text-gray-400 block font-semibold mt-0.5">{p.unit} • {p.category}</span>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <span className={`text-xs font-black block ${isCrit ? 'text-red-500' : 'text-gray-800'}`}>
                          {p.stock} / {totalStock} Available
                        </span>
                        {p.reservedStock > 0 && (
                          <span className="text-[9px] font-bold text-amber-500 uppercase tracking-wide bg-amber-50 px-1.5 py-0.5 rounded border border-amber-100 mt-1 inline-block">
                            {p.reservedStock} Reserved
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Progress slider bar */}
                    <div className="w-full h-2 bg-gray-200/55 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${isCrit ? 'bg-gradient-to-r from-red-500 to-red-600' : 'bg-gradient-to-r from-emerald-500 to-emerald-600'}`}
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>

                    {/* Quick increment buttons */}
                    <div className="flex items-center justify-between gap-3 pt-1">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Configure Stock</span>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => triggerMockStockChange(p.id, Math.max(0, p.stock - 5))}
                          className="px-2.5 h-7 text-[10px] font-bold border border-gray-200 hover:bg-gray-100 rounded-lg text-gray-600 transition"
                        >
                          Deduct 5
                        </button>
                        <button 
                          onClick={() => triggerMockStockChange(p.id, p.stock + 5)}
                          className="px-2.5 h-7 text-[10px] font-bold bg-[#F5F1EA] hover:bg-gray-100 rounded-lg border border-gray-200 text-[#2E2E2E] transition"
                        >
                          Add 5
                        </button>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 5: ANALYTICS METRICS */}
        {activeTab === 'analytics' && (
          <div className="space-y-6 text-left">
            <div>
              <h3 className="text-base font-black text-gray-900 tracking-tight">Store Performance Reports</h3>
              <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Simulated analytics breakdown of consumer traffic & conversions</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm space-y-4">
                <h4 className="text-xs font-black text-gray-900 uppercase tracking-wide">Category Wise Conversion</h4>
                <div className="space-y-3">
                  {[
                    { label: 'Organic Greens & Produce', value: 78, color: 'bg-emerald-500' },
                    { label: 'Bakery & Sweets', value: 62, color: 'bg-amber-500' },
                    { label: 'Dairy & Eggs', value: 45, color: 'bg-blue-500' },
                    { label: 'Snacks & Munchies', value: 34, color: 'bg-indigo-500' }
                  ].map(cat => (
                    <div key={cat.label} className="space-y-1">
                      <div className="flex justify-between items-center text-[10px] font-bold text-gray-500 uppercase">
                        <span>{cat.label}</span>
                        <span>{cat.value}% conversion</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${cat.color}`} style={{ width: `${cat.value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm space-y-4">
                <h4 className="text-xs font-black text-gray-900 uppercase tracking-wide">Peak Delivery Hours Traffic</h4>
                <div className="space-y-3">
                  {[
                    { hr: '08:00 AM - 11:00 AM (Breakfast Rush)', rate: 90, traffic: 'Critical Volume' },
                    { hr: '12:00 PM - 03:00 PM (Lunch Hours)', rate: 55, traffic: 'Moderate' },
                    { hr: '05:00 PM - 09:00 PM (Dinner & Flash)', rate: 95, traffic: 'Critical Volume' }
                  ].map(slot => (
                    <div key={slot.hr} className="p-3 bg-gray-50 rounded-2xl border border-gray-100 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-bold text-gray-700 block">{slot.hr}</span>
                        <span className="text-[9px] text-gray-400 mt-0.5 block font-medium">{slot.traffic}</span>
                      </div>
                      <span className="text-xs font-black text-emerald-600">★ {slot.rate}% load</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB 6: RIDER MAPS */}
        {activeTab === 'routes' && (
          <div className="space-y-4 text-left">
            <div>
              <h3 className="text-base font-black text-gray-900 tracking-tight">Fulfillment Dispatch Routing</h3>
              <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Track active pickup daisy-chains currently connected with your store shelf</p>
            </div>
            
            <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm">
              <FulfillmentVisualizer />
            </div>
          </div>
        )}

      </main>

    </div>
  );
}
