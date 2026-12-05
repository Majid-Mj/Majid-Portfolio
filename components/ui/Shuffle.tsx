"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Shuffle.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ShuffleProps {
  text: string;
  tag?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "div";
  className?: string;
  style?: React.CSSProperties;
  shuffleDirection?: "left" | "right" | "up" | "down";
  duration?: number;
  animationMode?: "evenodd" | "random" | "sequential";
  shuffleTimes?: number;
  ease?: string;
  stagger?: number;
  threshold?: number;
  triggerOnce?: boolean;
  triggerOnHover?: boolean;
  respectReducedMotion?: boolean;
  textAlign?: "left" | "center" | "right";
}

const CHAR_POOL = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";

export default function Shuffle({
  text,
  tag = "div",
  className = "",
  style = {},
  shuffleDirection = "right",
  duration = 0.35,
  animationMode = "evenodd",
  shuffleTimes = 1,
  ease = "power3.out",
  stagger = 0.03,
  threshold = 0.1,
  triggerOnce = true,
  triggerOnHover = true,
  respectReducedMotion = true,
  textAlign = "left",
}: ShuffleProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const TagElement = tag as React.ElementType;

  useEffect(() => {
    if (!containerRef.current) return;
    const el = containerRef.current;

    const chars = el.querySelectorAll(".shuffle-char");
    if (!chars.length) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: `top ${100 - threshold * 100}%`,
          toggleActions: triggerOnce ? "play none none none" : "play none none reset",
        },
      });

      chars.forEach((charEl, idx) => {
        const origChar = charEl.getAttribute("data-char") || "";
        const charDuration = duration / (shuffleTimes + 1);

        for (let i = 0; i < shuffleTimes; i++) {
          const randomChar = CHAR_POOL[Math.floor(Math.random() * CHAR_POOL.length)];
          tl.to(
            charEl,
            {
              innerText: randomChar,
              duration: charDuration,
              ease: "none",
            },
            idx * stagger + i * charDuration
          );
        }

        tl.to(
          charEl,
          {
            innerText: origChar,
            duration: charDuration,
            ease: ease,
          },
          idx * stagger + shuffleTimes * charDuration
        );
      });
    }, el);

    return () => ctx.revert();
  }, [text, duration, shuffleTimes, ease, stagger, threshold, triggerOnce]);

  const handleMouseEnter = () => {
    if (!triggerOnHover || !containerRef.current) return;
    const chars = containerRef.current.querySelectorAll(".shuffle-char");
    chars.forEach((charEl, idx) => {
      const origChar = charEl.getAttribute("data-char") || "";
      const charDuration = duration / (shuffleTimes + 1);
      const tl = gsap.timeline();

      for (let i = 0; i < shuffleTimes; i++) {
        const randomChar = CHAR_POOL[Math.floor(Math.random() * CHAR_POOL.length)];
        tl.to(
          charEl,
          {
            innerText: randomChar,
            duration: charDuration,
            ease: "none",
          },
          idx * stagger + i * charDuration
        );
      }

      tl.to(
        charEl,
        {
          innerText: origChar,
          duration: charDuration,
          ease: ease,
        },
        idx * stagger + shuffleTimes * charDuration
      );
    });
  };

  return (
    <TagElement
      ref={containerRef}
      className={`shuffle-container ${className}`}
      onMouseEnter={handleMouseEnter}
      style={{
        display: "inline-flex",
        flexWrap: "wrap",
        textAlign,
        ...style,
      }}
    >
      {text.split("").map((char, index) => (
        <span
          key={index}
          className="shuffle-char"
          data-char={char}
          style={{
            display: char === " " ? "inline-block" : "inline-block",
            whiteSpace: "pre",
          }}
        >
          {char}
        </span>
      ))}
    </TagElement>
  );
}
