"use client";

import React from "react";
import Section from "../Section";
import { motion } from "framer-motion";

export default function ImportantNotes() {
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 10,
        duration: 0.6
      }
    }
  };

  return (
    <Section title="Important Notes" className="max-w-6xl mx-auto">
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {/* Note Card 1 */}
        <motion.div 
          className="rounded-lg shadow-md overflow-hidden border-2 border-primary100"
          variants={cardVariants}
          whileHover={{ 
            scale: 1.05, 
            transition: { type: "spring", stiffness: 300, damping: 20 } 
          }}
        >
          <div className="p-6">
            <motion.div 
              className="flex justify-center mb-4"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-pink-100 rounded-full w-10 h-10 flex items-center justify-center">
                <span className="text-lg font-medium">1</span>
              </div>
            </motion.div>
            <h2 className="text-xl text-white font-bold text-center mb-4">
              Verify Requirements Early
            </h2>
            <p className="text-center text-white">
              All conference participants are kindly requested to verify and
              fulfill all of their own VISA requirements in advance of the
              conference.
            </p>
          </div>
        </motion.div>

        {/* Note Card 2 */}
        <motion.div 
          className="rounded-lg shadow-md overflow-hidden border-2 border-primary100"
          variants={cardVariants}
          whileHover={{ 
            scale: 1.05, 
            transition: { type: "spring", stiffness: 300, damping: 20 } 
          }}
        >
          <div className="p-6">
            <motion.div 
              className="flex justify-center mb-4"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-pink-100 rounded-full w-10 h-10 flex items-center justify-center">
                <span className="text-lg font-medium">2</span>
              </div>
            </motion.div>
            <h2 className="text-xl text-white font-bold text-center mb-4">
              Regulations Vary by Nationality
            </h2>
            <p className="text-center text-white">
              The Visa regulations can vary significantly by nationality, and
              processing times may be longer than expected due to enhanced
              security measures worldwide.
            </p>
          </div>
        </motion.div>

        {/* Note Card 3 */}
        <motion.div 
          className="rounded-lg shadow-md overflow-hidden border-2 border-primary100"
          variants={cardVariants}
          whileHover={{ 
            scale: 1.05, 
            transition: { type: "spring", stiffness: 300, damping: 20 } 
          }}
        >
          <div className="p-6">
            <motion.div 
              className="flex justify-center mb-4"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-pink-100 rounded-full w-10 h-10 flex items-center justify-center">
                <span className="text-lg font-medium">3</span>
              </div>
            </motion.div>
            <h2 className="text-xl text-white font-bold text-center mb-4">
              Begin Process Early
            </h2>
            <p className="text-center text-white">
              It's strongly recommended beginning the visa process as early as
              possible to avoid last-minute complications.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
}
