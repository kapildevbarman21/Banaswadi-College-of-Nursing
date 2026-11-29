"use client";

import { motion, Transition, Variant } from "framer-motion";
import React from "react";
import { cn } from "@/lib/utils";

export interface TextRollProps {
  children: string;
  className?: string;
  duration?: number;
  getEnterDelay?: (index: number) => number;
  getExitDelay?: (index: number) => number;
  transition?: Transition;
  variants?: {
    enter?: Variant;
    exit?: Variant;
  };
  onAnimationComplete?: () => void;
}

export function TextRoll({
  children,
  className,
  duration = 0.5,
  getEnterDelay = (i) => i * 0.03,
  getExitDelay = (i) => i * 0.03,
  transition = { ease: [0.16, 1, 0.3, 1] },
  variants,
  onAnimationComplete,
}: TextRollProps) {
  const letters = children.split("");

  const defaultVariants = {
    enter: {
      initial: { rotateX: 90, y: "100%", opacity: 0 },
      animate: { rotateX: 0, y: "0%", opacity: 1 },
    },
    exit: {
      animate: { rotateX: -90, y: "-100%", opacity: 0 },
    },
  };

  return (
    <span
      className={cn(
        "inline-flex flex-wrap overflow-hidden [perspective:1000px]",
        className
      )}
      aria-label={children}
    >
      {letters.map((letter, i) => (
        <span
          key={i}
          className="relative inline-block overflow-hidden"
          style={{ verticalAlign: "top" }}
        >
          <motion.span
            className="inline-block whitespace-pre"
            initial={variants?.enter?.initial ?? defaultVariants.enter.initial}
            animate={variants?.enter?.animate ?? defaultVariants.enter.animate}
            transition={{
              ...transition,
              duration,
              delay: getEnterDelay(i),
            }}
            onAnimationComplete={
              i === letters.length - 1 ? onAnimationComplete : undefined
            }
          >
            {letter === " " ? "\u00A0" : letter}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function TextRollHero() {
  const [index, setIndex] = React.useState(0);
  const statements = [
    "Building Leaders.",
    "Inspiring Excellence.",
    "Shaping Tomorrow.",
  ];

  React.useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % statements.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [statements.length]);

  return (
    <div className="relative flex items-center justify-center text-center">
      <TextRoll
        key={statements[index]}
        duration={0.55}
        getEnterDelay={(i) => i * 0.025}
        className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white drop-shadow-lg"
      >
        {statements[index]}
      </TextRoll>
    </div>
  );
}
