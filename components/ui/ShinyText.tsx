"use client";

import React from "react";

interface ShinyTextProps {
  text?: string;
  children?: React.ReactNode;
  disabled?: boolean;
  speed?: number; // duration in seconds (e.g. 3 for fast, 5 for slow)
  shineWidth?: number; // width percentage of the light beam (e.g. 15 for sharp, 40 for wide)
  baseColor?: string; // base text color shade
  shineColor?: string; // highlight beam color
  className?: string;
  style?: React.CSSProperties;
}

export const ShinyText: React.FC<ShinyTextProps> = ({
  text,
  children,
  disabled = false,
  speed = 4.5,
  shineWidth = 30,
  baseColor = "rgba(255, 255, 255, 0.45)",
  shineColor = "rgba(255, 255, 255, 1)",
  className = "",
  style = {},
}) => {
  const animationDuration = `${speed}s`;
  const leftStop = `${Math.max(0, 50 - shineWidth / 2)}%`;
  const rightStop = `${Math.min(100, 50 + shineWidth / 2)}%`;

  return (
    <>
      <style>{`
        @keyframes shinyTextSweep {
          0% {
            background-position: 100% 0;
          }
          100% {
            background-position: -100% 0;
          }
        }

        .shiny-text-effect {
          background: linear-gradient(
            120deg,
            ${baseColor} ${leftStop},
            ${shineColor} 50%,
            ${baseColor} ${rightStop}
          );
          background-size: 200% 100%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          display: inline-block;
          animation: shinyTextSweep ${animationDuration} linear infinite;
        }

        .shiny-text-effect.disabled {
          animation: none;
          color: #ffffff;
          -webkit-text-fill-color: #ffffff;
        }
      `}</style>
      <span
        className={`shiny-text-effect ${disabled ? "disabled" : ""} ${className}`}
        style={{ animationDuration, ...style }}
      >
        {children || text}
      </span>
    </>
  );
};
