"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface ClickableLogoProps {
  contributor: Contributor;
  index: number;
  itemVariants: any;
}

export default function ClickableLogo({
  contributor,
  index,
  itemVariants,
}: ClickableLogoProps) {
  const logoContent = (
    <motion.div
      className="flex flex-col items-center group"
      variants={itemVariants}
      whileHover={{
        scale: 1.05,
        transition: { type: "spring", stiffness: 300, damping: 20 },
      }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 lg:w-40 lg:h-40 relative mb-2 sm:mb-3">
        <Image
          src={contributor.imageSrc}
          alt={contributor.altText}
          fill
          sizes="(max-width: 640px) 6rem, (max-width: 768px) 8rem, (max-width: 1024px) 9rem, 10rem"
          className="object-contain"
        />
      </div>
      <h2 className="text-white font-semibold text-center text-sm sm:text-base md:text-lg lg:text-xl">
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
