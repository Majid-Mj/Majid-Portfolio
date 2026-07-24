"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ScrambledText } from "@/components/ui/ScrambledText";

const SIDEBAR_ITEMS = [
  {
    label: "CURRENT FOCUS",
    value: "Architecting Scalable Systems",
  },
  {
    label: "CORE TECH STACK",
    value: "React, .NET Core, AWS, SQL Server",
  },
  {
    label: "STATUS",
    value: "Available for new opportunities",
  },
];

const HEADLINE =
  "Full Stack Software Engineer crafting high-performance, scalable systems using ASP.NET Core and React, specializing in cloud-native architecture, real-time applications, and data optimization.";

/* ─── Reusable fade-up animation wrapper ─────────────────────────────── */
const FadeUp = ({
  children,
  delay = 0,
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  style?: React.CSSProperties;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
      style={style}
    >
      {children}
    </motion.div>
  );
};

/* ─── Character scrambled headline reveal ───────────────────────────── */
const HeadlineReveal = () => {
  return (
    <ScrambledText
      text={HEADLINE}
      as="h2"
      duration={0.5}
      speed={25}
      staggerDelay={0.035}
      style={{
        fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif",
        fontSize: "clamp(1.75rem, 3.2vw, 3rem)",
        fontWeight: 700,
        lineHeight: 1.25,
        letterSpacing: "-0.015em",
        color: "#ffffff",
        margin: 0,
        maxWidth: "720px",
      }}
    />
  );
};

/* ─── Main Component ─────────────────────────────────────────────────── */
export const AboutSection = () => {
  return (
    <>
      <style>{`
        /* Responsive grid */
        .about-pro-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 5rem;
          align-items: center;
        }
        @media (max-width: 900px) {
          .about-pro-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }

        /* CTA button */
        .about-cta {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          padding: 0.6rem 1.45rem;
          border: 1px solid rgba(255,255,255,0.15);
          border-radius: 2px;
          font-family: ui-sans-serif, system-ui, sans-serif;
          font-size: 0.62rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.6);
          text-decoration: none;
          background: transparent;
          cursor: pointer;
          margin-top: 1.8rem;
          transition: all 0.3s ease;
        }
        .about-cta:hover {
          border-color: rgba(255,255,255,0.4);
          color: #fff;
          background: rgba(255,255,255,0.04);
        }
      `}</style>

      {/* ── Section — Fills & Centers in 100vh ─────────────────────── */}
      <section
        id="about"
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          padding: "5rem 6vw",
          borderTop: "1px solid rgba(255,255,255,0.08)",
          boxSizing: "border-box",
        }}
      >
        <div style={{ maxWidth: "1280px", width: "100%", margin: "0 auto" }}>
          <div className="about-pro-grid">

            {/* ──────────────── LEFT: Headline ────────────────────── */}
            <div>
              {/* Eyebrow */}
              <FadeUp delay={0}>
                <span
                  style={{
                    display: "block",
                    fontFamily: "ui-sans-serif, system-ui, sans-serif",
                    fontSize: "0.6rem",
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.3)",
                    marginBottom: "1.2rem",
                  }}
                >
                  Professional Overview
                </span>
              </FadeUp>

              {/* Headline — character scramble stagger */}
              <HeadlineReveal />

              {/* Supporting paragraph */}
              <FadeUp delay={0.45} style={{ marginTop: "1.4rem", maxWidth: "600px" }}>
                <p
                  style={{
                    fontFamily: "ui-sans-serif, system-ui, sans-serif",
                    fontSize: "0.92rem",
                    lineHeight: 1.75,
                    color: "rgba(255,255,255,0.4)",
                    margin: 0,
                  }}
                >
                  With hands-on experience across the full product lifecycle — from clean
                  API design and database optimization to CI/CD and cloud deployment — I
                  build software that is production-ready from day one and built to scale.
                </p>
              </FadeUp>

              {/* CTA */}
              <FadeUp delay={0.6}>
                <a
                  href="#projects"
                  className="about-cta"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  View my work →
                </a>
              </FadeUp>
            </div>

            {/* ──────────────── RIGHT: Sidebar matching Image 2 ────────────────────── */}
            <div style={{ display: "flex", flexDirection: "column", gap: "2.2rem" }}>
              {SIDEBAR_ITEMS.map((item, index) => (
                <FadeUp key={item.label} delay={0.15 * (index + 1)}>
                  <div
                    style={{
                      paddingBottom: "1.8rem",
                      borderBottom: "1px solid rgba(255, 255, 255, 0.12)",
                    }}
                  >
                    <p
                      style={{
                        fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif",
                        fontSize: "0.72rem",
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                        color: "rgba(255, 255, 255, 0.45)",
                        fontWeight: 600,
                        margin: "0 0 0.65rem 0",
                      }}
                    >
                      {item.label}
                    </p>
                    <h3
                      style={{
                        fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif",
                        fontSize: "clamp(1.1rem, 1.8vw, 1.35rem)",
                        fontWeight: 500,
                        lineHeight: 1.35,
                        color: "#ffffff",
                        margin: 0,
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {item.value}
                    </h3>
                  </div>
                </FadeUp>
              ))}
            </div>

          </div>
        </div>
      </section>
    </>
  );
};
