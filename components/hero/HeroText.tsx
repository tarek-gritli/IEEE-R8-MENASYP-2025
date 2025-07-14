"use client";

import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/animations/variants";

interface HeroTextProps {
  imgSrc: string;
  altText: string;
  imgDim?: number;
  title: string;
  description: string;
  arrowText: string;
  takeMeTo: string;
}

const HeroText = ({
  imgSrc,
  altText,
  imgDim = 160,
  title,
  description,
  arrowText,
  takeMeTo,
}: HeroTextProps) => {
  const scrollToSection = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById(takeMeTo);
    if (element) {
      window.scrollTo({
        top: element.offsetTop,
        behavior: "smooth",
      });
    }
  };
  return (
    <motion.div 
      className="flex flex-col items-center justify-center h-full"
      variants={staggerContainer}
      initial="initial"
      animate="animate"
    >
      <motion.div
        variants={scaleIn}
        transition={{ delay: 0.2 }}
      >
        <Image src={imgSrc} alt={altText} width={imgDim} height={imgDim} />
      </motion.div>

      <motion.div 
        className="flex flex-col items-center justify-center text-center gap-2 mt-4"
        variants={fadeInUp}
        transition={{ delay: 0.4 }}
      >
        <h1 className="text-white text-3xl font-bold">{title}</h1>
        <p className="text-white text-xl font-medium">{description}</p>
      </motion.div>
      <motion.div 
        className="flex flex-col items-center justify-center hero-text-description gap-4 mt-4"
        variants={fadeInUp}
        transition={{ delay: 0.6 }}
      >
        <p className="font-medium">{arrowText}</p>
        <motion.div 
          onClick={scrollToSection} 
          className="font-medium cursor-pointer"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ArrowDown className="animate-bounce" size={24} />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default HeroText;
