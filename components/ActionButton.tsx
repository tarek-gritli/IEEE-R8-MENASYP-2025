"use client";

import { Button } from "./ui/button";
import { motion } from "framer-motion";
import { buttonTap } from "@/lib/animations/variants";

interface ActionButtonProps {
  text: string;
  className?: string;
  onClick?: () => void;
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
}

const ActionButton = ({
  text,
  className,
  onClick,
  size = "md",
  disabled,
}: ActionButtonProps) => {
  const sizeClasses = {
    sm: "text-[10px] xs:text-xs px-2 sm:px-3 py-1 sm:py-1.5 min-h-[28px] sm:min-h-[32px]",
    md: "text-[11px] xs:text-xs sm:text-sm px-2 xs:px-3 sm:px-4 py-1.5 sm:py-2 min-h-[32px] sm:min-h-[40px]",
    lg: "text-xs xs:text-sm sm:text-base px-3 xs:px-4 sm:px-5 py-2 sm:py-2.5 min-h-[40px] sm:min-h-[48px]",
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={buttonTap.tap}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className="max-w-full"
    >
      <Button
        className={`bg-primary100 cursor-pointer hover:bg-[#C31B44] font-bold text-white transition-all duration-300 whitespace-normal break-words ${
          sizeClasses[size]
        } ${className || ""}`}
        onClick={onClick}
        disabled={disabled}
      >
        {text}
      </Button>
    </motion.div>
  );
};

export default ActionButton;
