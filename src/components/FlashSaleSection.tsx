/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { Sparkles, Eye, Flame, Clock, Users, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { formatPrice } from '../types';

export default function FlashSaleSection() {
  const { products, startFlashSaleReservation } = useMarketplace();

  // Filter flash sale products
  const flashSaleItems = products.filter(p => p.isFlashSale);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}`;
  };

  if (flashSaleItems.length === 0) return null;

  return (
    <section className="py-6 px-4 bg-gradient-to-br from-red-50 via-amber-50 to-orange-50/30 rounded-3xl border border-red-100/50 my-6 shadow-inner relative overflow-hidden" id="flash-sale-wrapper">
      
      {/* BACKGROUND ACCENTS */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-amber-300/10 to-red-300/10 rounded-full blur-2xl -z-10" />
      <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-gradient-to-tr from-orange-400/10 to-transparent rounded-full blur-xl -z-10" />

      {/* HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-9 h-9 bg-red-500 rounded-xl text-white shadow-md shadow-red-500/20">
            <Flame className="w-5 h-5 animate-bounce" />
          </div>
          <div>
            <h2 className="text-lg font-black text-gray-900 tracking-tight flex items-center gap-1.5">
              CRITICAL FLASH SALE
              <span className="text-xs font-bold text-red-600 bg-red-100 px-2 py-0.5 rounded-full animate-pulse">
                LIVE
              </span>
            </h2>
            <p className="text-[11px] font-semibold text-gray-500">
              Guaranteed lowest price. Live stock reserved for 30s upon checkout click.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-xs font-bold text-red-600 animate-pulse bg-white px-3 py-1.5 rounded-full border border-red-100 shadow-sm">
          <Clock className="w-4 h-4 text-red-500 shrink-0" />
          <span>Hurry! Stock depletion is dynamic</span>
        </div>
      </div>

      {/* ITEMS ROW */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {flashSaleItems.map(product => {
          const discountPercent = product.originalPrice 
            ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
            : 0;

          const isSoldOut = product.stock <= 0;

          return (
            <motion.div 
              key={product.id}
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="bg-white border border-red-100 rounded-3xl p-4 shadow-sm hover:shadow-lg transition-all flex flex-col relative overflow-hidden group"
            >
              
              {/* CORNER BADGE */}
              <div className="absolute top-3 left-3 z-10 flex gap-1.5">
                <span className="px-2 py-0.5 text-[9px] font-black tracking-wider text-white bg-red-600 rounded-lg shadow-sm">
                  {discountPercent}% SAVED
                </span>
                <span className="px-2 py-0.5 text-[9px] font-bold text-gray-700 bg-amber-100 rounded-lg flex items-center gap-0.5">
                  <Flame className="w-3 h-3 text-red-500 fill-current" />
                  Hot
                </span>
              </div>

              {/* PRODUCT IMAGE & TIME COUNTDOWN */}
              <div className="relative aspect-video w-full bg-gray-50 rounded-2xl overflow-hidden mb-3">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* TIMING SHIELD */}
                <div className="absolute bottom-2 right-2 px-2.5 py-1 text-xs font-black text-white bg-black/80 backdrop-blur-md rounded-lg flex items-center gap-1.5 shadow-sm border border-white/10">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping" />
                  <span className="font-mono tracking-wider">
                    {product.flashSaleTimer && product.flashSaleTimer > 0 
                      ? formatTime(product.flashSaleTimer) 
                      : '00:00'}
                  </span>
                </div>

                {/* VIEWS OVERLAY */}
                {product.views && (
                  <div className="absolute bottom-2 left-2 px-2 py-0.5 text-[9px] font-bold text-white bg-gray-900/60 backdrop-blur-sm rounded-lg flex items-center gap-1">
                    <Eye className="w-3 h-3 text-emerald-400" />
                    <span>{product.views} looking</span>
                  </div>
                )}
              </div>

              {/* BODY DETAIL */}
              <div className="flex-1 flex flex-col">
                <div className="flex items-center justify-between text-[10px] font-bold text-gray-400 mb-1">
                  <span>{product.storeName}</span>
                  <span>{product.distance}km</span>
                </div>
                
                <h3 className="text-sm font-black text-gray-900 line-clamp-1">{product.name}</h3>
                <span className="text-[10px] text-gray-400 font-medium block mt-0.5">{product.unit}</span>

                {/* RESERVATION PROGRESS BAR */}
                <div className="my-3 space-y-1">
                  <div className="flex items-center justify-between text-[10px] font-bold">
                    <span className="text-gray-500">Reservation Meter</span>
                    <span className={product.stock <= 1 ? 'text-red-500' : 'text-amber-500'}>
                      {product.reservationProgress}% Reserved
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div 
                      className={`h-full rounded-full ${product.stock <= 1 ? 'bg-gradient-to-r from-red-500 to-orange-500' : 'bg-gradient-to-r from-amber-500 to-red-500'}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${product.reservationProgress || 70}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>

                {/* STOCK STATUS BLOCK */}
                <div className="mb-4">
                  {isSoldOut ? (
                    <div className="flex items-center justify-center p-2 rounded-xl bg-red-50 text-red-600 text-xs font-bold gap-1.5">
                      <Users className="w-4 h-4 animate-bounce" />
                      <span>Queue Active (Join now!)</span>
                    </div>
                  ) : (
                    <div className="flex justify-between items-center text-[10px] font-bold bg-amber-50/50 p-2 rounded-xl border border-amber-100 text-amber-800">
                      <span>Available Stock: {product.stock} units</span>
                      <span className="animate-pulse flex items-center gap-1 text-red-600 font-black">
                        <Flame className="w-3.5 h-3.5" /> Fast Depleting!
                      </span>
                    </div>
                  )}
                </div>

                {/* PRICING & CALL TO ACTION */}
                <div className="mt-auto flex items-center justify-between gap-2 pt-1 border-t border-gray-50">
                  <div className="flex flex-col">
                    <span className="text-xs text-gray-400 line-through leading-none">
                      {product.originalPrice ? formatPrice(product.originalPrice) : ''}
                    </span>
                    <span className="text-lg font-black text-gray-900 leading-tight">
                      {formatPrice(product.price)}
                    </span>
                  </div>
                  
                  <button
                    onClick={() => startFlashSaleReservation(product)}
                    className={`h-10 px-4 text-xs font-black rounded-xl transition duration-200 active:scale-95 flex items-center gap-1.5 shadow-md ${isSoldOut ? 'bg-gray-800 text-white hover:bg-gray-900 shadow-gray-800/10' : 'bg-gradient-to-r from-red-500 to-amber-500 hover:brightness-110 text-white shadow-red-500/20'}`}
                  >
                    <span>{isSoldOut ? 'JOIN QUEUE' : 'SECURE DEAL'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

            </motion.div>
          );
        })}
      </div>

    </section>
  );
}
