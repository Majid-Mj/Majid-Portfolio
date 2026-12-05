"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// Sections
import { HeroName } from "@/components/HeroName";
import { Navbar } from "@/components/Navbar";
import { AboutSection } from "@/components/AboutSection";
import { SkillsTimeline } from "@/components/SkillsTimeline";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ContactSection } from "@/components/ContactSection";

// ── Hero Section Wrapper ─────────────────────────────────────────────────────
const HeroSection = () => {
  const ref = useRef<HTMLDivElement>(null);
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
    <div id="hero" ref={ref} style={{ position: "relative", height: "100vh", overflow: "hidden" }}>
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

// ── Footer Component ────────────────────────────────────────────────────────
const Footer = () => (
  <footer
    style={{
      padding: "3rem 6vw",
      borderTop: "1px solid rgba(255,255,255,0.08)",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "1rem",
    }}
  >
    <span
      style={{
        fontFamily: "ui-sans-serif, system-ui, sans-serif",
        fontSize: "0.7rem",
        letterSpacing: "0.1em",
        color: "rgba(255,255,255,0.25)",
      }}
    >
      © {new Date().getFullYear()} Abdul Majid. All rights reserved.
    </span>
    <div style={{ display: "flex", gap: "2rem" }}>
      {[
        { label: "GitHub", href: "https://github.com/Majid-Mj" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/abdul-majid-v-p-590209387/" },
      ].map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontFamily: "ui-sans-serif",
            fontSize: "0.7rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.3)",
            textDecoration: "none",
          }}
        >
          {s.label}
        </a>
      ))}
    </div>
  </footer>
);

// ── Main Home Page Component ─────────────────────────────────────────────────
export default function Home() {
  return (
    <div style={{ minHeight: "100vh" }}>
      {/* Fixed Navigation bar */}
      <Navbar />

      {/* Hero Section */}
      <HeroSection />

      {/* Main Content Sections */}
      <div style={{ position: "relative", zIndex: 5 }}>
        <AboutSection />
        <SkillsTimeline />
        <ProjectsSection />
        <ServicesSection />
        <ContactSection />
        <Footer />
      </div>
    </div>
  );
}
