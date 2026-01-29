"use client";

import { cn } from "@/lib/utils";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface TextGenerateEffectProps {
  words: string;
  className?: string;
  filter?: boolean;
  duration?: number;
}

export function TextGenerateEffect({
  words,
  className,
  filter = true,
  duration = 0.5,
}: TextGenerateEffectProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const wordsArray = words.split(" ");

  return (
    <div ref={ref} className={cn("font-bold", className)}>
      <div className="leading-snug tracking-wide">
        {wordsArray.map((word, idx) => (
          <motion.span
            key={word + idx}
            className="inline-block"
            initial={{
              filter: filter ? "blur(10px)" : "none",
              opacity: 0,
              y: 5,
            }}
            animate={
              isInView
                ? {
                    filter: filter ? "blur(0px)" : "none",
                    opacity: 1,
                    y: 0,
                  }
                : {}
            }
            transition={{
              duration: duration,
              delay: idx * 0.05,
              ease: "easeOut",
            }}
          >
            {word}
            {idx < wordsArray.length - 1 && "\u00A0"}
          </motion.span>
        ))}
      </div>
    </div>
  );
}
