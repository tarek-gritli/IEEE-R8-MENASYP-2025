"use client";

import { sponsors } from "@/constants";
import Section from "./Section";
import ClickableLogo from "./ClickableLogo";
import { motion } from "framer-motion";

export default function Sponsors() {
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
            <ClickableLogo
              key={`sponsor-${index}`}
              contributor={sponsor}
              index={index}
              itemVariants={itemVariants}
            />
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
