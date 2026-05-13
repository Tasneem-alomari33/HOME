"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star } from "lucide-react";
import { ExperienceData } from "@/app/Data/ExperienceData";

const categories = ["Weekend Deals", "Trending Deals", "Most Booked", "Limited Time Offers"];

// Extract experiences with a discount
const dealsData = ExperienceData.filter(exp => exp.discount);

const StatsSection = () => {
  const [activeTab, setActiveTab] = useState(categories[0]);

  // Simulate different deals per tab
  const getFilteredDeals = () => {
    switch (activeTab) {
      case "Weekend Deals":
        return dealsData.slice(0, 3);
      case "Trending Deals":
        return dealsData.slice(2, 5);
      case "Most Booked":
        return dealsData.slice(4, 7);
      case "Limited Time Offers":
        return dealsData.slice(1, 4);
      default:
        return dealsData.slice(0, 3);
    }
  };

  const currentDeals = getFilteredDeals();

  return (
    <div className="py-24 bg-gray-50/50 overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-100/40 rounded-full blur-3xl -z-10 -translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4"
          >
            الحق الخصومات الآن
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-500 max-w-2xl mx-auto"
          >
            Discover exclusive savings on top-rated experiences. Book now before they're gone!
          </motion.p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`relative px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === category ? "text-white" : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {activeTab === category && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-blue-600 rounded-full -z-10 shadow-lg shadow-blue-500/30"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              {category}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {currentDeals.map((deal, idx) => (
              <motion.div
                key={deal.id + activeTab} // forces re-render on tab change for animation
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 group flex flex-col h-full"
              >
                <div className="relative h-64 overflow-hidden">
                  <img src={deal.image} alt={deal.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  
                  {/* Discount Badge */}
                  <div className="absolute top-4 left-4 bg-red-500 text-white font-bold px-3 py-1.5 rounded-lg shadow-lg flex items-center gap-1 backdrop-blur-md bg-red-500/90 border border-red-400">
                    <span className="text-sm">{deal.discount} OFF</span>
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">{deal.title}</h3>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-4">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-sm font-bold text-gray-700">{deal.rating}</span>
                    <span className="text-sm text-gray-500">({deal.reviewCount?.toLocaleString()})</span>
                  </div>
                  
                  <p className="text-sm text-gray-600 line-clamp-2 mb-6">{deal.description}</p>
                  
                  <div className="flex-grow"></div>

                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                    <div>
                      <span className="text-gray-400 line-through text-sm mr-2">${deal.oldPrice}</span>
                      <span className="text-2xl font-extrabold text-blue-600">${deal.price}</span>
                    </div>
                    <button className="bg-gray-900 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-blue-600 transition-colors shadow-md hover:shadow-blue-500/30">
                      View Deal
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};

export default StatsSection;