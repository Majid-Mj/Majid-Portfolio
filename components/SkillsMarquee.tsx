"use client";
import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const TECH = [
  "React", "Next.js", "TypeScript", "ASP.NET Core", "C#",
  "SQL Server", "Tailwind CSS", "GSAP", "Framer Motion",
  "Docker", "Azure", "REST APIs", "Entity Framework", "Redux",
  "Node.js", "Git", "Figma", "SignalR",
];

export const SkillsMarquee = () => {
  const doubled = [...TECH, ...TECH]; // seamless loop

  return (
    <section
      id="skills"
      style={{
        padding: "6rem 0 4rem",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        overflow: "hidden",
      }}
    >
      {/* Label */}
      <div style={{ padding: "0 6vw", marginBottom: "3rem" }}>
        <span style={{
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
          fontSize: "0.65rem", letterSpacing: "0.25em",
          textTransform: "uppercase", color: "rgba(255,255,255,0.35)",
        }}>
          Skills & Technologies
        </span>
      </div>

      {/* Row 1 — scrolls left */}
      <MarqueeRow items={doubled} direction="left" />
      {/* Row 2 — scrolls right */}
      <div style={{ marginTop: "1.5rem" }}>
        <MarqueeRow items={[...doubled].reverse()} direction="right" />
      </div>
    </section>
  );
};

const MarqueeRow = ({ items, direction }: { items: string[]; direction: "left" | "right" }) => (
  <div style={{ display: "flex", overflow: "hidden", userSelect: "none" }}>
    <motion.div
      animate={{ x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"] }}
      transition={{ duration: 25, ease: "linear", repeat: Infinity }}
      style={{ display: "flex", gap: "2.5rem", whiteSpace: "nowrap", flexShrink: 0 }}
    >
      {items.map((tech, i) => (
        <span
          key={i}
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(1.6rem, 3.5vw, 2.8rem)",
            fontWeight: 900,
            letterSpacing: "-0.02em",
            color: i % 3 === 0 ? "#fff" : "transparent",
            WebkitTextStroke: i % 3 === 0 ? "none" : "1px rgba(255,255,255,0.35)",
          }}
        >
          {tech}
        </span>
      ))}
    </motion.div>
  </div>
);
