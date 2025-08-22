"use client";

import { ieeeSponsors } from "@/data";
import Section from "./Section";
import ClickableLogo from "./ClickableLogo";
import { motion } from "framer-motion";

export default function IEEESponsors() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 30,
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
    <Section
      title="Our IEEE Sponsors"
      description="Check out our IEEE sponsors"
      className="items-center p-4"
    >
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          className="space-y-8 sm:space-y-12 flex flex-col items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* First row - First 2 sponsors (Large) */}
          <div className="flex justify-center gap-8 sm:gap-12 md:gap-16">
            {ieeeSponsors.slice(0, 2).map((sponsor, index) => (
              <ClickableLogo
                key={`sponsor-${index}`}
                contributor={sponsor}
                index={index}
                itemVariants={itemVariants}
                size="large"
              />
            ))}
          </div>

          {/* Second row - Next 4 sponsors (Medium) */}
          <div className="flex justify-center gap-6 sm:gap-8 md:gap-12">
            {ieeeSponsors.slice(2, 6).map((sponsor, index) => (
              <ClickableLogo
                key={`sponsor-${index + 2}`}
                contributor={sponsor}
                index={index + 2}
                itemVariants={itemVariants}
                size="medium"
              />
            ))}
          </div>

          {/* Third row - Last 3 sponsors (Small) */}
          <div className="flex justify-center gap-8 sm:gap-12 md:gap-16">
            {ieeeSponsors.slice(6).map((sponsor, index) => (
              <ClickableLogo
                key={`sponsor-${index + 6}`}
                contributor={sponsor}
                index={index + 6}
                itemVariants={itemVariants}
                size="small"
              />
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
