"use client";

import { CarouselItem } from "../ui/carousel";
import Image from "next/image";
import { countries } from "@/data";
import CarouselComponent from "../CarouselComponent";
import { motion } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/animations/variants";

const CountriesCarousel = () => {
  const containerVariants = {
    ...staggerContainer,
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      ...staggerContainer.animate,
    },
  };

  const itemVariants = {
    ...fadeInUp,
    initial: {
      ...fadeInUp.initial,
      y: 20,
      scale: 0.8,
    },
    animate: {
      ...fadeInUp.animate,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 10,
        duration: 0.6,
      },
    },
  };

  return (
    <motion.div
      className="w-full max-w-6xl px-2 sm:px-4 relative carousel-container"
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      {/* left gradient */}
      <motion.div
        className="carousel-edge-fade-left hidden sm:block"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      ></motion.div>

      {/* right gradient */}
      <motion.div
        className="carousel-edge-fade-right hidden sm:block"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      ></motion.div>

      <CarouselComponent>
        {countries.map((country, index) => (
          <CarouselItem
            key={`country-${index}`}
            className="pl-2 sm:pl-4 basis-1/4 sm:basis-1/4 md:basis-1/4 lg:basis-1/5"
          >
            <motion.div
              className="flex flex-col justify-center items-center p-2 sm:p-4 group"
              variants={itemVariants}
              whileHover={{
                scale: 1.05,
                transition: {
                  type: "spring" as const,
                  stiffness: 300,
                  damping: 20,
                },
              }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 mb-2 sm:mb-4 flex items-center justify-center relative"
                whileHover={{ rotate: 5 }}
                transition={{ type: "spring" as const, stiffness: 200 }}
              >
                <motion.div
                  className="absolute inset-0 bg-primary-500/10 rounded-full"
                  whileHover={{
                    backgroundColor: "rgba(var(--primary-500), 0.2)",
                    scale: 1.1,
                  }}
                  transition={{ duration: 0.3 }}
                ></motion.div>
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring" as const, stiffness: 200 }}
                >
                  <Image
                    src={country.image}
                    alt={country.name}
                    width={128}
                    height={128}
                    className="w-full h-full object-contain p-2"
                  />
                </motion.div>
              </motion.div>
              <motion.h2
                className="text-white text-center text-sm sm:text-base md:text-lg lg:text-xl font-semibold"
                whileHover={{
                  color: "rgb(var(--primary-400))",
                  scale: 1.05,
                }}
                transition={{ duration: 0.2 }}
              >
                {country.name}
              </motion.h2>
            </motion.div>
          </CarouselItem>
        ))}
      </CarouselComponent>
    </motion.div>
  );
};

export default CountriesCarousel;
