"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { ShinyText } from "@/components/ui/ShinyText";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { LogoLoop } from "@/components/ui/LogoLoop";

const FIRST_NAME = "ABDUL";
const LAST_NAME = "MAJID";

/* ─── Per-character clip reveal ─────────────────────────────────────── */
const CharReveal = ({
  char,
  delay,
  allowDescender = false,
}: {
  char: string;
  delay: number;
  allowDescender?: boolean;
}) => (
  <span
    style={{
      display: "inline-block",
      overflow: "hidden",
      lineHeight: 1.1,
      verticalAlign: "bottom",
      paddingBottom: allowDescender ? "0.75em" : "0",
      marginBottom: allowDescender ? "-0.75em" : "0",
      paddingTop: "0.1em",
      marginTop: "-0.1em",
    }}
  >
    <motion.span
      style={{ display: "inline-block" }}
      initial={{ y: "110%", opacity: 0 }}
      animate={{ y: "0%", opacity: 1 }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {char === " " ? "\u00A0" : char}
    </motion.span>
  </span>
);

// Letters with descenders that need extra clip room
const DESCENDERS = new Set(["j", "J", "g", "y", "p", "q"]);

const LineReveal = ({
  text,
  startDelay,
  refProp,
  style,
  className,
}: {
  text: string;
  startDelay: number;
  refProp?: React.RefObject<HTMLDivElement>;
  style?: React.CSSProperties;
  className?: string;
}) => (
  <div ref={refProp} style={style} className={className}>
    {text.split("").map((char, i) => (
      <CharReveal
        key={i}
        char={char}
        delay={startDelay + i * 0.025}
        allowDescender={DESCENDERS.has(char)}
      />
    ))}
  </div>
);

/* ─── Main Hero ──────────────────────────────────────────────────────── */
export const HeroName = () => {
  const firstNameRef = useRef<HTMLDivElement>(null);
  const [majidIndent, setMajidIndent] = useState<number>(0);

  // Measure ABDUL's rendered width and set MAJID indent to exactly half
  useEffect(() => {
    const measure = () => {
      if (firstNameRef.current) {
        const w = firstNameRef.current.getBoundingClientRect().width;
        setMajidIndent(w / 2);
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <>
      <style>{`
        .resume-btn:hover {
          background: rgba(255, 255, 255, 0.15) !important;
          border-color: rgba(255, 255, 255, 0.4) !important;
          box-shadow: 0 0 25px rgba(255, 255, 255, 0.2) !important;
        }

        .hero-majid-name {
          margin-left: 300px;
        }

        .hero-title-text {
          font-family: var(--font-playfair), Georgia, serif;
          font-size: clamp(4.5rem, 16vw, 18rem);
          font-weight: 900;
          letter-spacing: -0.02em;
          line-height: 0.95;
          white-space: nowrap;
          display: block;
        }

        .hero-right-controls {
          position: absolute;
          right: 7vw;
          top: 35%;
          transform: translateY(-50%);
          z-index: 20;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1.5rem;
        }

        @media (max-width: 768px) {
          .hero-outer-container {
            padding: 5rem 6vw 6rem !important;
            justify-content: center !important;
          }

          .hero-title-text {
            font-size: clamp(5.2rem, 24vw, 10.5rem) !important;
          }

          .hero-majid-name {
            margin-left: clamp(1.2rem, 12vw, 75px) !important;
          }

          .hero-right-controls {
            position: relative !important;
            right: auto !important;
            top: auto !important;
            transform: none !important;
            margin-top: 2.2rem !important;
            align-items: flex-start !important;
            width: 100% !important;
            gap: 1.2rem !important;
          }

          .resume-btn {
            padding: 0.75rem 1.4rem !important;
            font-size: 0.82rem !important;
            width: auto !important;
          }

          .hero-socials-wrapper {
            justify-content: flex-start !important;
          }
        }
      `}</style>

      {/* ── Outer: full overlay, LEFT-aligned desktop, Stacked mobile ── */}
      <div
        className="hero-outer-container"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "0 6vw 4rem",
        }}
      >
        {/* ── Name block with Shiny shimmer effect ── */}
        <ShinyText speed={4} shineWidth={35}>
          <div style={{ lineHeight: 1, paddingBottom: "0.3em" }}>
            {/* ABDUL — reference line */}
            <div
              ref={firstNameRef}
              className="hero-title-text"
            >
              {FIRST_NAME}
            </div>

            {/* MAJID — indented responsive line */}
            <div
              className="hero-title-text hero-majid-name"
              style={{
                marginTop: "0.01em",
                transition: "margin-left 0.1s ease",
                paddingBottom: "0.3em",
              }}
            >
              {LAST_NAME}
            </div>
          </div>
        </ShinyText>

        {/* ── Control Group: Positioned Under Name on Mobile, Absolute Right on Desktop ── */}
        <div className="hero-right-controls">
          {/* Download Resume Button */}
          <motion.a
            href="/MAJID%20RESUME%201-3.pdf"
            download="Abdul_Majid_Resume.pdf"
            className="resume-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.75rem",
              padding: "0.85rem 1.6rem",
              width: "100%",
              boxSizing: "border-box",
              borderRadius: "0px",
              background: "rgba(255, 255, 255, 0.07)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 255, 255, 0.18)",
              color: "#ffffff",
              fontFamily: "ui-sans-serif, system-ui, sans-serif",
              fontSize: "clamp(0.75rem, 1.1vw, 0.9rem)",
              fontWeight: 500,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              textDecoration: "none",
              boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)",
              cursor: "pointer",
              transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <span>Download Resume</span>
            <span style={{ display: "inline-flex" }}>
              <Download size={18} strokeWidth={2} style={{ color: "#ffffff" }} />
            </span>
          </motion.a>

          {/* Animated Social Icons Component */}
          <div className="hero-socials-wrapper" style={{ display: "flex", justifyContent: "center", width: "100%" }}>
            <SocialIcons size={44} gap="0.75rem" />
          </div>
        </div>
      </div>

      {/* ── Tech Icons Infinite Marquee at Bottom of Home View ── */}
      <div
        style={{
          position: "absolute",
          bottom: "1.8rem",
          left: 0,
          right: 0,
          zIndex: 20,
          width: "100%",
        }}
      >
        <LogoLoop speed={30} />
      </div>
    </>
  );
};
