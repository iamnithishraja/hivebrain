"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface FloatingElementProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
  style?: React.CSSProperties;
}

export function FloatingElement({
  children,
  className,
  delay = 0,
  duration = 6,
  yOffset = 20,
  style,
}: FloatingElementProps) {
  return (
    <motion.div
      className={cn(className)}
      style={style}
      animate={{
        y: [-yOffset / 2, yOffset / 2, -yOffset / 2],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  );
}

interface IntegrationIconProps {
  name: string;
  icon: ReactNode;
  className?: string;
  delay?: number;
}

export function IntegrationIcon({
  name,
  icon,
  className,
  delay = 0,
}: IntegrationIconProps) {
  return (
    <FloatingElement
      delay={delay}
      className={cn(
        "group relative flex h-16 w-16 items-center justify-center rounded-xl border border-border/50 bg-card/80 shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-primary/50 hover:shadow-primary/20",
        className
      )}
    >
      <div className="text-2xl">{icon}</div>
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
        {name}
      </div>
    </FloatingElement>
  );
}
