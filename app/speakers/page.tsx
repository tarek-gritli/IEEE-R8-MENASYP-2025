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
        y: 20,
      },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.4,
          ease: "easeOut",
        },
      },
    },
    hover: {
      scale: 1.03,
      transition: { duration: 0.2, ease: "easeOut" },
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
            className="flex items-center justify-center mx-auto"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            style={{ opacity: 1 }}
          >
            {speakers.slice(0, 1).map((speaker, index) => (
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
            animate="visible"
            style={{ opacity: 1 }}
          >
            {speakers.slice(1).map((speaker, index) => (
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
