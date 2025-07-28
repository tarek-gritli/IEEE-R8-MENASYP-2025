"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface ClickableLogoProps {
  contributor: Contributor;
  index: number;
  itemVariants: any;
  size?: "large" | "medium" | "small";
}

export default function ClickableLogo({
  contributor,
  index,
  itemVariants,
  size = "medium",
}: ClickableLogoProps) {
  const getSizeClasses = () => {
    switch (size) {
      case "large":
        return {
          container:
            "w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 lg:w-48 lg:h-48",
          text: "text-sm sm:text-base md:text-lg lg:text-xl",
          margin: "mb-2",
        };
      case "medium":
        return {
          container:
            "w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 lg:w-40 lg:h-40",
          text: "text-xs sm:text-sm md:text-base lg:text-lg",
          margin: "mb-1",
        };
      case "small":
        return {
          container:
            "w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32",
          text: "text-xs sm:text-xs md:text-sm lg:text-base",
          margin: "mb-1",
        };
      default:
        return {
          container:
            "w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 lg:w-40 lg:h-40",
          text: "text-xs sm:text-sm md:text-base lg:text-lg",
          margin: "mb-1",
        };
    }
  };

  const sizeClasses = getSizeClasses();
  const logoContent = (
    <motion.div
      className="flex flex-col items-center"
      variants={itemVariants}
      whileHover={{
        scale: 1.05,
        transition: { type: "spring", stiffness: 300, damping: 20 },
      }}
      whileTap={{ scale: 0.95 }}
    >
      <div
        className={`${sizeClasses.container} relative ${sizeClasses.margin} flex-shrink-0`}
      >
        <Image
          src={contributor.imageSrc}
          alt={contributor.altText}
          fill
          sizes="(max-width: 640px) 6rem, (max-width: 768px) 8rem, (max-width: 1024px) 9rem, 10rem"
          className="object-contain"
        />
      </div>
      <h2
        className={`text-white font-semibold text-center leading-tight max-w-[150px] mx-auto break-words min-h-[2.5rem] flex items-center justify-center ${sizeClasses.text}`}
      >
        {contributor.title}
      </h2>
    </motion.div>
  );

  if (contributor.website) {
    return (
      <Link
        href={contributor.website}
        target="_blank"
        rel="noopener noreferrer"
        key={`contributor-${index}`}
        className="cursor-pointer"
        aria-label={`Visit ${contributor.title} website`}
      >
        {logoContent}
      </Link>
    );
  }

  return <div key={`contributor-${index}`}>{logoContent}</div>;
}
