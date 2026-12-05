"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { HeroName } from "@/components/HeroName";

// Scroll-linked fade/scale of the hero. Kept as the only client wrapper on the
// home page so the page itself can stay a server component.
export const HeroSection = () => {
  const { scrollY } = useScroll();
  const [vh, setVh] = useState(800);

  useEffect(() => {
    setVh(window.innerHeight || 800);
    const onResize = () => setVh(window.innerHeight || 800);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const opacity = useTransform(scrollY, [0, vh * 0.45], [1, 0]);
  const scale = useTransform(scrollY, [0, vh * 0.45], [1, 0.86]);
  const y = useTransform(scrollY, [0, vh * 0.45], [0, -50]);
  const pointerEvents = useTransform(opacity, (v) => (v > 0.1 ? "auto" : "none"));

  return (
    <div id="hero" style={{ position: "relative", height: "100vh", overflow: "hidden" }}>
      <motion.div
        style={{
          opacity,
          scale,
          y,
          pointerEvents,
          position: "relative",
          zIndex: 10,
          height: "100%",
          willChange: "transform, opacity",
        }}
      >
        <HeroName />
      </motion.div>
    </div>
  );
};
