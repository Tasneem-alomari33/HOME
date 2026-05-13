"use client";
import React from 'react';
import { motion } from "framer-motion";
import Card from "../components/Card";
import { ExperienceData } from "@/app/Data/ExperienceData";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: -50 },
  show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 50, damping: 10 } }
};

const CardsContainer = () => {
  return (
    <div id="experiences" className="p-6 md:p-10 max-w-[1200px] mx-auto py-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="flex justify-between items-end mb-10"
      >
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
            Top Experiences & Tours
          </h1>
          <p className="text-gray-500 mt-2 text-lg">Discover the most sought-after adventures.</p>
        </div>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ amount: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {ExperienceData.slice(0, 8).map((exp) => (
          <motion.div key={exp.id} variants={itemVariants}>
            <Card experience={exp} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};
export default CardsContainer;
