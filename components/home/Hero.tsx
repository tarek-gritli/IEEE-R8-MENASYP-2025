"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Calendar, MapPin } from "lucide-react";
import ActionButton from "../ActionButton";
import HeroGradient from "../hero/HeroGradient";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations/variants";

const Hero = () => {
  const [daysLeft, setDaysLeft] = useState<number | null>(null);

  useEffect(() => {
    const calculateDaysLeft = () => {
      const daysRemaining = Math.ceil(
        (new Date("2025-08-27").getTime() - new Date().getTime()) /
          (1000 * 60 * 60 * 24)
      );
      setDaysLeft(daysRemaining);
    };

    calculateDaysLeft();

    // Optionally update daily
    const interval = setInterval(calculateDaysLeft, 86400000); // 24 hours

    return () => clearInterval(interval);
  }, []);

  return (
    <HeroGradient
      backgroundType="image"
      backgroundSrc="https://res.cloudinary.com/dndykifci/image/upload/v1753199476/home-hero_syfbmo.jpg"
    >
      <motion.div
        className="flex flex-col items-center justify-center h-full"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        <motion.div variants={fadeInUp} transition={{ delay: 0.2 }}>
          <Image
            src="/images/logo-squared-white.png"
            alt="MenaSYP logo white"
            width={300}
            height={300}
          />
        </motion.div>
        <motion.h1
          className="text-white text-3xl font-bold"
          variants={fadeInUp}
          transition={{ delay: 0.4 }}
        >
          {daysLeft !== null ? `${daysLeft} days left` : "Loading..."}
        </motion.h1>
        <motion.div
          className="flex flex-col md:flex-row items-center justify-center gap-4 mt-4"
          variants={fadeInUp}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-primary100" />
            <span className="text-white font-medium">27-29 August 2025</span>
          </div>
          <div className="flex items-center">
            <MapPin className="w-5 h-5 mr-2 text-primary100" />
            <span className="text-white font-medium">Gammarth, Tunisia</span>
          </div>
        </motion.div>
        <motion.div variants={fadeInUp} transition={{ delay: 0.8 }}>
          <Link href="https://slimbelabria.github.io/MenaSyp-App/">
            <ActionButton
              text="Download the Mobile App!"
              className="mt-4"
              disabled={false}
            />
          </Link>
        </motion.div>
      </motion.div>
    </HeroGradient>
  );
};

export default Hero;
