"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { useInView } from "framer-motion";

const DEFAULT_CHARS =
  "!?@#$%^&*()_+-=[]{}|;:,.<>ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

interface ScrambledWordProps {
  word: string;
  inView: boolean;
  delay: number;
  scrambleChars: string;
  duration: number;
  speed: number;
  hoverScramble: boolean;
}

const ScrambledWord: React.FC<ScrambledWordProps> = ({
  word,
  inView,
  delay,
  scrambleChars,
  duration,
  speed,
  hoverScramble,
}) => {
  const [displayWord, setDisplayWord] = useState<string>(word);
  const isAnimatingRef = useRef<boolean>(false);
  const hasAnimatedRef = useRef<boolean>(false);

  const startScramble = useCallback(() => {
    if (isAnimatingRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplayWord(word);
      return;
    }
    isAnimatingRef.current = true;

    let frameId: number;
    let startTime: number | null = null;
    let lastScrambleTime = 0;
    const len = word.length;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = (timestamp - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const revealedCount = Math.floor(progress * len);

      if (timestamp - lastScrambleTime > speed || progress === 1) {
        lastScrambleTime = timestamp;

        let result = "";
        for (let i = 0; i < len; i++) {
          const char = word[i];
          // Preserve punctuation/symbols or space
          if (/^[^\w]$/.test(char)) {
            result += char;
          } else if (i < revealedCount) {
            result += char;
          } else {
            const randomChar =
              scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
            result += randomChar;
          }
        }
        setDisplayWord(result);
      }

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      } else {
        setDisplayWord(word);
        isAnimatingRef.current = false;
      }
    };

    frameId = requestAnimationFrame(animate);
  }, [word, duration, speed, scrambleChars]);

  // Initial scroll reveal with word delay
  useEffect(() => {
    if (inView && !hasAnimatedRef.current) {
      hasAnimatedRef.current = true;
      const timer = setTimeout(() => {
        startScramble();
      }, delay * 1000);
      return () => clearTimeout(timer);
    }
  }, [inView, delay, startScramble]);

  const handleMouseEnter = () => {
    if (hoverScramble && !isAnimatingRef.current) {
      startScramble();
    }
  };

  return (
    <span
      onMouseEnter={handleMouseEnter}
      style={{
        display: "inline-block",
        cursor: hoverScramble ? "pointer" : "default",
        transition: "color 0.2s ease",
      }}
    >
      {displayWord}
    </span>
  );
};

interface ScrambledTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  scrambleChars?: string;
  duration?: number; // duration per word in seconds
  speed?: number; // scramble interval in ms
  staggerDelay?: number; // delay between words on scroll in seconds
  as?: React.ElementType;
  hoverScramble?: boolean;
}

export const ScrambledText: React.FC<ScrambledTextProps> = ({
  text,
  className = "",
  style,
  scrambleChars = DEFAULT_CHARS,
  duration = 0.5,
  speed = 30,
  staggerDelay = 0.03,
  as: Component = "h2",
  hoverScramble = true,
}) => {
  const containerRef = useRef<HTMLElement>(null);
  const inView = useInView(containerRef, { once: true, margin: "-40px" });
  const words = text.split(" ");

  return (
    <Component
      ref={containerRef}
      className={className}
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "0 0.28em",
        rowGap: "0.15em",
        alignItems: "baseline",
        ...style,
      }}
    >
      {words.map((word, index) => (
        <ScrambledWord
          key={`${word}-${index}`}
          word={word}
          inView={inView}
          delay={index * staggerDelay}
          scrambleChars={scrambleChars}
          duration={duration}
          speed={speed}
          hoverScramble={hoverScramble}
        />
      ))}
    </Component>
  );
};
