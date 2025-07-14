"use client";

import { sponsors } from "@/constants";
import Section from "./Section";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Sponsors() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 30,
      scale: 0.8
    },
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
    <Section
      title="Our IEEE Sponsors"
      description="Check out our IEEE sponsors"
      className="items-center"
    >
      <div className="max-w-6xl mx-auto px-4">
        <motion.div 
          className="grid grid-cols-3 gap-6 sm:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {sponsors.map((sponsor, index) => (
            <motion.div
              className="flex flex-col items-center group"
              key={"sponsor-" + index}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05,
                transition: { type: "spring", stiffness: 300, damping: 20 }
              }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 lg:w-40 lg:h-40 relative mb-2 sm:mb-3">
                <Image
                  src={sponsor.imageSrc}
                  alt={sponsor.altText}
                  fill
                  sizes="(max-width: 640px) 6rem, (max-width: 768px) 8rem, (max-width: 1024px) 9rem, 10rem"
                  className="object-contain"
                />
              </div>
              <h2 className="text-white font-semibold text-center text-sm sm:text-base md:text-lg lg:text-xl">
                {sponsor.title}
              </h2>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
