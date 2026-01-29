"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ReactNode, useRef } from "react";

interface MovingBorderProps {
  children: ReactNode;
  duration?: number;
  className?: string;
  containerClassName?: string;
  borderRadius?: string;
  colors?: string[];
}

export function MovingBorder({
  children,
  duration = 3000,
  className,
  containerClassName,
  borderRadius = "1rem",
  colors = ["#6366f1", "#8b5cf6", "#a855f7", "#ec4899"],
}: MovingBorderProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef}
      className={cn("relative p-[2px]", containerClassName)}
      style={{ borderRadius }}
    >
      <motion.div
        className="absolute inset-0 rounded-[inherit]"
        style={{
          background: `linear-gradient(90deg, ${colors.join(", ")}, ${colors[0]})`,
          backgroundSize: "400% 100%",
        }}
        animate={{
          backgroundPosition: ["0% 0%", "100% 0%", "0% 0%"],
        }}
        transition={{
          duration: duration / 1000,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      <div
        className={cn(
          "relative rounded-[inherit] bg-background",
          className
        )}
        style={{ borderRadius: `calc(${borderRadius} - 2px)` }}
      >
        {children}
      </div>
    </div>
  );
}

export function MovingBorderButton({
  children,
  className,
  containerClassName,
  ...props
}: MovingBorderProps & React.HTMLAttributes<HTMLButtonElement>) {
  return (
    <MovingBorder
      containerClassName={cn("cursor-pointer", containerClassName)}
      className={cn(
        "flex items-center justify-center px-6 py-3 font-medium text-foreground transition-colors hover:bg-primary/10",
        className
      )}
    >
      <button {...props}>{children}</button>
    </MovingBorder>
  );
}
