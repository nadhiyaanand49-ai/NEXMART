/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { Home, Search, Heart, ShoppingBag, User, Briefcase } from 'lucide-react';

export default function BottomNav() {
  const { page, setPage, cart, wishlist } = useMarketplace();

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'search', label: 'Search', icon: Search },
    { id: 'wishlist', label: 'Wishlist', icon: Heart, badge: wishlist.length },
    { id: 'cart', label: 'Cart', icon: ShoppingBag, badge: cartCount },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'vendor-dashboard', label: 'Vendor', icon: Briefcase }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-100 shadow-lg md:hidden">
      <div className="flex justify-around items-center h-16 px-2">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = page === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setPage(item.id as any)}
              className="relative flex flex-col items-center justify-center flex-1 h-full py-1 text-center select-none"
            >
              <div className={`p-1 rounded-xl transition-all duration-200 ${isActive ? 'text-emerald-600 scale-110 font-bold' : 'text-gray-400'}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className={`text-[9px] mt-0.5 tracking-tight font-medium ${isActive ? 'text-emerald-600 font-bold' : 'text-gray-400'}`}>
                {item.label}
              </span>
              {item.badge !== undefined && item.badge > 0 ? (
                <span className="absolute top-2 right-4 min-w-4 h-4 px-1 text-[8px] font-black text-white bg-emerald-500 rounded-full flex items-center justify-center shadow">
                  {item.badge}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
