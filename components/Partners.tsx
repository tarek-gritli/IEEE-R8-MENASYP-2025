"use client";

import { contributors } from "@/constants";
import Section from "./Section";
import ClickableLogo from "./ClickableLogo";
import { motion } from "framer-motion";

export default function Partners() {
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
      y: 20,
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
      title="Our IEEE Partners"
      description="Made by IEEE Members, for IEEE Members"
      id="partners"
    >
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-6 sm:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {contributors.map((contributor, index) => (
            <ClickableLogo
              key={`contributor-${index}`}
              contributor={contributor}
              index={index}
              itemVariants={itemVariants}
            />
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
