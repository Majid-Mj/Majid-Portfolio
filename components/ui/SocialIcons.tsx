"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Instagram, Mail } from "lucide-react";

export interface SocialItem {
  name: string;
  url: string;
  icon: React.ElementType;
  color: string;
  bgGradient?: string;
}

const defaultSocials: SocialItem[] = [
  {
    name: "GitHub",
    url: "https://github.com/Majid-Mj",
    icon: Github,
    color: "#ffffff",
    bgGradient: "rgba(255, 255, 255, 0.15)",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/abdul-majid-v-p-590209387/",
    icon: Linkedin,
    color: "#0A66C2",
    bgGradient: "rgba(10, 102, 194, 0.25)",
  },
  {
    name: "Instagram",
    url: "https://instagram.com/",
    icon: Instagram,
    color: "#E4405F",
    bgGradient: "linear-gradient(45deg, rgba(240, 148, 51, 0.3), rgba(220, 39, 67, 0.3), rgba(188, 24, 136, 0.3))",
  },
  {
    name: "Email",
    url: "mailto:majidvp501@gmail.com",
    icon: Mail,
    color: "#FF7A00",
    bgGradient: "rgba(255, 122, 0, 0.25)",
  },
];

export const SocialIcons = ({
  socials = defaultSocials,
  size = 46,
  gap = "0.85rem",
}: {
  socials?: SocialItem[];
  size?: number;
  gap?: string;
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: gap,
      }}
    >
      {socials.map((item, index) => {
        const Icon = item.icon;
        const isHovered = hoveredIndex === index;

        return (
          <div key={item.name} style={{ position: "relative" }}>
            {/* Animated Tooltip */}
            <AnimatePresence>
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.85 }}
                  animate={{ opacity: 1, y: -42, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.85 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  style={{
                    position: "absolute",
                    left: "50%",
                    transform: "translateX(-50%)",
                    whiteSpace: "nowrap",
                    padding: "0.3rem 0.75rem",
                    borderRadius: "6px",
                    background: "#ffffff",
                    color: "#000000",
                    fontSize: "0.72rem",
                    fontWeight: 600,
                    letterSpacing: "0.04em",
                    boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
                    pointerEvents: "none",
                    zIndex: 30,
                  }}
                >
                  {item.name}
                  {/* Tooltip Arrow */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "-4px",
                      left: "50%",
                      transform: "translateX(-50%) rotate(45deg)",
                      width: "8px",
                      height: "8px",
                      background: "#ffffff",
                    }}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Social Button Icon */}
            <motion.a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              whileHover={{ y: -5, scale: 1.12 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: "spring", stiffness: 350, damping: 18 }}
              style={{
                width: `${size}px`,
                height: `${size}px`,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: isHovered
                  ? item.bgGradient || "rgba(255, 255, 255, 0.15)"
                  : "rgba(255, 255, 255, 0.06)",
                border: isHovered
                  ? `1px solid ${item.color}`
                  : "1px solid rgba(255, 255, 255, 0.15)",
                color: isHovered ? item.color : "#ffffff",
                boxShadow: isHovered
                  ? `0 0 20px ${item.color}40, 0 4px 12px rgba(0,0,0,0.3)`
                  : "none",
                textDecoration: "none",
                cursor: "pointer",
                transition: "background 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
              }}
            >
              <motion.div
                animate={{ rotate: isHovered ? 12 : 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
              >
                <Icon size={Math.round(size * 0.46)} strokeWidth={1.8} />
              </motion.div>
            </motion.a>
          </div>
        );
      })}
    </div>
  );
};

export default SocialIcons;
