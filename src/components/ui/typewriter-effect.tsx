"use client";

import { cn } from "@/lib/utils";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface TypewriterEffectProps {
  words: {
    text: string;
    className?: string;
  }[];
  className?: string;
  cursorClassName?: string;
}

export function TypewriterEffect({
  words,
  className,
  cursorClassName,
}: TypewriterEffectProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true });
  const [displayedText, setDisplayedText] = useState("");
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  const fullText = words.map((w) => w.text).join(" ");

  useEffect(() => {
    if (!isInView) return;

    const interval = setInterval(() => {
      if (currentCharIndex < fullText.length) {
        setDisplayedText(fullText.slice(0, currentCharIndex + 1));
        setCurrentCharIndex((prev) => prev + 1);
      } else {
        setIsTyping(false);
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [isInView, currentCharIndex, fullText]);

  const renderText = () => {
    let charIndex = 0;
    return words.map((word, wordIndex) => {
      const wordStart = charIndex;
      const wordEnd = charIndex + word.text.length;
      charIndex = wordEnd + 1;

      return (
        <span key={wordIndex}>
          <span className={word.className}>
            {word.text.split("").map((char, i) => {
              const globalIndex = wordStart + i;
              return (
                <span
                  key={i}
                  className={cn(
                    "transition-opacity duration-75",
                    globalIndex < displayedText.length ? "opacity-100" : "opacity-0"
                  )}
                >
                  {char}
                </span>
              );
            })}
          </span>
          {wordIndex < words.length - 1 && (
            <span className={wordStart + word.text.length < displayedText.length ? "opacity-100" : "opacity-0"}>
              {" "}
            </span>
          )}
        </span>
      );
    });
  };

  return (
    <div
      ref={containerRef}
      className={cn("flex items-center text-base font-medium sm:text-xl md:text-3xl lg:text-4xl", className)}
    >
      <div className="inline-block">
        {renderText()}
        <motion.span
          className={cn(
            "inline-block h-[1em] w-[4px] bg-primary ml-1",
            cursorClassName
          )}
          animate={{ opacity: isTyping ? [1, 0, 1] : 0 }}
          transition={{ duration: 0.8, repeat: isTyping ? Infinity : 0 }}
        />
      </div>
    </div>
  );
}
