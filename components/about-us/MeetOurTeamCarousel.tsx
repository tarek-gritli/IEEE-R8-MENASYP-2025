"use client";

import { CarouselItem } from "../ui/carousel";
import Image from "next/image";
import { teamMembers } from "@/data";
import CarouselComponent from "../CarouselComponent";
import { motion } from "framer-motion";

const MeetOurTeamCarousel = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 40,
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      y: 0,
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
      initial="hidden"
      whileInView="visible"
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
        {teamMembers.map((oc, index) => (
          <CarouselItem
            key={`oc-${index}`}
            className="pl-2 sm:pl-4 basis-2/3 xs:basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5"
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
                className="w-24 h-24 xs:w-32 xs:h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 mb-2 sm:mb-4 flex items-center justify-center relative"
                whileHover={{ rotate: 3 }}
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
                    src={oc.image}
                    alt={oc.name}
                    width={300}
                    height={300}
                    className="w-full h-full object-contain rounded-full"
                  />
                </motion.div>
              </motion.div>
              <motion.h2
                className="text-white text-center text-sm xs:text-base sm:text-lg md:text-xl font-semibold line-clamp-1"
                whileHover={{
                  color: "rgb(var(--primary-400))",
                  scale: 1.05,
                }}
                transition={{ duration: 0.2 }}
              >
                {oc.name}
              </motion.h2>
              <motion.p
                className="hero-text-description text-xs xs:text-sm sm:text-base font-normal text-center line-clamp-2"
                whileHover={{
                  scale: 1.02,
                  color: "rgba(255, 255, 255, 0.9)",
                }}
                transition={{ duration: 0.2 }}
              >
                {oc.title}
              </motion.p>
            </motion.div>
          </CarouselItem>
        ))}
      </CarouselComponent>
    </motion.div>
  );
};

export default MeetOurTeamCarousel;
