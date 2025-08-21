"use client";

import React from "react";
import { speakers } from "@/data";
import Section from "@/components/Section";
import SpeakerCard from "@/components/SpeakerCard";
import { motion } from "framer-motion";

const Speakers = () => {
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

  const animationVariants = {
    card: {
      hidden: {
        opacity: 0,
        y: 30,
        scale: 0.9,
      },
      visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
          type: "spring" as const,
          stiffness: 100,
          damping: 12,
          duration: 0.6,
        },
      },
    },
    hover: {
      scale: 1.05,
      transition: { duration: 0.2, type: "spring", stiffness: 300 },
    },
    tap: { scale: 0.98 },
  };

  return (
    <Section
      title="Our Speakers"
      description="Meet our distinguished speakers from around the world, bringing expertise and insights from various fields of technology and innovation."
      className="items-center mt-20 md:mt-24"
      disableAnimation={true}
    >
      <div className="container mx-auto px-4">
        {/* Guest Speakers Section */}
        <div className="mb-6">
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05, margin: "-100px" }}
          >
            {speakers.slice(0, 2).map((speaker, index) => (
              <SpeakerCard
                key={`guest-${index}`}
                speaker={speaker}
                index={index}
                isGuestSpeaker={true}
                variants={animationVariants}
              />
            ))}
          </motion.div>
        </div>

        {/* Regular Speakers Section */}
        <div>
          <motion.div
            className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05, margin: "-100px" }}
          >
            {speakers.slice(2).map((speaker, index) => (
              <SpeakerCard
                key={index}
                speaker={speaker}
                index={index}
                isGuestSpeaker={false}
                variants={animationVariants}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </Section>
  );
};

export default Speakers;
