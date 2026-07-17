import React, { useState, useEffect, useRef } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, MessageSquare, Send, ArrowRight, ShoppingCart, Info, Check, Zap, MapPin } from 'lucide-react';
import { Product, formatPrice } from '../types';

interface Message {
  sender: 'user' | 'ai';
  text: string;
  products?: Product[];
  actionType?: 'optimization' | 'recipe';
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'ai',
      text: "Greetings! I am FlashCart AI, your hyper-optimized logistics and grocery helper. I can help recommend the freshest produce on sale, explain how your multi-store cart route is optimized to save delivery fees, and add ingredients directly to your basket. How can I assist you today?"
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const {
    products,
    cart,
    addToCart,
    deliveryAddress,
    setPage,
    startFlashSaleReservation
  } = useMarketplace();

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg: Message = { sender: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI thinking and reply
    setTimeout(() => {
      const reply = generateAIResponse(text);
      setMessages(prev => [...prev, reply]);
      setIsTyping(false);
    }, 1200);
  };

  const generateAIResponse = (text: string): Message => {
    const t = text.toLowerCase();

    // 1. Flash Sales & Countdown
    if (t.includes('flash') || t.includes('countdown') || t.includes('reservation') || t.includes('lock') || t.includes('queue')) {
      const flashItems = products.filter(p => p.isFlashSale);
      return {
        sender: 'ai',
        text: "Our Flash Sale Reservations secure high-demand products like Miyazaki Mangoes. To prevent bots from hoarded stock, clicking 'Add' starts an exciting 30-second checkout lock. If stock is exhausted, you join our real-time interactive waiting queue that updates live!",
        products: flashItems
      };
    }

    // 2. Multi-store route optimization
    if (t.includes('optimization') || t.includes('multi-store') || t.includes('route') || t.includes('saving') || t.includes('delivery')) {
      if (cart.length === 0) {
        return {
          sender: 'ai',
          text: "When you add items from multiple local stores (like Baker's Delight and Green Organic Store) to a single basket, our dispatcher groups them. Instead of paying individual delivery fees of ₹80 per store, our smart courier stops at both on a single path. Add some items to your cart to see this optimization live!",
        };
      }

      // Group cart items
      const storesInCart = Array.from(new Set(cart.map(item => item.product.storeName)));
      const baseFee = 40;
      const originalFee = storesInCart.length * 80;
      const savedFee = originalFee - baseFee;

      return {
        sender: 'ai',
        text: `LOGISTICS DISPATCH UPDATE:\nYou currently have items from ${storesInCart.length} stores in your cart (${storesInCart.join(', ')}). A normal delivery would charge separate couriers (${formatPrice(originalFee)}). By using FlashCart, we've aggregated them into a single route for only ${formatPrice(baseFee)}, saving you ${formatPrice(savedFee)} in fuel surcharge fees!\nYour order will arrive at "${deliveryAddress.split(' - ')[0]}" in under 20 mins.`,
        actionType: 'optimization'
      };
    }

    // 3. Recipes helper
    if (t.includes('recipe') || t.includes('toast') || t.includes('avocado') || t.includes('cook') || t.includes('breakfast')) {
      // Find avocado or bread items
      const recipeItems = products.filter(p => 
        p.name.toLowerCase().includes('avocado') || 
        p.name.toLowerCase().includes('tomato') || 
        p.name.toLowerCase().includes('sourdough') ||
        p.name.toLowerCase().includes('bread')
      ).slice(0, 3);

      return {
        sender: 'ai',
        text: "Here are ingredients for my signature 'Avocado & Tomato Sourdough Toast'. Adding these to your cart triggers our Multi-Store routing algorithm automatically across Green Organic and Artisan Bakery!",
        products: recipeItems,
        actionType: 'recipe'
      };
    }

    // 4. General products search
    if (t.includes('fresh') || t.includes('recommend') || t.includes('produce') || t.includes('sale') || t.includes('buy') || t.includes('fruit') || t.includes('vegetables')) {
      const topProducts = products.filter(p => p.rating >= 4.8).slice(0, 3);
      return {
        sender: 'ai',
        text: "I highly recommend these freshly restocked, top-rated products from Green Field Organic and sweet artisan bakery today. They are pesticide-free and packed with rich nutrients:",
        products: topProducts
      };
    }

    // Default reply
    return {
      sender: 'ai',
      text: `I understand! If you are preparing dinner, ask me to 'recommend fresh products' or generate a 'recipe basket'. To view your delivery details, I can confirm we are dispatching towards ${deliveryAddress}. Ask me about 'multi-store optimization' to see how we cut delivery costs on your active cart!`
    };
  };

  const handleProductAdd = (product: Product) => {
    if (product.isFlashSale) {
      startFlashSaleReservation(product);
      setPage('home');
      setIsOpen(false);
    } else {
      addToCart(product, 1);
    }
  };

  return (
    <>
      {/* Sparkles Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-20 right-6 md:bottom-24 md:right-6 flex items-center justify-center w-12 h-12 bg-gradient-to-tr from-[#C97B63] to-[#8FAF9D] text-white rounded-full shadow-2xl z-40 hover:scale-110 active:scale-95 transition duration-300 group"
        id="ai-floating-chat-trigger"
      >
        <Sparkles className="w-5.5 h-5.5 text-white animate-pulse group-hover:rotate-12 transition-transform duration-300" />
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8FAF9D] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-[#8FAF9D]"></span>
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex justify-end items-end p-4 pointer-events-none">
            {/* Dark Blur Overlay (only blocks interactions when clicking outside drawer) */}
            <div className="absolute inset-0 bg-transparent pointer-events-auto" onClick={() => setIsOpen(false)} />

            {/* Chat Drawer */}
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25, stiffness: 140 }}
              className="relative w-full max-w-md h-[550px] bg-[#FAFAF7] border border-gray-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col pointer-events-auto z-10 backdrop-blur-md"
            >
              {/* Header */}
              <div className="p-4 bg-gradient-to-r from-[#2E2E2E] to-[#4B5563] text-white flex justify-between items-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-36 h-36 bg-white/5 rounded-full blur-2xl pointer-events-none" />
                
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-white/10 rounded-xl border border-white/10">
                    <Sparkles className="w-4.5 h-4.5 text-[#8FAF9D]" />
                  </div>
                  <div className="text-left">
                    <h4 className="text-sm font-black tracking-tight flex items-center gap-1">
                      FlashCart AI Concierge
                    </h4>
                    <span className="text-[9px] text-[#FAFAF7]/80 font-extrabold uppercase tracking-widest block leading-none">
                      Optimizing Multi-Shop Hauls
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 bg-black/25 hover:bg-black/50 text-white/80 hover:text-white rounded-full transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-4 scrollbar-none space-y-4">
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex flex-col max-w-[85%] ${
                      msg.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
                    }`}
                  >
                    {/* Chat Bubble */}
                    <div
                      className={`p-3.5 rounded-2xl text-xs leading-relaxed font-medium text-left ${
                        msg.sender === 'user'
                          ? 'bg-[#C97B63] text-white rounded-br-none'
                          : 'bg-[#F5F1EA] text-[#2E2E2E] rounded-bl-none border border-gray-200 shadow-sm'
                      }`}
                    >
                      {msg.text}
                    </div>

                    {/* Integrated product recommendation cards inside the bubble */}
                    {msg.products && msg.products.length > 0 && (
                      <div className="mt-2.5 w-full space-y-1.5">
                        {msg.products.map(p => (
                          <div 
                            key={p.id}
                            className="bg-white border border-gray-200 rounded-xl p-2.5 flex items-center justify-between gap-3 text-left hover:border-[#8FAF9D]/50 transition"
                          >
                            <img 
                              src={p.image} 
                              alt={p.name} 
                              className="w-10 h-10 object-cover rounded-lg shrink-0 border border-gray-100"
                              referrerPolicy="no-referrer"
                            />
                            <div className="flex-1 min-w-0">
                              <span className="text-[10px] text-gray-500 font-extrabold block truncate leading-tight">
                                {p.storeName}
                              </span>
                              <span className="text-xs font-black text-[#2E2E2E] block truncate leading-tight mt-0.5">
                                {p.name}
                              </span>
                              <span className="text-[10px] font-bold text-[#8FAF9D] mt-0.5 block">
                                {formatPrice(p.price)} • {p.unit}
                              </span>
                            </div>
                            <button
                              onClick={() => handleProductAdd(p)}
                              className="px-2.5 py-1.5 bg-[#C97B63] hover:bg-[#B26952] text-white text-[10px] font-black rounded-lg transition shrink-0"
                            >
                              Add
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Quick route visualization widget inside assistant */}
                    {msg.actionType === 'optimization' && (
                      <div className="mt-2.5 w-full bg-white border border-gray-200 rounded-xl p-3 text-left space-y-2 shadow-sm">
                        <span className="text-[9px] font-black text-[#C97B63] tracking-wider uppercase block">
                          Aggregated Courier Routing
                        </span>
                        <div className="flex items-center gap-2 text-xs font-bold text-gray-700">
                          <MapPin className="w-3.5 h-3.5 text-[#C97B63] shrink-0" />
                          <span>Stores Sequence: 🍏 Store 3 → 🥯 Store 4</span>
                        </div>
                        <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-gradient-to-r from-[#C97B63] to-[#8FAF9D] h-full w-4/5 rounded-full" />
                        </div>
                        <span className="text-[10px] text-[#8FAF9D] font-bold block">
                          ✓ Single rider path scheduled • Delivery Fee locked at ₹40
                        </span>
                      </div>
                    )}
                  </div>
                ))}
                {isTyping && (
                  <div className="flex gap-1.5 items-center pl-2 mr-auto">
                    <div className="w-2 h-2 bg-[#C97B63] rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <div className="w-2 h-2 bg-[#8FAF9D] rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick suggestion pills */}
              <div className="p-2 border-t border-gray-100 bg-[#F5F1EA] flex gap-2 overflow-x-auto scrollbar-none select-none">
                <button
                  onClick={() => handleSend("Suggest top rated fresh organic produce on sale")}
                  className="px-3 py-1.5 bg-white border border-gray-200 rounded-full text-[10px] text-gray-700 font-extrabold hover:border-[#8FAF9D] transition shrink-0"
                >
                  🥦 Recommend Fresh Produce
                </button>
                <button
                  onClick={() => handleSend("Explain how my multi-store order route is optimized")}
                  className="px-3 py-1.5 bg-white border border-gray-200 rounded-full text-[10px] text-gray-700 font-extrabold hover:border-[#8FAF9D] transition shrink-0"
                >
                  🚀 Explain Routing Savings
                </button>
                <button
                  onClick={() => handleSend("Give me ingredients recipe basket for Avocado Sourdough")}
                  className="px-3 py-1.5 bg-white border border-gray-200 rounded-full text-[10px] text-gray-700 font-extrabold hover:border-[#8FAF9D] transition shrink-0"
                >
                  🍳 Quick Toast Recipe Basket
                </button>
                <button
                  onClick={() => handleSend("How do active Waiting Queues and stock locks work?")}
                  className="px-3 py-1.5 bg-white border border-gray-200 rounded-full text-[10px] text-gray-700 font-extrabold hover:border-[#8FAF9D] transition shrink-0"
                >
                  ⚡ Flash Sale Locks Info
                </button>
              </div>

              {/* Chat Input */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend(inputValue);
                }}
                className="p-3 bg-[#FAFAF7] border-t border-gray-200 flex gap-2"
              >
                <input
                  type="text"
                  placeholder="Ask me anything..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className="flex-1 bg-white border border-gray-200 rounded-xl px-3.5 py-2 text-xs text-[#2E2E2E] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#8FAF9D] focus:border-[#8FAF9D]"
                />
                <button
                  type="submit"
                  className="p-2 bg-[#C97B63] hover:bg-[#B26952] text-white rounded-xl transition"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
