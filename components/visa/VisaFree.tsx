"use client";

import Section from "../Section";
import { visaFree } from "@/data";
import Image from "next/image";
import { motion } from "framer-motion";

export default function VisaPolicy() {
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.2,
      },
    },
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
        duration: 0.6,
      },
    },
  };

  return (
    <Section
      title="Visa Free Entry"
      description="Citizens of the following countries do not need a visa for short stays (typically 90 days or less)"
      className="flex flex-col items-center"
      id="visa-free"
      disableAnimation={true}
    >
      <motion.div
        className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5  lg:grid-cols-8 xl:grid-cols-8 gap-6 max-w-6xl"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {visaFree.map((country, index) => (
          <motion.div
            key={index}
            className="flex flex-col items-center group"
            variants={flagVariants}
            whileHover={{
              scale: 1.1,
              transition: { type: "spring", stiffness: 300, damping: 20 },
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
            <h3 className="text-sm font-semibold text-white text-center mt-2 w-24 truncate">
              {country.name}
            </h3>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
