"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";

interface SpotlightProps {
  className?: string;
  fill?: string;
}

export function Spotlight({ className, fill = "white" }: SpotlightProps) {
  const spotlightRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!spotlightRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth) * 100;
      const y = (clientY / innerHeight) * 100;
      spotlightRef.current.style.setProperty("--mouse-x", `${x}%`);
      spotlightRef.current.style.setProperty("--mouse-y", `${y}%`);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <svg
      ref={spotlightRef}
      className={cn(
        "pointer-events-none fixed z-50 h-[200%] w-[200%] opacity-0 transition-opacity duration-500 lg:opacity-100",
        className
      )}
      xmlns="http://www.w3.org/2000/svg"
      style={{
        left: "calc(var(--mouse-x, 50%) - 100%)",
        top: "calc(var(--mouse-y, 50%) - 100%)",
      }}
    >
      <defs>
        <radialGradient id="spotlight-gradient">
          <stop offset="0%" stopColor={fill} stopOpacity="0.15" />
          <stop offset="50%" stopColor={fill} stopOpacity="0.05" />
          <stop offset="100%" stopColor={fill} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse
        cx="50%"
        cy="50%"
        rx="25%"
        ry="25%"
        fill="url(#spotlight-gradient)"
      />
    </svg>
  );
}
