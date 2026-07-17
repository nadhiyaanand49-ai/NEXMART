/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Product, formatPrice } from '../types';
import { useMarketplace } from '../context/MarketplaceContext';
import { Heart, Star, ShoppingBag, Plus, Minus, AlertCircle, Clock } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const {
    cart,
    wishlist,
    addToCart,
    updateCartQuantity,
    toggleWishlist,
    setPage,
    setActiveProductId,
    startFlashSaleReservation
  } = useMarketplace();

  const isFavorited = wishlist.includes(product.id);
  const cartItem = cart.find(item => item.product.id === product.id);
  const quantityInCart = cartItem ? cartItem.quantity : 0;

  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : 0;

  const handleCardClick = () => {
    setActiveProductId(product.id);
    setPage('product-details');
  };

  const handleAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.isFlashSale) {
      // Flash sale products use the Reservation Engine
      startFlashSaleReservation(product);
    } else if (product.stock > 0) {
      addToCart(product, 1);
    }
  };

  const handleIncrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.stock > quantityInCart) {
      updateCartQuantity(product.id, quantityInCart + 1);
    }
  };

  const handleDecrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    updateCartQuantity(product.id, quantityInCart - 1);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      whileHover={{ y: -6, boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.05), 0 8px 10px -6px rgb(0 0 0 / 0.05)' }}
      className="group relative flex flex-col w-full bg-white border border-gray-100 rounded-3xl overflow-hidden cursor-pointer transition-all duration-300"
      onClick={handleCardClick}
    >
      
      {/* BADGES & WISHLIST BUTTON */}
      <div className="absolute top-3 left-3 right-3 z-10 flex justify-between items-start">
        <div className="flex flex-col gap-1">
          {product.isFlashSale && (
            <span className="px-2.5 py-1 text-[9px] font-black tracking-wider text-white bg-red-500 rounded-lg shadow-sm shadow-red-500/20 uppercase animate-pulse">
              ⚡ Flash Sale
            </span>
          )}
          {discountPercent > 0 && (
            <span className="px-2 py-0.5 text-[9px] font-extrabold text-white bg-emerald-500 rounded-lg shadow-sm shadow-emerald-500/10">
              {discountPercent}% OFF
            </span>
          )}
          {product.isBackInStock && !product.isFlashSale && (
            <span className="px-2 py-0.5 text-[9px] font-extrabold text-white bg-blue-500 rounded-lg shadow-sm">
              Restocked ⚡
            </span>
          )}
        </div>
        
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`p-1.5 rounded-xl border backdrop-blur-md shadow-sm transition active:scale-90 ${isFavorited ? 'bg-red-50 border-red-200 text-red-500' : 'bg-white/80 border-gray-100 text-gray-400 hover:text-red-400'}`}
        >
          <Heart className="w-4 h-4 fill-current" />
        </button>
      </div>

      {/* IMAGE CONTAINER */}
      <div className="relative aspect-square w-full bg-gray-50 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        
        {/* SHADOW BASE FOR TEXT OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {/* ESTIMATED TIME PIN */}
        <div className="absolute bottom-2 left-2 flex items-center gap-1 px-2 py-0.5 text-[9px] font-bold text-gray-800 bg-white/90 backdrop-blur-sm rounded-lg border border-gray-100 shadow-sm">
          <Clock className="w-3 h-3 text-emerald-500" />
          <span>{product.distance <= 1 ? '10 mins' : '15 mins'}</span>
        </div>
      </div>

      {/* CARD BODY */}
      <div className="flex flex-col flex-grow p-3.5">
        
        {/* STORE INFO */}
        <div className="flex items-center gap-1.5 mb-1.5">
          <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md truncate max-w-[120px]">
            {product.storeName}
          </span>
          <span className="text-gray-300 text-xs">•</span>
          <span className="text-[10px] text-gray-400 font-semibold">{product.distance}km</span>
          <span className="text-gray-300 text-xs">•</span>
          <div className="flex items-center gap-0.5 text-[10px] font-bold text-amber-500">
            <Star className="w-3 h-3 fill-current" />
            <span>{product.rating}</span>
          </div>
        </div>

        {/* TITLE & WEIGHT */}
        <h4 className="text-sm font-black text-gray-900 group-hover:text-emerald-600 line-clamp-1 transition-colors leading-tight">
          {product.name}
        </h4>
        <span className="text-[11px] text-gray-400 font-medium mt-0.5 mb-3.5 block">{product.unit}</span>

        {/* FOOTER: STOCK, PRICE, & ACTIONS */}
        <div className="mt-auto space-y-3">
          
          {/* STOCK AVAILABILITY INDICATOR */}
          <div>
            {product.stock <= 0 ? (
              <div className="flex items-center gap-1 text-[10px] font-bold text-red-500 bg-red-50 px-2 py-1 rounded-lg">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>Sold Out (Join waiting queue)</span>
              </div>
            ) : product.stock <= 2 ? (
              <div className="flex items-center gap-1 text-[10px] font-bold text-red-600 bg-red-50 px-2 py-1 rounded-lg">
                <AlertCircle className="w-3.5 h-3.5 animate-pulse" />
                <span>Only {product.stock} left (Highly Reserved!)</span>
              </div>
            ) : (
              <div className="flex items-center gap-1 text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                <span>In Stock & Ready</span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-1">
            
            {/* PRICING */}
            <div className="flex flex-col">
              {product.originalPrice && (
                <span className="text-[11px] text-gray-400 line-through leading-none">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
              <span className="text-base font-black text-gray-900 mt-0.5 leading-none">
                {formatPrice(product.price)}
              </span>
            </div>

            {/* ACTION BUTTON / COUNT SELECTOR */}
            <div>
              {product.stock <= 0 ? (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(product, 1); // Triggers waiting queue
                  }}
                  className="px-3 h-8 text-[11px] font-bold text-white bg-gray-800 rounded-xl hover:bg-gray-900 transition flex items-center gap-1"
                >
                  Join Queue
                </button>
              ) : quantityInCart > 0 ? (
                <div className="flex items-center bg-emerald-600 text-white rounded-xl h-8 px-1 shadow-md shadow-emerald-600/10" onClick={(e) => e.stopPropagation()}>
                  <button 
                    onClick={handleDecrement}
                    className="flex items-center justify-center w-7 h-7 hover:bg-white/10 rounded-lg transition"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-7 text-center text-xs font-black select-none">
                    {quantityInCart}
                  </span>
                  <button 
                    onClick={handleIncrement}
                    disabled={product.stock <= quantityInCart}
                    className="flex items-center justify-center w-7 h-7 hover:bg-white/10 rounded-lg transition disabled:opacity-40"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleAddClick}
                  className={`px-4.5 h-8 text-xs font-black rounded-xl border shadow-sm transition duration-200 active:scale-95 flex items-center gap-1.5 ${product.isFlashSale ? 'bg-gradient-to-r from-red-500 to-amber-500 border-red-500 text-white hover:brightness-110 shadow-red-500/10' : 'bg-white border-emerald-200 text-emerald-600 hover:bg-emerald-50 hover:border-emerald-300'}`}
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>{product.isFlashSale ? 'SECURE' : 'ADD'}</span>
                </button>
              )}
            </div>

          </div>
        </div>

      </div>
    </motion.div>
  );
}
