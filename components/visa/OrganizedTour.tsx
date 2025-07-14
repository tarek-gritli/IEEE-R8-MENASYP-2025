"use client";

import Section from "../Section";
import { organizedTourWithHotelVoucher } from "@/constants";
import Image from "next/image";
import { motion } from "framer-motion";

export default function OrganizedTour() {
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      }
    }
  };

  const flagVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 120,
        damping: 12,
        duration: 0.6
      }
    }
  };

  return (
    <Section
      title="Organized Tour with Hotel Voucher"
      description="Citizens of the following nations who travel on an organized tour and hold a hotel voucher can enter Tunisia without a visa"
      className="flex flex-col items-center"
    >
      <motion.div 
        className="flex flex-wrap justify-center gap-6 max-w-6xl"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {organizedTourWithHotelVoucher.map((country, index) => (
          <motion.div 
            key={index} 
            className="flex flex-col items-center group"
            variants={flagVariants}
            whileHover={{ 
              scale: 1.1,
              transition: { type: "spring", stiffness: 300, damping: 20 }
            }}
          >
            <div className="relative w-24 h-16 rounded-md overflow-hidden">
              <Image
                src={country.image}
                alt={`${country.name} flag`}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
            <h3 className="text-sm font-semibold text-white text-center mt-2 w-32">
              {country.name}
            </h3>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
