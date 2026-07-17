/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { ShieldCheck, AlertTriangle, CreditCard, RefreshCw, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { formatPrice } from '../types';

export default function ReservationModal() {
  const { 
    reservationActive, 
    reservationTimer, 
    reservationProduct, 
    cancelFlashSaleReservation, 
    completeFlashSalePurchase 
  } = useMarketplace();

  if (!reservationActive || !reservationProduct) return null;

  // Percentage for timer circle
  const progressPercent = (reservationTimer / 30) * 100;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
        
        <motion.div 
          initial={{ scale: 0.9, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 30 }}
          className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-red-100 overflow-hidden"
          id="reservation-timer-panel"
        >
          {/* SECURE FLASH HEADER */}
          <div className="p-5 bg-gradient-to-r from-red-600 to-amber-500 text-white text-center">
            <div className="mx-auto flex items-center justify-center w-11 h-11 bg-white/20 rounded-full mb-2.5 text-white">
              <ShieldCheck className="w-5.5 h-5.5 animate-pulse" />
            </div>
            <h3 className="text-sm font-black tracking-wider uppercase flex items-center justify-center gap-1.5">
              ⚡ Exclusive Stock Reserved
            </h3>
            <p className="text-[10px] text-red-100 font-bold mt-0.5">
              Secure checkout within 30 seconds before release!
            </p>
          </div>

          {/* TIMER CONTENT */}
          <div className="p-6 text-center space-y-6">
            
            {/* CIRCULAR TIMER GRAPHIC */}
            <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
              <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                <circle 
                  cx="56" 
                  cy="56" 
                  r="48" 
                  className="stroke-gray-100 fill-none" 
                  strokeWidth="8"
                />
                <motion.circle 
                  cx="56" 
                  cy="56" 
                  r="48" 
                  className="stroke-red-500 fill-none" 
                  strokeWidth="8"
                  strokeDasharray="301.6"
                  animate={{ strokeDashoffset: 301.6 - (301.6 * progressPercent) / 100 }}
                  transition={{ duration: 1, ease: 'linear' }}
                />
              </svg>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-black text-red-600 font-mono tracking-tighter">
                  {reservationTimer}s
                </span>
                <span className="text-[9px] text-gray-400 font-extrabold uppercase">Expires In</span>
              </div>
            </div>

            {/* RESERVED PRODUCT CARD */}
            <div className="flex items-center gap-3 p-3 bg-red-50/50 rounded-2xl border border-red-100 text-left">
              <img 
                src={reservationProduct.image} 
                alt={reservationProduct.name}
                className="w-12 h-12 object-cover rounded-xl border border-red-100 shrink-0"
              />
              <div className="overflow-hidden">
                <h4 className="text-xs font-black text-gray-900 truncate">{reservationProduct.name}</h4>
                <div className="flex items-center gap-1.5 text-[10px] font-semibold text-gray-400 mt-0.5">
                  <span className="text-red-500 font-bold">{reservationProduct.unit}</span>
                  <span>•</span>
                  <span>{reservationProduct.storeName}</span>
                </div>
              </div>
              <div className="text-right shrink-0 ml-auto">
                <span className="text-xs text-gray-400 line-through block font-medium">
                  {reservationProduct.originalPrice ? formatPrice(reservationProduct.originalPrice) : ''}
                </span>
                <span className="text-sm font-black text-red-600">
                  {formatPrice(reservationProduct.price)}
                </span>
              </div>
            </div>

            {/* DUAL ACTION BUTTONS */}
            <div className="space-y-2.5 pt-2">
              <button 
                onClick={completeFlashSalePurchase}
                className="w-full h-11 bg-red-600 hover:bg-red-700 text-white font-black rounded-xl text-xs shadow-md shadow-red-600/20 flex items-center justify-center gap-1.5 transition duration-200 active:scale-95"
              >
                <CreditCard className="w-4 h-4" /> PAY & SECURE PRODUCT NOW
              </button>
              
              <button 
                onClick={cancelFlashSaleReservation}
                className="w-full h-10 border border-gray-200 hover:bg-gray-50 text-gray-400 hover:text-gray-600 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition active:scale-95"
              >
                <XCircle className="w-4 h-4" /> Cancel Reservation (Release stock)
              </button>
            </div>

            {/* SECURITY LOG */}
            <div className="flex items-center justify-center gap-1.5 text-[9px] font-semibold text-gray-400 uppercase tracking-wider">
              <RefreshCw className="w-3 h-3 text-emerald-500 animate-spin" />
              <span>Real-time database lease active</span>
            </div>

          </div>

        </motion.div>

      </div>
    </AnimatePresence>
  );
}
