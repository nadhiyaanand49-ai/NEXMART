import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ShoppingCart, Zap, ShieldCheck, ArrowRight, X, User } from 'lucide-react';

export default function OnboardingTour() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    // Show onboarding tour only once, check localStorage
    const hasSeenTour = localStorage.getItem('hasSeenFlashCartTour');
    if (!hasSeenTour) {
      setIsOpen(true);
    }
  }, []);

  const handleClose = () => {
    localStorage.setItem('hasSeenFlashCartTour', 'true');
    setIsOpen(false);
  };

  const steps = [
    {
      title: 'Unified Basket, Multiple Shops',
      subtitle: 'HYPERLOCAL DISPATCH OPTIMIZATION',
      description: 'Add fresh organic vegetables, bakery treats, and snacks from different stores into ONE single cart. Our algorithm schedules a single optimized courier route to fulfill everything at the lowest delivery fee!',
      icon: <ShoppingCart className="w-8 h-8 text-emerald-400" />,
      colorClass: 'from-emerald-500 to-teal-600',
    },
    {
      title: '30s Checkout Lock & Live Queue',
      subtitle: 'REAL-TIME FLASH SALES',
      description: 'Miyazaki Mangoes on 80% sale? Secure a strict 30-second stock-lock at checkout. If stock runs dry, join our live interactive Waiting Queue, which fills seats instantly as soon as other buyers release their locks!',
      icon: <Zap className="w-8 h-8 text-yellow-400" />,
      colorClass: 'from-amber-500 to-red-500',
    },
    {
      title: 'Real-Time Vendor Dashboard',
      subtitle: 'SIMULATE SHOP-KEEPER OPERATIONS',
      description: 'Toggle into the Vendor Dashboard anytime from your Profile! Set flash sale discount values, adjust live inventory counts, and pack incoming customer bundles in real time with our live order board.',
      icon: <User className="w-8 h-8 text-blue-400" />,
      colorClass: 'from-blue-500 to-indigo-600',
    },
    {
      title: 'Interactive Power Tools',
      subtitle: 'COMMAND MENUS & AI SHOPPING',
      description: 'Tap "Cmd/Ctrl + K" anywhere on the web to pull up the Quick Navigation Palette. Need cooking ideas? Chat with our Floating AI Shopping Assistant in the bottom corner for smart checkout routes!',
      icon: <Sparkles className="w-8 h-8 text-pink-400" />,
      colorClass: 'from-pink-500 to-purple-600',
    },
  ];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
          onClick={handleClose}
        />

        {/* Modal Container */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 30 }}
          transition={{ type: 'spring', damping: 25, stiffness: 120 }}
          className="relative w-full max-w-xl bg-gray-100 border border-white/10 rounded-3xl overflow-hidden shadow-2xl z-10"
        >
          {/* Top Banner with dynamic gradient */}
          <div className={`p-8 bg-gradient-to-r ${steps[currentStep].colorClass} text-white relative overflow-hidden transition-all duration-500`}>
            {/* Ambient circular highlights */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-black/10 rounded-full blur-2xl" />

            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-1.5 bg-black/20 hover:bg-black/40 text-white/80 hover:text-white rounded-full transition"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="px-2.5 py-1 bg-white/20 backdrop-blur-md text-[9px] font-black tracking-widest uppercase rounded-lg">
              {steps[currentStep].subtitle}
            </span>

            <div className="mt-6 flex items-center gap-4">
              <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10">
                {steps[currentStep].icon}
              </div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight leading-tight">
                {steps[currentStep].title}
              </h2>
            </div>
          </div>

          {/* Content Body */}
          <div className="p-8 space-y-6 text-left">
            <p className="text-sm text-gray-700 leading-relaxed font-medium">
              {steps[currentStep].description}
            </p>

            {/* Pagination Dots & Navigation buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <div className="flex gap-1.5">
                {steps.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentStep(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentStep ? 'w-6 bg-emerald-500' : 'w-2 bg-gray-400'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                {currentStep < steps.length - 1 ? (
                  <>
                    <button
                      onClick={handleClose}
                      className="px-4 py-2 text-xs font-black text-gray-500 hover:text-gray-700 transition"
                    >
                      Skip Tour
                    </button>
                    <button
                      onClick={() => setCurrentStep(currentStep + 1)}
                      className="flex items-center gap-1.5 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black rounded-xl shadow-md shadow-emerald-600/15 transition-all active:scale-95"
                    >
                      Next Step <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </>
                ) : (
                  <button
                    onClick={handleClose}
                    className="flex items-center gap-1.5 px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black rounded-xl shadow-lg shadow-emerald-600/20 transition-all active:scale-95 animate-bounce"
                  >
                    Let's Get Grocery Hauling!
                  </button>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
