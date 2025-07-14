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
    sm: "text-xs px-3 py-1.5 h-8",
    md: "text-sm px-4 py-2 h-10",
    lg: "text-base px-5 py-2.5 h-12",
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={buttonTap.tap}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      <Button
        className={`bg-primary100 cursor-pointer hover:bg-[#C31B44] font-bold text-white transition-all duration-300 ${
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
