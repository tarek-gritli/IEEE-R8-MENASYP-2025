"use client";

import Image from "next/image";
import { ArrowDown } from "lucide-react";
import HeroGradient from "../hero/HeroGradient";

const Hero = () => {
  const scrollToSection = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById("registration-form");
    if (element) {
      window.scrollTo({
        top: element.offsetTop,
        behavior: "smooth",
      });
    }
  };
  return (
    <HeroGradient
      backgroundType="image"
      backgroundSrc="/images/hero/home-hero.jpg"
    >
      <div className="flex flex-col items-center justify-center h-full">
        <Image
          src="/images/logo-squared-white.png"
          alt="MenaSYP logo white"
          width={300}
          height={300}
        />
        <div className="flex flex-col items-center justify-center hero-text-description gap-4 mt-4">
          <p className="font-medium">Pre-Register Now!</p>
          <div onClick={scrollToSection} className="font-medium cursor-pointer">
            <ArrowDown className="animate-bounce" size={24} />
          </div>
        </div>
      </div>
    </HeroGradient>
  );
};

export default Hero;
