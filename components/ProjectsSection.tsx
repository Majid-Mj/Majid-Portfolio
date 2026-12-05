"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight, MoveHorizontal } from "lucide-react";
import Image from "next/image";
import gsap from "gsap";

interface Project {
  id: number;
  badge?: string;
  namePart1: string;
  namePart2: string;
  subtitle: string;
  year: string;
  category: string;
  tech: string[];
  description: string;
  link: string;
  coverImage: string;
  gradientBg: string;
}

const BASE_PROJECTS: Project[] = [
  {
    id: 1,
    badge: "Featured",
    namePart1: "CodeClash",
    namePart2: "",
    subtitle:
      "CodeClash is a real-time competitive coding platform where users battle head-to-head on timed problems with ELO matchmaking, sandboxed execution, and an AI chatbot.",
    year: "2024",
    category: "Full Stack",
    tech: ["React", "TypeScript", "ASP.NET Core", "SignalR", "Tailwind CSS"],
    description:
      "A next-generation technical screening and competitive coding platform. Features real-time coding battles, automated skill mapping, GenAI gap analysis, and instant evaluation.",
    link: "https://codeclash.io",
    coverImage: "/projects/codeclash.png",
    gradientBg: "linear-gradient(135deg, #0b0f17 0%, #1e1b4b 100%)",
  },
  {
    id: 2,
    badge: "New",
    namePart1: "EBoost",
    namePart2: "",
    subtitle: "Modern high-conversion E-commerce platform with Stripe checkout & real-time inventory.",
    year: "2024",
    category: "E-Commerce",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Stripe"],
    description:
      "A modern, high-performance E-commerce store platform. Features seamless product catalog browsing, instant search filtering, real-time cart state, secure Stripe payment processing, and responsive mobile-first UI.",
    link: "https://github.com/Majid-Mj",
    coverImage: "/projects/ecommerce.png",
    gradientBg: "linear-gradient(135deg, #111827 0%, #1f2937 100%)",
  },
  {
    id: 3,
    badge: "Featured",
    namePart1: "VeloSync",
    namePart2: "",
    subtitle:
      "A full-stack multi-warehouse inventory optimization system with real-time tracking, AI-powered demand forecasting, and role-based access across three user types.",
    year: "2024",
    category: "Full Stack",
    tech: ["React", "TypeScript", "ASP.NET Core", "SignalR", "Redis"],
    description:
      "A high-speed real-time data synchronization and workflow automation engine built for high-throughput applications. Features live state syncing, resilient queue management, and interactive dashboard monitoring.",
    link: "https://github.com/Majid-Mj",
    coverImage: "/projects/velosync.png",
    gradientBg: "linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)",
  },
];

// Replicated list for continuous infinite loop arc carousel
const REPEAT_COUNT = 8;
const SLOTS = Array.from({ length: BASE_PROJECTS.length * REPEAT_COUNT }, (_, i) => {
  const project = BASE_PROJECTS[i % BASE_PROJECTS.length];
  return { ...project, slotIndex: i };
});

const ANGLE_STEP = 8.0; // exact 8deg from codapress.co.uk CSS
const ARC_RADIUS = 2800; // exact 2800px from codapress.co.uk CSS
const LOOP_SPAN = BASE_PROJECTS.length * ANGLE_STEP; // degrees per full project loop

// ── Card 3D Tilt Cover ────────────────────────────────────────────────────────
const BookCardCover = ({
  src,
  alt,
  gradientBg,
}: {
  src: string;
  alt: string;
  gradientBg: string;
}) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 14, ry: x * 14 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: "600px",
        perspectiveOrigin: "center center",
        width: "100%",
        aspectRatio: "224 / 335",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "8px",
          overflow: "hidden",
          border: "none",
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: "transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
          transformStyle: "preserve-3d",
          position: "relative",
          background: gradientBg,
          boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.7)",
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
        }}
      >
        {/* next/image serves resized AVIF/WebP instead of the ~1MB source PNGs */}
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 414px) 70vw, 290px"
          quality={80}
          draggable={false}
          style={{
            objectFit: "cover",
            display: "block",
            pointerEvents: "none",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "translateZ(0)",
          }}
        />
      </div>
    </div>
  );
};

export const ProjectsSection = () => {
  // Physics rotation state
  const rotationRef = useRef<number>(0);
  const targetRotationRef = useRef<number>(0);
  const velocityRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);
  const startXRef = useRef<number>(0);
  const startRotationRef = useRef<number>(0);
  const dragDistanceRef = useRef<number>(0);
  const lastXRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);

  const ringRef = useRef<HTMLDivElement>(null);

  // On-demand interpolation loop: runs only while the ring is moving and
  // stops itself once it settles. Call wake() on any interaction.
  const animFrameRef = useRef<number | null>(null);
  const wakeRef = useRef<() => void>(() => {});
  const wake = () => wakeRef.current();

  useEffect(() => {
    const loop = () => {
      // Linear interpolation to target rotation
      if (!isDraggingRef.current) {
        // Inertia decay on release
        targetRotationRef.current += velocityRef.current;
        velocityRef.current *= 0.94; // silky smooth momentum decay
      }

      // Butter-smooth spring interpolation (0.14 lerp speed for responsive feel)
      rotationRef.current += (targetRotationRef.current - rotationRef.current) * 0.14;

      // Infinite rotation wrap
      if (rotationRef.current > LOOP_SPAN * 2) {
        rotationRef.current -= LOOP_SPAN;
        targetRotationRef.current -= LOOP_SPAN;
      } else if (rotationRef.current < -LOOP_SPAN * 2) {
        rotationRef.current += LOOP_SPAN;
        targetRotationRef.current += LOOP_SPAN;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `rotate3d(0, 0, 1, ${rotationRef.current}deg)`;
      }

      const settled =
        !isDraggingRef.current &&
        Math.abs(velocityRef.current) < 0.001 &&
        Math.abs(targetRotationRef.current - rotationRef.current) < 0.001 &&
        !gsap.isTweening(targetRotationRef);

      if (settled) {
        velocityRef.current = 0;
        rotationRef.current = targetRotationRef.current;
        if (ringRef.current) {
          ringRef.current.style.transform = `rotate3d(0, 0, 1, ${rotationRef.current}deg)`;
        }
        animFrameRef.current = null;
        return;
      }

      animFrameRef.current = requestAnimationFrame(loop);
    };

    wakeRef.current = () => {
      if (animFrameRef.current === null) {
        animFrameRef.current = requestAnimationFrame(loop);
      }
    };

    wakeRef.current(); // render initial position once
    return () => {
      if (animFrameRef.current !== null) cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
      wakeRef.current = () => {};
    };
  }, []);

  // Mouse Wheel Scroll Handler (Smooth horizontal wheel spinning)
  const handleWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault();
      const delta = (e.deltaX / 100) * 6;
      targetRotationRef.current -= delta;
      wake();
    }
  };

  // Pointer Drag Handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    startXRef.current = e.clientX;
    lastXRef.current = e.clientX;
    lastTimeRef.current = performance.now();
    startRotationRef.current = targetRotationRef.current;
    dragDistanceRef.current = 0;
    velocityRef.current = 0;
    wake();
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;

    const deltaX = e.clientX - startXRef.current;
    dragDistanceRef.current = Math.abs(deltaX);

    // Silky responsive angle tracking
    const angleDelta = (deltaX / window.innerWidth) * 32;
    targetRotationRef.current = startRotationRef.current + angleDelta;

    // Calculate momentum velocity on release
    const now = performance.now();
    const dt = now - lastTimeRef.current;
    if (dt > 8) {
      const stepDeltaX = e.clientX - lastXRef.current;
      velocityRef.current = (stepDeltaX / window.innerWidth) * 8;
      lastXRef.current = e.clientX;
      lastTimeRef.current = now;
    }
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
    wake(); // let inertia play out, then the loop stops itself
  };

  const slideBy = (step: number) => {
    const nextTarget = targetRotationRef.current + step;
    velocityRef.current = 0;
    gsap.to(targetRotationRef, {
      current: nextTarget,
      duration: 0.5,
      ease: "power2.out",
    });
    wake();
  };

  const slideLeft = () => slideBy(ANGLE_STEP);
  const slideRight = () => slideBy(-ANGLE_STEP);

  const centerIndexOffset = Math.floor(SLOTS.length / 2);

  return (
    <>
      <section
        id="projects"
        style={{
          padding: "5rem 0 3rem",
          borderTop: "1px solid rgba(255,255,255,0.08)",
          background: "transparent",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* ── Top Header Row ── */}
        <div
          style={{
            padding: "0 6vw",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "2rem",
          }}
        >
          <h2
            style={{
              fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
              fontSize: "clamp(2.2rem, 5vw, 4.5rem)",
              fontWeight: 900,
              margin: 0,
              letterSpacing: "-0.03em",
              lineHeight: 1,
              color: "#ffffff",
            }}
          >
            Selected Works
          </h2>
        </div>

        {/* ── Arc Carousel Viewport (Mobile responsive 3D Arc Ring) ── */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "620px",
            overflow: "hidden",
            cursor: "grab",
            touchAction: "pan-y",
            userSelect: "none",
          }}
          className="active:cursor-grabbing"
          onWheel={handleWheel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          {/* ── Rotating Arc Ring ── */}
          <div
            ref={ringRef}
            style={{
              position: "absolute",
              top: "20px",
              left: "50%",
              width: "clamp(220px, 70vw, 290px)",
              marginLeft: "calc(clamp(220px, 70vw, 290px) / -2)",
              transformOrigin: `50% ${ARC_RADIUS}px`,
              willChange: "transform",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
          >
            {SLOTS.map((slot) => {
              const slotAngle = (slot.slotIndex - centerIndexOffset) * ANGLE_STEP;

              return (
                <div
                  key={`${slot.slotIndex}`}
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: `${ARC_RADIUS}px`,
                    transformOrigin: `50% ${ARC_RADIUS}px`,
                    transform: `rotate(${slotAngle}deg)`,
                    willChange: "transform",
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    {/* 3D Tilt Card Cover Box */}
                    <BookCardCover
                      src={slot.coverImage}
                      alt={`${slot.namePart1} ${slot.namePart2}`}
                      gradientBg={slot.gradientBg}
                    />

                    {/* Text Block Below Cover */}
                    <div style={{ marginTop: "1.1rem" }}>
                      <h3
                        style={{
                          fontFamily:
                            "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
                          fontSize: "1.1rem",
                          fontWeight: 700,
                          color: "#ffffff",
                          margin: 0,
                          lineHeight: 1.25,
                        }}
                      >
                        {slot.namePart1} {slot.namePart2}
                      </h3>

                      <p
                        style={{
                          fontFamily:
                            "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
                          fontSize: "0.88rem",
                          color: "#8F8F8F",
                          lineHeight: 1.35,
                          margin: "0.4rem 0 0",
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {slot.subtitle}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Bottom Controls & Drag Hint Bar ── */}
        <div
          style={{
            padding: "1.5rem 6vw 0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          {/* Drag instruction indicator */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.6rem",
              color: "#8F8F8F",
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
              fontSize: "0.75rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            <MoveHorizontal size={16} />
            <span>Drag or use arrows to browse</span>
          </div>

          {/* Left / Right Navigation Buttons */}
          <div style={{ display: "flex", gap: "0.6rem" }}>
            <button
              onClick={slideLeft}
              aria-label="Previous card"
              style={{
                background: "rgba(255, 255, 255, 0.08)",
                border: "none",
                width: "40px",
                height: "40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#ffffff",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#ffffff";
                e.currentTarget.style.color = "#000000";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.08)";
                e.currentTarget.style.color = "#ffffff";
              }}
            >
              <ChevronLeft size={20} />
            </button>

            <button
              onClick={slideRight}
              aria-label="Next card"
              style={{
                background: "rgba(255, 255, 255, 0.08)",
                border: "none",
                width: "40px",
                height: "40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#ffffff",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#ffffff";
                e.currentTarget.style.color = "#000000";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.08)";
                e.currentTarget.style.color = "#ffffff";
              }}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
