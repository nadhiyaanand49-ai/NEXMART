/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { Clock, Bike, CheckCircle, Package, User, Phone, MapPin, Sparkles, Navigation, Info } from 'lucide-react';
import { motion } from 'motion/react';
import FulfillmentVisualizer from './FulfillmentVisualizer';

export default function OrderTrackingView() {
  const { orders, activeOrderId, setPage } = useMarketplace();

  // Find active tracking order
  const order = orders.find(o => o.id === activeOrderId) || orders[0];

  if (!order) {
    return (
      <div className="px-4 py-16 text-center max-w-md mx-auto" id="no-active-orders">
        <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mx-auto mb-4">
          <Package className="w-8 h-8" />
        </div>
        <h3 className="text-base font-black text-gray-900">No Active Shipments</h3>
        <p className="text-xs text-gray-400 mt-1.5 leading-relaxed">
          You don't have any orders currently out for delivery. Check your order history to view past fulfillments.
        </p>
        <button 
          onClick={() => setPage('home')}
          className="mt-6 px-6 py-2.5 text-xs font-black text-white bg-emerald-600 rounded-xl hover:bg-emerald-700 transition"
        >
          Explore Store Offerings
        </button>
      </div>
    );
  }

  // Map timeline steps to layout indexes
  const steps = [
    { key: 'placed', label: 'Order Placed', desc: 'Secure payment confirmed.' },
    { key: 'accepted', label: 'Stores Accepted', desc: 'All local stores approved items.' },
    { key: 'preparing', label: 'Items Preparing', desc: 'Sellers are packing fresh stock.' },
    { key: 'ready_for_pickup', label: 'Ready for Pickup', desc: 'Our rider has reached store docks.' },
    { key: 'out_for_delivery', label: 'Out for Delivery', desc: 'Rider is making the optimized run!' },
    { key: 'delivered', label: 'Delivered 🏡', desc: 'Dropped off safely. Enjoy your haul!' }
  ];

  // Helper to determine step status
  const getStepStatus = (stepKey: string) => {
    const orderStatuses = ['placed', 'accepted', 'preparing', 'ready_for_pickup', 'out_for_delivery', 'delivered'];
    const currentIdx = orderStatuses.indexOf(order.status);
    const stepIdx = orderStatuses.indexOf(stepKey);

    if (stepIdx < currentIdx) return 'completed';
    if (stepIdx === currentIdx) return 'active';
    return 'pending';
  };

  return (
    <div className="px-4 py-6 mx-auto max-w-3xl space-y-6" id="order-tracking-page">
      
      {/* TIMELINE BILLING CARD */}
      <div className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white rounded-3xl p-5 shadow-lg shadow-emerald-700/10 flex justify-between items-center">
        <div>
          <span className="text-[9px] font-black tracking-widest uppercase bg-white/20 px-2 py-0.5 rounded-lg border border-white/10">
            Order Under Unified Transit
          </span>
          <h2 className="text-xl font-black mt-2 leading-none">Arriving in {order.status === 'delivered' ? 'Delivered' : order.estimatedArrival}</h2>
          <p className="text-[11px] text-emerald-100 font-semibold mt-1.5">
            ID: {order.id} • Assigned Rider: {order.deliveryPartner?.name || 'Assigned'}
          </p>
        </div>
        <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center animate-bounce">
          <Bike className="w-6 h-6" />
        </div>
      </div>

      {/* RIDER INFORMATION */}
      {order.deliveryPartner && (
        <div className="bg-white border border-gray-100 rounded-3xl p-4 flex justify-between items-center shadow-sm">
          <div className="flex items-center gap-3">
            <img 
              src={order.deliveryPartner.avatar} 
              alt={order.deliveryPartner.name}
              className="w-12 h-12 rounded-2xl object-cover border border-emerald-100 shadow-inner shrink-0"
            />
            <div>
              <div className="text-[10px] font-black text-emerald-600 uppercase tracking-wide leading-none">Your Fulfillments Captain</div>
              <h4 className="text-sm font-black text-gray-900 mt-1">{order.deliveryPartner.name}</h4>
              <span className="text-[10px] text-gray-400 font-bold flex items-center gap-1 mt-0.5">
                ★ {order.deliveryPartner.rating} Rating • Verified Professional
              </span>
            </div>
          </div>
          <a 
            href={`tel:${order.deliveryPartner.phone}`}
            className="flex items-center justify-center w-10 h-10 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 rounded-xl transition shadow-sm border border-emerald-100"
          >
            <Phone className="w-4.5 h-4.5" />
          </a>
        </div>
      )}

      {/* SMART MULTI-SHOP FULFILLMENT VISUALIZER */}
      <div className="space-y-2">
        <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">Fulfillment Pathing</label>
        <FulfillmentVisualizer customItems={order.items} />
      </div>

      {/* INDEPENDENT STORE PREPARATION STATUSES */}
      <div className="bg-white border border-gray-100 rounded-3xl p-5 space-y-4 shadow-sm">
        <div className="flex items-start gap-1.5 pb-2.5 border-b border-gray-50">
          <Sparkles className="w-4.5 h-4.5 text-emerald-500 mt-0.5 shrink-0" />
          <div>
            <h3 className="text-xs font-black text-gray-900 uppercase tracking-wide">Independent Store Packing States</h3>
            <p className="text-[10px] text-gray-400 font-semibold leading-normal">
              Even though you placed a single order, your items are being pulled from multiple local store counters. Track their progress below:
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {Object.keys(order.storeProgress).map(storeId => {
            const sp = order.storeProgress[storeId];
            return (
              <div 
                key={storeId}
                className="p-3.5 bg-gray-50 border border-gray-100 rounded-2xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-black text-gray-900 truncate max-w-[150px]">{sp.storeName}</span>
                    <span className={`text-[9px] font-black px-1.5 py-0.5 rounded ${sp.status === 'ready' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                      {sp.status === 'ready' ? 'Packed' : 'Preparing'}
                    </span>
                  </div>
                  <div className="space-y-1">
                    {sp.items.map((it, idx) => (
                      <div key={idx} className="flex justify-between items-center text-[10px] text-gray-500 font-semibold">
                        <span className="truncate">{it.name}</span>
                        <span>x{it.qty}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mt-4 space-y-1">
                  <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ${sp.status === 'ready' ? 'w-full bg-emerald-500' : 'w-1/2 bg-amber-500'}`} 
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* COHESIVE ORDER TIMELINE */}
      <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm space-y-4">
        <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">Unified Order Status Timeline</label>
        
        <div className="space-y-5 relative pl-4 border-l border-gray-100 ml-2">
          {steps.map((step) => {
            const status = getStepStatus(step.key);
            return (
              <div key={step.key} className="relative flex items-start gap-4">
                
                {/* TIMELINE POINT */}
                <div className="absolute -left-6.5 top-0.5 z-10">
                  {status === 'completed' ? (
                    <div className="w-5 h-5 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-md">
                      <CheckCircle className="w-3.5 h-3.5" />
                    </div>
                  ) : status === 'active' ? (
                    <div className="w-5 h-5 bg-emerald-600 text-white rounded-full flex items-center justify-center ring-4 ring-emerald-500/10 shadow-md">
                      <div className="w-2 h-2 bg-white rounded-full animate-ping" />
                    </div>
                  ) : (
                    <div className="w-5 h-5 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-300 shadow-sm" />
                  )}
                </div>

                {/* STEP DETAILS */}
                <div className="overflow-hidden">
                  <h4 className={`text-xs font-black ${status === 'pending' ? 'text-gray-400 font-semibold' : 'text-gray-900'}`}>
                    {step.label}
                  </h4>
                  <p className="text-[11px] text-gray-500 font-medium leading-relaxed mt-0.5">
                    {step.desc}
                  </p>
                </div>

              </div>
            );
          })}
        </div>
      </div>

      {/* CANCEL/CONTINUE DUAL */}
      <div className="flex gap-4">
        <button 
          onClick={() => setPage('home')}
          className="flex-1 h-12 bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-700 font-bold rounded-2xl text-xs flex items-center justify-center transition active:scale-95"
        >
          Return to Marketplace
        </button>
        
        <button 
          onClick={() => setPage('history')}
          className="flex-1 h-12 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-2xl text-xs shadow-md shadow-emerald-600/10 flex items-center justify-center transition active:scale-95"
        >
          My Order History
        </button>
      </div>

    </div>
  );
}
