"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, CloudRain, Sun, Info } from "lucide-react";

const TravelTips = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex justify-center items-center py-24 px-4 bg-gray-50/50">
      <div
        className="relative w-full max-w-md h-[250px] cursor-pointer group perspective-1000"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        onClick={() => setIsOpen(!isOpen)}
        style={{ perspective: '1000px' }}
      >
        {/* Background Card (Cover) */}
        <motion.div
          animate={{
            rotateX: isOpen ? -10 : 0,
            y: isOpen ? -40 : 0,
            scale: isOpen ? 0.9 : 1,
            backgroundColor: isOpen ? '#1e293b' : '#0f172a'
          }}
          transition={{ duration: 0.6, type: 'spring', bounce: 0.3 }}
          className="absolute inset-0 rounded-3xl shadow-xl border border-white/5 p-6 flex flex-col items-center justify-center text-white origin-bottom z-0"
        >
          <div className="flex flex-col items-center gap-3 opacity-80">
            <Info size={32} className="text-blue-400" />
            <h3 className="font-bold tracking-widest uppercase text-sm">Travel Insights</h3>
          </div>
        </motion.div>

        {/* Foreground Card (Content) */}
        <motion.div
          animate={{
            rotateX: isOpen ? 5 : 0,
            y: isOpen ? 20 : 0,
            scale: 1,
          }}
          transition={{ duration: 0.6, type: 'spring', bounce: 0.3 }}
          className="absolute inset-0 rounded-3xl shadow-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-8 flex flex-col items-center justify-center text-center z-10 overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white origin-top"
        >
          <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl -mr-10 -mt-10"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl -ml-10 -mb-10"></div>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: isOpen ? 1 : 0.8, opacity: isOpen ? 1 : 0 }}
            transition={{ duration: 0.4, delay: isOpen ? 0.1 : 0 }}
            className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4 border border-white/10 shadow-inner"
          >
            <AlertTriangle className="text-yellow-400" size={32} />
          </motion.div>

          <motion.h2
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: isOpen ? 0 : 10, opacity: isOpen ? 1 : 0 }}
            transition={{ duration: 0.4, delay: isOpen ? 0.2 : 0 }}
            className="text-2xl font-bold mb-3 tracking-wide"
          >
            Travel Tip
          </motion.h2>

          <motion.p
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: isOpen ? 0 : 10, opacity: isOpen ? 1 : 0 }}
            transition={{ duration: 0.4, delay: isOpen ? 0.3 : 0 }}
            className="text-gray-300 text-sm leading-relaxed max-w-xs font-medium"
          >
            "انتبه على حالة الطقس ومدى ملائمته مع رحلتك"
          </motion.p>

          <motion.div
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: isOpen ? 0 : 10, opacity: isOpen ? 1 : 0 }}
            transition={{ duration: 0.4, delay: isOpen ? 0.4 : 0 }}
            className="flex gap-4 mt-6 text-gray-400"
          >
            <CloudRain size={20} />
            <span className="w-1.5 h-1.5 rounded-full bg-gray-500 self-center"></span>
            <Sun size={20} />
          </motion.div>
        </motion.div>

        {/* Decorative label */}
        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute -bottom-12 left-1/2 -translate-x-1/2 text-gray-400 text-xs tracking-widest uppercase flex flex-col items-center gap-1"
            >
              <span className="text-blue-500 animate-bounce mb-1">Hover</span>
              to Reveal
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default TravelTips;
