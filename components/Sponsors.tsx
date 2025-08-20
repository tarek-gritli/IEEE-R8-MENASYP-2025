"use client";

import Section from "./Section";
import ClickableLogo from "./ClickableLogo";
import { motion } from "framer-motion";

interface SponsorsProps {
  data: Sponsor[];
  title: string;
  description: string;
}

export default function Sponsors({ data, title, description }: SponsorsProps) {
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

  const getGridClasses = () => {
    const count = data.length;
    if (count === 1) return "flex justify-center";
    if (count === 2) return "grid grid-cols-1 sm:grid-cols-2 justify-items-center";
    if (count === 3) return "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 justify-items-center";
    return "grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6";
  };

  return (
    <Section
      title={title}
      description={description}
      id="partners"
    >
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          className={`${getGridClasses()} gap-6 sm:gap-8`}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {data.map((sponsor, index) => (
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
