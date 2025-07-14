"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { cardHover } from "./variants";
import { ComponentProps } from "react";

interface AnimatedCardProps extends ComponentProps<typeof Card> {
  children: React.ReactNode;
}

export const AnimatedCard = ({ children, className, ...props }: AnimatedCardProps) => {
  return (
    <motion.div
      variants={cardHover}
      initial="rest"
      whileHover="hover"
      whileTap={{ scale: 0.98 }}
    >
      <Card className={className} {...props}>
        {children}
      </Card>
    </motion.div>
  );
};