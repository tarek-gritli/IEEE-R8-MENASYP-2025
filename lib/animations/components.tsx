"use client";

import { motion, MotionProps } from "framer-motion";
import { ReactNode } from "react";
import { fadeInUp, fadeIn, scaleIn, slideInLeft, slideInRight } from "./variants";

interface AnimationWrapperProps extends MotionProps {
  children: ReactNode;
  className?: string;
}

export const FadeInUp = ({ children, className, ...props }: AnimationWrapperProps) => {
  return (
    <motion.div
      variants={fadeInUp}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.3 }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const FadeIn = ({ children, className, ...props }: AnimationWrapperProps) => {
  return (
    <motion.div
      variants={fadeIn}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.3 }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const ScaleIn = ({ children, className, ...props }: AnimationWrapperProps) => {
  return (
    <motion.div
      variants={scaleIn}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.3 }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const SlideInLeft = ({ children, className, ...props }: AnimationWrapperProps) => {
  return (
    <motion.div
      variants={slideInLeft}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.3 }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const SlideInRight = ({ children, className, ...props }: AnimationWrapperProps) => {
  return (
    <motion.div
      variants={slideInRight}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.3 }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const AnimatedCard = motion.div;
export const AnimatedSection = motion.section;
export const AnimatedButton = motion.button;