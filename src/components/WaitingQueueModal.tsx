/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { Users, AlertTriangle, ArrowRight, Hourglass, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { formatPrice } from '../types';

export default function WaitingQueueModal() {
  const { 
    waitingQueueActive, 
    waitingQueueProduct, 
    waitingQueuePosition, 
    leaveWaitingQueue 
  } = useMarketplace();

  if (!waitingQueueActive || !waitingQueueProduct) return null;

  const totalPositionsInSim = 10;
  const progressPercent = Math.max(0, Math.min(100, ((totalPositionsInSim - waitingQueuePosition) / totalPositionsInSim) * 100));

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
        
        <motion.div 
          initial={{ scale: 0.9, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 30 }}
          className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-amber-100 overflow-hidden"
          id="waiting-queue-modal"
        >
          {/* URGENT TOP HEADER */}
          <div className="p-5 bg-gradient-to-r from-amber-500 to-red-500 text-white text-center relative">
            <div className="absolute top-4 right-4">
              <button 
                onClick={leaveWaitingQueue}
                className="text-white/80 hover:text-white bg-white/10 p-1.5 rounded-full transition"
                title="Leave Queue"
              >
                ✕
              </button>
            </div>
            
            <div className="mx-auto flex items-center justify-center w-12 h-12 bg-white/20 rounded-full mb-3 text-white">
              <Users className="w-6 h-6 animate-pulse" />
            </div>
            <h3 className="text-base font-black tracking-tight uppercase">High Demand Waiting Queue</h3>
            <p className="text-[10px] text-amber-50 font-bold mt-1 uppercase tracking-wider">
              Live Stock Reservation Queue
            </p>
          </div>

          {/* QUEUE DETAILS */}
          <div className="p-6 text-center space-y-6">
            
            <div className="space-y-1">
              <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Your Position</span>
              <div className="flex items-baseline justify-center gap-1.5">
                <span className="text-5xl font-black text-red-500 tracking-tighter animate-bounce">
                  #{waitingQueuePosition}
                </span>
                <span className="text-xs font-bold text-gray-500">in queue</span>
              </div>
            </div>

            {/* PROGRESS VISUAL */}
            <div className="space-y-2">
              <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden p-0.5 border border-gray-50">
                <motion.div 
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 to-red-500"
                  initial={{ width: '10%' }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>
              <div className="flex justify-between items-center text-[10px] font-bold text-gray-400 uppercase">
                <span>Joined</span>
                <span>Checkout Slot</span>
              </div>
            </div>

            {/* ITEM METADATA */}
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 text-left">
              <img 
                src={waitingQueueProduct.image} 
                alt={waitingQueueProduct.name}
                className="w-12 h-12 object-cover rounded-xl border border-gray-100 shrink-0"
              />
              <div className="overflow-hidden">
                <h4 className="text-xs font-black text-gray-900 truncate">{waitingQueueProduct.name}</h4>
                <div className="flex items-center gap-1 text-[10px] font-semibold text-gray-400 mt-0.5">
                  <span>{waitingQueueProduct.storeName}</span>
                  <span>•</span>
                  <span>{formatPrice(waitingQueueProduct.price)}</span>
                </div>
              </div>
            </div>

            {/* QUEUE FLUID ALERTS */}
            <div className="p-3.5 bg-red-50 rounded-2xl border border-red-100/50 flex gap-2.5 text-left text-[11px] leading-relaxed text-red-800 font-medium">
              <Hourglass className="w-5 h-5 text-red-500 mt-0.5 shrink-0 animate-spin" />
              <div>
                <span className="font-extrabold block">Estimated Wait: ~{(waitingQueuePosition * 4)} seconds</span>
                <span>
                  Another customer is completing their checkout. If their reservation timer expires or they cancel, stock shifts directly to you. Do NOT close this tab!
                </span>
              </div>
            </div>

            {/* ACTION FOOTER */}
            <div className="pt-2 flex gap-3">
              <button 
                onClick={leaveWaitingQueue}
                className="flex-1 h-11 border border-gray-200 hover:bg-gray-50 rounded-2xl text-xs font-bold text-gray-500 flex items-center justify-center gap-1.5 transition active:scale-95"
              >
                <XCircle className="w-4 h-4" /> Leave Queue
              </button>
            </div>

          </div>

        </motion.div>

      </div>
    </AnimatePresence>
  );
}
