import React, { useState, useEffect, useRef } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ShoppingBag, Store as StoreIcon, Settings, Heart, HelpCircle, ArrowRight, CornerDownLeft, Sparkles } from 'lucide-react';
import { formatPrice } from '../types';

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const {
    products,
    stores,
    setPage,
    setActiveProductId,
    setActiveStoreId,
    setSearchQuery,
    page
  } = useMarketplace();

  // Handle keyboard shortcut (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setSelectedIndex(0);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  // Command palette navigation choices
  const navigationItems = [
    { name: 'Go to Home / Super Feed', icon: '🏠', page: 'home', shortcut: 'H' },
    { name: 'Global Produce Search Filter', icon: '🔍', page: 'search', shortcut: 'S' },
    { name: 'Review Shopping Cart', icon: '🛒', page: 'cart', shortcut: 'C' },
    { name: 'Switch to Vendor Admin Console', icon: '👨‍🌾', page: 'vendor-dashboard', shortcut: 'V' },
    { name: 'My Fulfillments History', icon: '📄', page: 'history', shortcut: 'Y' },
    { name: 'View Saved Wishlist Items', icon: '💖', page: 'wishlist', shortcut: 'W' },
    { name: 'My Profile Account', icon: '👤', page: 'profile', shortcut: 'P' },
  ];

  // Filter items based on query
  const filteredNav = navigationItems.filter(item =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  const filteredProducts = query ? products.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.category.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 5) : [];

  const filteredStores = query ? stores.filter(s =>
    s.name.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 3) : [];

  // Combine items to allow arrow navigation
  const allResults = [
    ...filteredNav.map(item => ({ type: 'nav', data: item })),
    ...filteredProducts.map(item => ({ type: 'product', data: item })),
    ...filteredStores.map(item => ({ type: 'store', data: item }))
  ];

  const handleSelect = (item: typeof allResults[0]) => {
    if (item.type === 'nav') {
      const nav = item.data as typeof navigationItems[0];
      setPage(nav.page as any);
    } else if (item.type === 'product') {
      const p = item.data as typeof products[0];
      setActiveProductId(p.id);
      setPage('product-details');
    } else if (item.type === 'store') {
      const s = item.data as typeof stores[0];
      setActiveStoreId(s.id);
      setPage('store-details');
    }
    setIsOpen(false);
  };

  // Keyboard navigation within the dropdown list
  const handleListKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % allResults.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + allResults.length) % allResults.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (allResults[selectedIndex]) {
        handleSelect(allResults[selectedIndex]);
      }
    }
  };

  return (
    <>
      {/* Search trigger float badge for desktop */}
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 hidden md:flex items-center gap-2 px-4 py-2.5 bg-[#C97B63] hover:bg-[#B26952] text-white border border-[#C97B63] rounded-2xl shadow-xl z-40 text-xs font-black transition duration-300"
      >
        <Search className="w-3.5 h-3.5 text-white" />
        Search Menu
        <kbd className="px-1.5 py-0.5 bg-black/15 text-[9px] text-white/80 rounded-lg border border-white/10 font-mono">
          ⌘K
        </kbd>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Main Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className="relative w-full max-w-xl bg-white border border-gray-200 rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[480px]"
              onKeyDown={handleListKeyDown}
            >
              {/* Input Field */}
              <div className="relative flex items-center p-4 border-b border-gray-100">
                <Search className="w-5 h-5 text-gray-400 shrink-0 ml-1" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Where do you want to jump? (Type to search items/stores/dashboard...)"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSelectedIndex(0);
                  }}
                  className="w-full bg-transparent border-0 ring-0 focus:outline-none focus:ring-0 text-[#2E2E2E] pl-3 pr-8 text-sm placeholder-gray-400 py-1"
                />
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute right-4 text-[10px] text-gray-500 hover:text-gray-700 font-mono border border-gray-200 px-1.5 py-0.5 rounded bg-[#F5F1EA]"
                >
                  ESC
                </button>
              </div>

              {/* Scrollable Results List */}
              <div className="flex-1 overflow-y-auto p-2 scrollbar-none space-y-1.5">
                {allResults.length === 0 ? (
                  <div className="p-8 text-center text-xs text-gray-500 font-medium">
                    No results found for "<span className="text-gray-300 font-bold">{query}</span>"
                  </div>
                ) : (
                  <>
                    {/* Navigation Pages */}
                    {filteredNav.length > 0 && (
                      <div className="px-3 pt-2 pb-1 text-[9px] font-black uppercase text-gray-500 tracking-wider">
                        Quick Shortcuts
                      </div>
                    )}
                    {allResults.map((result, index) => {
                      const isSelected = selectedIndex === index;
                      
                      return (
                        <div
                          key={`${result.type}-${index}`}
                          onClick={() => handleSelect(result)}
                          className={`flex items-center justify-between p-3 rounded-2xl cursor-pointer transition ${
                            isSelected 
                              ? 'bg-[#F5F1EA] border-l-4 border-[#C97B63] text-[#2E2E2E]' 
                              : 'hover:bg-gray-50 text-gray-600'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-base shrink-0">
                              {result.type === 'nav' && (result.data as any).icon}
                              {result.type === 'product' && '🍎'}
                              {result.type === 'store' && '🏪'}
                            </span>
                            <div>
                              <span className="text-xs font-black block">
                                {result.type === 'nav' && (result.data as any).name}
                                {result.type === 'product' && (result.data as any).name}
                                {result.type === 'store' && (result.data as any).name}
                              </span>
                              <span className="text-[10px] text-gray-400 font-semibold block mt-0.5">
                                {result.type === 'nav' && 'System Navigation'}
                                {result.type === 'product' && `Product • ${(result.data as any).unit} • ${formatPrice((result.data as any).price)}`}
                                {result.type === 'store' && `Store • ${(result.data as any).deliveryTime} away`}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            {result.type === 'nav' && (
                              <kbd className="px-1.5 py-0.5 bg-gray-100 text-[9px] text-gray-500 rounded-md border border-gray-200 font-mono">
                                {(result.data as any).shortcut}
                              </kbd>
                            )}
                            {isSelected && (
                              <CornerDownLeft className="w-3.5 h-3.5 text-[#C97B63] shrink-0" />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </>
                )}
              </div>

              {/* Bottom Instructions Footer */}
              <div className="p-3 bg-[#F5F1EA] border-t border-gray-200 flex justify-between items-center text-[10px] text-gray-500 font-semibold px-4">
                <div className="flex items-center gap-3">
                  <span>↑↓ Navigate</span>
                  <span>↵ Select</span>
                </div>
                <div className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#C97B63]" /> Powered by FlashCart Speed Dial
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
