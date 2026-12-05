"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useMotionValue } from "framer-motion";
import {
  Cpu,
  Code2,
  Layers,
  Workflow,
  Radio,
  Globe,
  Clock,
  Atom,
  Terminal,
  FileCode,
  Layout,
  Sparkles,
  Boxes,
  Database,
  Network,
  Zap,
  TrendingUp,
  HardDrive,
  Cloud,
  Container,
  GitPullRequest,
  PlaySquare,
  GitBranch,
} from "lucide-react";

/* ─── Skill Data matching reference screenshot ─────────────────────── */
interface SkillItem {
  id: string;
  num: string;
  name: string;
  category: string;
  catIndex: number;
  icon: React.ReactNode;
}

const ALL_SKILLS: SkillItem[] = [
  // Backend (Cat 0)
  { id: "cleanarch", num: "01", name: "CLEAN ARCH", category: "BACKEND", catIndex: 0, icon: <Layers className="w-4 h-4" /> },
  { id: "dotnet", num: "02", name: ".NET CORE", category: "BACKEND", catIndex: 0, icon: <Cpu className="w-4 h-4" /> },
  { id: "csharp", num: "03", name: "C#", category: "BACKEND", catIndex: 0, icon: <Code2 className="w-4 h-4" /> },
  { id: "rest", num: "04", name: "REST APIS", category: "BACKEND", catIndex: 0, icon: <Globe className="w-4 h-4" /> },
  { id: "signalr", num: "05", name: "SIGNALR", category: "BACKEND", catIndex: 0, icon: <Radio className="w-4 h-4" /> },
  { id: "mediatr", num: "06", name: "MEDIATR", category: "BACKEND", catIndex: 0, icon: <Workflow className="w-4 h-4" /> },
  { id: "hangfire", num: "07", name: "HANGFIRE", category: "BACKEND", catIndex: 0, icon: <Clock className="w-4 h-4" /> },

  // Frontend (Cat 1)
  { id: "react", num: "08", name: "REACT.JS", category: "FRONTEND", catIndex: 1, icon: <Atom className="w-4 h-4" /> },
  { id: "js", num: "09", name: "JAVASCRIPT", category: "FRONTEND", catIndex: 1, icon: <FileCode className="w-4 h-4" /> },
  { id: "redux", num: "10", name: "REDUX", category: "FRONTEND", catIndex: 1, icon: <Boxes className="w-4 h-4" /> },
  { id: "tailwind", num: "11", name: "TAILWIND CSS", category: "FRONTEND", catIndex: 1, icon: <Layout className="w-4 h-4" /> },
  { id: "html5", num: "12", name: "HTML5", category: "FRONTEND", catIndex: 1, icon: <Globe className="w-4 h-4" /> },
  { id: "css3", num: "13", name: "CSS3", category: "FRONTEND", catIndex: 1, icon: <Sparkles className="w-4 h-4" /> },
  { id: "nextjs", num: "14", name: "NEXT.JS", category: "FRONTEND", catIndex: 1, icon: <Terminal className="w-4 h-4" /> },
  { id: "typescript", num: "15", name: "TYPESCRIPT", category: "FRONTEND", catIndex: 1, icon: <FileCode className="w-4 h-4" /> },

  // Database (Cat 2)
  { id: "sqlserver", num: "16", name: "SQL SERVER", category: "DATABASE", catIndex: 2, icon: <Database className="w-4 h-4" /> },
  { id: "efcore", num: "17", name: "ENTITY FRAMEWORK", category: "DATABASE", catIndex: 2, icon: <Network className="w-4 h-4" /> },
  { id: "dapper", num: "18", name: "DAPPER", category: "DATABASE", catIndex: 2, icon: <Zap className="w-4 h-4" /> },
  { id: "queryopt", num: "19", name: "INDEX TUNING", category: "DATABASE", catIndex: 2, icon: <TrendingUp className="w-4 h-4" /> },
  { id: "redis", num: "20", name: "REDIS", category: "DATABASE", catIndex: 2, icon: <HardDrive className="w-4 h-4" /> },

  // Cloud & DevOps (Cat 3)
  { id: "azure", num: "21", name: "AZURE", category: "CLOUD", catIndex: 3, icon: <Cloud className="w-4 h-4" /> },
  { id: "aws", num: "22", name: "AWS", category: "CLOUD", catIndex: 3, icon: <Cloud className="w-4 h-4" /> },
  { id: "docker", num: "23", name: "DOCKER", category: "CLOUD", catIndex: 3, icon: <Container className="w-4 h-4" /> },
  { id: "cicd", num: "24", name: "CI/CD PIPELINES", category: "CLOUD", catIndex: 3, icon: <GitPullRequest className="w-4 h-4" /> },
  { id: "ghactions", num: "25", name: "GITHUB ACTIONS", category: "CLOUD", catIndex: 3, icon: <PlaySquare className="w-4 h-4" /> },
  { id: "git", num: "26", name: "GIT", category: "CLOUD", catIndex: 3, icon: <GitBranch className="w-4 h-4" /> },
];

const CATEGORIES = [
  { name: "BACKEND" },
  { name: "FRONTEND" },
  { name: "DATABASE" },
  { name: "CLOUD" },
];

const ROW_HEIGHT = 64;

export const SkillsTimeline = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  // 450vh track for butter-smooth, fluid scroll momentum
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // The list is driven directly by scroll progress. Lenis already smooths the
  // page scroll, so an extra useSpring here made the list lag behind and feel
  // rubbery instead of moving 1:1 with the page.
  const totalItems = ALL_SKILLS.length;

  // Centre offset = half the visible list height minus half a row, measured so
  // it is correct on both desktop (460px) and mobile (380px) layouts.
  const listContainerRef = useRef<HTMLDivElement>(null);
  const listCenter = useMotionValue(460 / 2 - ROW_HEIGHT / 2);
  useEffect(() => {
    const el = listContainerRef.current;
    if (!el) return;
    const update = () => listCenter.set(el.clientHeight / 2 - ROW_HEIGHT / 2);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [listCenter]);

  const listY = useTransform(
    [scrollYProgress, listCenter],
    ([p, c]: number[]) => c - p * (totalItems - 1) * ROW_HEIGHT
  );

  // Active row = the row currently under the centre notch (row i is centred at
  // progress i / (N - 1)). Only touch React state when it actually changes.
  const activeIndexRef = useRef(0);
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      const idx = Math.max(0, Math.min(Math.round(latest * (totalItems - 1)), totalItems - 1));
      if (idx !== activeIndexRef.current) {
        activeIndexRef.current = idx;
        setActiveIndex(idx);
      }
    });
    return () => unsubscribe();
  }, [scrollYProgress, totalItems]);

  // Clicking a row scrolls the page to that row's position, via Lenis when it is
  // running (native smooth scroll fights Lenis' own animation).
  const scrollToIndex = (index: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const target =
      window.scrollY + rect.top + (index / (totalItems - 1)) * (rect.height - window.innerHeight);
    const lenis = (window as any).lenis;
    if (lenis) lenis.scrollTo(target, { duration: 1 });
    else window.scrollTo({ top: target, behavior: "smooth" });
  };

  const activeSkill = ALL_SKILLS[activeIndex] || ALL_SKILLS[0];
  const activeCategory = CATEGORIES[activeSkill.catIndex] || CATEGORIES[0];

  return (
    <>
      <style>{`
        .skills-sticky-viewport {
          position: sticky;
          top: 0;
          height: 100vh;
          display: flex;
          align-items: center;
          padding: 0 6vw;
          overflow: hidden;
          box-sizing: border-box;
          border-top: 1px solid rgba(255,255,255,0.08);
        }

        .skills-timeline-grid {
          display: grid;
          grid-template-columns: 1fr 100px 1fr;
          gap: 1.5rem;
          align-items: center;
          width: 100%;
          max-width: 1260px;
          margin: 0 auto;
          height: 100%;
        }

        .skills-category-header {
          font-family: ui-sans-serif, system-ui, -apple-system, sans-serif;
          font-size: clamp(3rem, 7vw, 5.5rem);
          font-weight: 900;
          letter-spacing: -0.03em;
          line-height: 0.95;
          color: #ffffff;
          margin: 0;
          white-space: pre-line;
        }

        .skill-item-row {
          display: flex;
          align-items: center;
          gap: 1.1rem;
          height: ${ROW_HEIGHT}px;
          padding-left: 1.2rem;
          cursor: pointer;
          /* No CSS transition here: framer-motion animates opacity/scale on
             this element, and a competing "transition: all" made it stutter. */
          user-select: none;
        }

        @media (max-width: 960px) {
          .skills-sticky-viewport {
            align-items: flex-start !important;
            padding-top: 5.5rem !important;
            padding-bottom: 2rem !important;
          }

          .skills-timeline-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
            text-align: center !important;
          }

          .skills-category-header {
            font-size: clamp(2.4rem, 8.5vw, 3.8rem) !important;
            text-align: center !important;
            margin-bottom: 0.8rem !important;
            letter-spacing: -0.02em !important;
          }

          .skills-center-ruler {
            display: none !important;
          }

          .skills-list-container {
            height: 380px !important;
          }

          .skill-item-row {
            justify-content: center !important;
            padding-left: 0 !important;
            gap: 0.75rem !important;
          }
        }
      `}</style>

      {/* ── Scroll Track Container ── */}
      <div
        id="skills"
        ref={containerRef}
        style={{
          height: "450vh",
          position: "relative",
        }}
      >
        {/* ── Sticky Viewport (100vh) — Instant Full Visibility ── */}
        <div className="skills-sticky-viewport">
          <div className="skills-timeline-grid">

            {/* ──────────────── LEFT: Pinned Category Title ───────────── */}
            <div>
              <motion.h2
                key={`cat-title-${activeCategory.name}`}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="skills-category-header"
              >
                {activeCategory.name}
              </motion.h2>
            </div>

            {/* ──────────────── CENTER: Vertical Ruler Axis ──────────── */}
            <div
              className="skills-center-ruler"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                height: "360px",
                position: "relative",
              }}
            >
              {/* Vertical timeline axis line */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  bottom: 0,
                  width: "1px",
                  background:
                    "linear-gradient(to bottom, transparent, rgba(255,255,255,0.15) 20%, rgba(255,255,255,0.15) 80%, transparent)",
                }}
              />

              {/* Tick marks */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                  zIndex: 2,
                }}
              >
                {Array.from({ length: 17 }).map((_, i) => (
                  <div
                    key={i}
                    style={{
                      width: i % 4 === 0 ? "14px" : "6px",
                      height: "1px",
                      background:
                        i % 4 === 0
                          ? "rgba(255,255,255,0.25)"
                          : "rgba(255,255,255,0.08)",
                      transition: "all 0.3s ease",
                    }}
                  />
                ))}
              </div>

              {/* White active cursor notch in center */}
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: "24px",
                  height: "1.5px",
                  background: "#ffffff",
                  boxShadow: "0 0 10px rgba(255,255,255,0.8)",
                  zIndex: 3,
                }}
              />
            </div>

            {/* ──────────────── RIGHT: Rolling Skill List ───────────── */}
            <div
              ref={listContainerRef}
              className="skills-list-container"
              style={{
                height: "460px",
                overflow: "hidden",
                position: "relative",
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)",
                maskImage:
                  "linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)",
              }}
            >
              <motion.div style={{ y: listY, willChange: "transform" }}>
                {ALL_SKILLS.map((skill, index) => {
                  const isActive = index === activeIndex;

                  return (
                    <motion.div
                      key={skill.id}
                      className="skill-item-row"
                      onClick={() => scrollToIndex(index)}
                      animate={{
                        opacity: isActive ? 1 : Math.max(0.12, 0.45 - Math.abs(index - activeIndex) * 0.12),
                        scale: isActive ? 1.05 : 0.94,
                        // (blur filter removed: animating blur() on 26 rows forced costly repaints;
                        // the opacity falloff above already de-emphasises distant rows)
                      }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                      {/* Skill Index Number */}
                      <span
                        style={{
                          fontFamily: "ui-sans-serif, system-ui, sans-serif",
                          fontSize: isActive ? "1.1rem" : "0.92rem",
                          fontWeight: isActive ? 700 : 500,
                          color: isActive ? "#ffffff" : "rgba(255,255,255,0.38)",
                          letterSpacing: "0.05em",
                          minWidth: "32px",
                          display: "inline-block",
                        }}
                      >
                        {skill.num}
                      </span>

                      {/* Vector Icon */}
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: isActive ? "#ffffff" : "rgba(255,255,255,0.5)",
                          transform: isActive ? "scale(1.15)" : "scale(0.95)",
                          transition: "transform 0.25s ease, color 0.25s ease",
                        }}
                      >
                        {skill.icon}
                      </span>

                      {/* Skill Name */}
                      <span
                        style={{
                          fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif",
                          fontSize: isActive ? "1.35rem" : "1.05rem",
                          fontWeight: isActive ? 800 : 500,
                          color: isActive ? "#ffffff" : "rgba(255,255,255,0.48)",
                          letterSpacing: "0.05em",
                          // colour only: animating font-size forced a layout every frame
                          transition: "color 0.25s ease",
                        }}
                      >
                        {skill.name}
                      </span>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};
