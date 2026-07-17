/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { Store, CartItem } from '../types';
import { MapPin, Navigation, Sparkles, Check, ChevronDown, ChevronUp, Bike, Zap, Landmark } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FulfillmentVisualizerProps {
  customItems?: CartItem[]; // Optional items list, otherwise defaults to current Cart
  isOrderHistory?: boolean; // Changes context spacing
  interactive?: boolean; // Toggles zoom effects
}

export default function FulfillmentVisualizer({ 
  customItems, 
  isOrderHistory = false,
  interactive = true
}: FulfillmentVisualizerProps) {
  const { cart, stores, deliveryAddress } = useMarketplace();
  const [isExpanded, setIsExpanded] = useState(true);
  const [activeStep, setActiveStep] = useState<number>(0);

  // Determine which items to visualize
  const itemsToMap = customItems || cart;
  
  if (itemsToMap.length === 0) return null;

  // Group items by storeId
  const storeGroupMap: { [storeId: string]: CartItem[] } = {};
  itemsToMap.forEach(item => {
    if (!storeGroupMap[item.storeId]) {
      storeGroupMap[item.storeId] = [];
    }
    storeGroupMap[item.storeId].push(item);
  });

  // Map stores with distances
  const associatedStoreIds = Object.keys(storeGroupMap);
  const associatedStores = stores.filter(s => associatedStoreIds.includes(s.id));
  
  // Sort stores by distance to create an "optimized pickup sequence"
  const pickupSequence = [...associatedStores].sort((a, b) => a.distance - b.distance);

  // Map coordinates (X, Y range from 0 to 100 on virtual canvas)
  // Customer Home is anchored near the center
  const homeCoord = { x: 50, y: 50 };

  // Generate connection path points for SVG (Pickup Store 1 -> Store 2 -> Home)
  const generatePathD = () => {
    if (pickupSequence.length === 0) return '';
    let d = `M ${pickupSequence[0].location.x} ${pickupSequence[0].location.y}`;
    for (let i = 1; i < pickupSequence.length; i++) {
      d += ` L ${pickupSequence[i].location.x} ${pickupSequence[i].location.y}`;
    }
    d += ` L ${homeCoord.x} ${homeCoord.y}`;
    return d;
  };

  return (
    <div className="w-full bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
      
      {/* HEADER SECTION */}
      <div 
        onClick={() => setIsExpanded(!isExpanded)}
        className="p-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white flex items-center justify-between cursor-pointer select-none"
      >
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-white/20 rounded-lg">
            <Sparkles className="w-4.5 h-4.5 text-yellow-300 animate-pulse" />
          </div>
          <div>
            <h4 className="text-sm font-black tracking-tight flex items-center gap-1.5">
              Smart Fulfillment Architecture
            </h4>
            <p className="text-[10px] text-emerald-100 font-semibold">
              Unified dispatch sequence optimized for speed & lowest carbon footprint.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-black uppercase bg-emerald-500/50 px-2 py-0.5 rounded-lg border border-white/10 hidden sm:block">
            {associatedStoreIds.length} Stores Aggregated
          </span>
          {isExpanded ? <ChevronUp className="w-4.5 h-4.5" /> : <ChevronDown className="w-4.5 h-4.5" />}
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            
            {/* INLINE MAP PREVIEW (SVG CONTAINER) */}
            <div className="relative bg-slate-900 h-56 w-full flex items-center justify-center p-4 overflow-hidden border-b border-gray-50">
              
              {/* STYLISH DIGITAL HUD MAP GRID */}
              <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
              <div className="absolute top-4 left-4 text-[10px] font-mono font-bold text-gray-500 tracking-wider">
                VIRTUAL MAP DISPATCH HUD
              </div>

              {/* RENDER CUSTOM MAP PATH */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <defs>
                  <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f59e0b" />
                    <stop offset="50%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>

                {/* Dashed connecting routes */}
                {pickupSequence.length > 0 && (
                  <motion.path 
                    d={generatePathD()}
                    fill="none"
                    stroke="url(#routeGradient)"
                    strokeWidth="3"
                    strokeDasharray="6, 6"
                    initial={{ strokeDashoffset: 100 }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{ repeat: Infinity, duration: 15, ease: 'linear' }}
                  />
                )}
              </svg>

              {/* MAP SENSORS / NODES */}
              
              {/* CUSTOMER HOME PIN */}
              <div 
                style={{ left: `${homeCoord.x}%`, top: `${homeCoord.y}%` }}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center"
              >
                <div className="flex items-center justify-center w-8 h-8 bg-blue-500 border-2 border-white rounded-full text-white shadow-lg shadow-blue-500/40">
                  <MapPin className="w-4 h-4 fill-current" />
                </div>
                <span className="mt-1 px-1.5 py-0.5 text-[9px] font-black text-white bg-blue-600 rounded-md shadow uppercase tracking-wider">
                  Home
                </span>
              </div>

              {/* STORE PINS */}
              {pickupSequence.map((store, idx) => {
                const isActive = activeStep === idx;
                return (
                  <div 
                    key={store.id}
                    style={{ left: `${store.location.x}%`, top: `${store.location.y}%` }}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center"
                    onMouseEnter={() => setActiveStep(idx)}
                  >
                    <motion.div 
                      className={`flex items-center justify-center w-8 h-8 rounded-full text-sm shadow-lg border-2 border-white transition-all cursor-pointer ${isActive ? 'bg-amber-500 scale-125 text-white shadow-amber-500/40' : 'bg-gray-800 text-white'}`}
                      animate={isActive ? { scale: [1, 1.15, 1] } : {}}
                      transition={{ repeat: Infinity, duration: 2, repeatDelay: 1 }}
                    >
                      <span>{store.logo}</span>
                    </motion.div>
                    <span className="mt-1 px-1.5 py-0.5 text-[8px] font-bold text-gray-900 bg-white rounded-md shadow truncate max-w-[80px]">
                      {store.name.split(' ')[0]}
                    </span>
                  </div>
                );
              })}

              {/* MOVING RIDER SIMULATION */}
              {pickupSequence.length > 0 && (
                <motion.div 
                  className="absolute z-30 w-7 h-7 bg-emerald-500 rounded-full border-2 border-white shadow-md flex items-center justify-center text-white text-xs"
                  animate={{
                    left: [
                      `${pickupSequence[0].location.x}%`,
                      ...(pickupSequence[1] ? [`${pickupSequence[1].location.x}%`] : []),
                      `${homeCoord.x}%`,
                      `${pickupSequence[0].location.x}%`
                    ],
                    top: [
                      `${pickupSequence[0].location.y}%`,
                      ...(pickupSequence[1] ? [`${pickupSequence[1].location.y}%`] : []),
                      `${homeCoord.y}%`,
                      `${pickupSequence[0].location.y}%`
                    ]
                  }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                >
                  <Bike className="w-3.5 h-3.5" />
                </motion.div>
              )}
            </div>

            {/* ROUTING CARDS LIST */}
            <div className="p-4 space-y-4">
              
              {/* EXPLANATORY ANNOUNCEMENT */}
              <div className="flex items-start gap-2 p-3 bg-emerald-50/50 rounded-2xl border border-emerald-100 text-xs">
                <Zap className="w-5 h-5 text-emerald-600 mt-0.5 shrink-0" />
                <div>
                  <span className="font-extrabold text-emerald-800 block">Unified Dispatch Model Active</span>
                  <span className="text-gray-500 leading-normal font-medium">
                    You have selected products across multiple store shelves. Instead of creating distinct deliveries (which would cost you extra delivery fees), our unified dispatch routes a single rider through a daisy-chain pickup loop.
                  </span>
                </div>
              </div>

              {/* ORDER FULFILLMENT TIMELINE SEQUENCES */}
              <div className="space-y-3">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">
                  Optimized Delivery Route Map
                </label>
                
                {pickupSequence.map((store, idx) => {
                  const storeItems = storeGroupMap[store.id] || [];
                  const isCurrent = activeStep === idx;

                  return (
                    <div 
                      key={store.id}
                      onClick={() => setActiveStep(idx)}
                      className={`p-3.5 rounded-2xl border transition cursor-pointer ${isCurrent ? 'border-amber-400 bg-amber-50/10' : 'border-gray-100 bg-white hover:bg-gray-50'}`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3">
                          <span className="w-7 h-7 bg-amber-100 rounded-lg text-sm flex items-center justify-center font-bold">
                            {idx + 1}
                          </span>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <h5 className="text-xs font-black text-gray-900">{store.name}</h5>
                              <span className="text-[10px] text-gray-400">({store.distance}km away)</span>
                            </div>
                            
                            {/* STORE ITEMS BEING PICKED UP */}
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {storeItems.map(item => (
                                <span 
                                  key={item.product.id}
                                  className="px-2 py-0.5 bg-gray-50 border border-gray-100 rounded-lg text-[10px] font-semibold text-gray-600 flex items-center gap-1"
                                >
                                  <span>{item.product.name}</span>
                                  <span className="text-gray-400 font-bold">x{item.quantity}</span>
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                        <span className="text-[10px] font-black text-amber-600 uppercase bg-amber-50 px-2 py-0.5 rounded-md self-start">
                          Pickup
                        </span>
                      </div>
                    </div>
                  );
                })}

                {/* DESTINATION DOCK */}
                <div 
                  className="p-3.5 rounded-2xl border border-dashed border-blue-200 bg-blue-50/10 flex items-start justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <span className="w-7 h-7 bg-blue-100 text-blue-600 rounded-lg text-xs flex items-center justify-center font-black">
                      ✓
                    </span>
                    <div>
                      <h5 className="text-xs font-black text-gray-900 flex items-center gap-1.5">
                        Your Dropoff Destination
                      </h5>
                      <p className="text-[11px] text-gray-500 font-medium leading-relaxed mt-0.5">
                        {deliveryAddress}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-black text-blue-600 uppercase bg-blue-50 px-2 py-0.5 rounded-md">
                    Drop-off
                  </span>
                </div>

              </div>

            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
