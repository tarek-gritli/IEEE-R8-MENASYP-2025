"use client";

import Image from "next/image";
import Section from "../Section";
import { countries } from "@/constants";
import { motion } from "framer-motion";

const ParticipatingCountries = () => {
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      }
    }
  };

  const countryVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 30 },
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
      title="Participating Countries"
      description="17 Countries of the MENA Region"
      className="flex items-center justify-center"
    >
      <motion.div 
        className="flex flex-wrap justify-center gap-12 items-center max-w-5xl"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {countries.map((country, index) => (
          <motion.div 
            key={index} 
            className="flex flex-col items-center group"
            variants={countryVariants}
            whileHover={{ 
              scale: 1.1,
              transition: { type: "spring", stiffness: 300, damping: 20 }
            }}
          >
            <div className="relative w-32 h-20 rounded-md overflow-hidden">
              <Image
                src={country.image}
                alt={`${country.name} flag`}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
            <h3 className="text-lg font-semibold text-white text-center mt-3">
              {country.name}
            </h3>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
};

export default ParticipatingCountries;
