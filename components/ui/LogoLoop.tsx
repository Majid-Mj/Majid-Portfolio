"use client";

import React from "react";
import "./LogoLoop.css";

export const defaultSkills: string[] = [
  "React",
  "Redux",
  "DotNetCore",
  "Dapper",
  "SqlServer",
  "EFCore",
  "ADO.Net",
  "Azure",
  "AWS",
  "Docker",
  "Kubernetes",
  "Git",
  "GitHub",
];

export const LogoLoop = ({
  skills = defaultSkills,
  speed = 22,
  gap = 36,
}: {
  skills?: string[];
  speed?: number;
  gap?: number;
}) => {
  // Duplicate skills list 4 times for seamless infinite hardware loop
  const quadSkills = [...skills, ...skills, ...skills, ...skills];

  return (
    <div
      className="logoloop"
      style={{
        position: "relative",
        overflow: "hidden",
        width: "100%",
        padding: "0.6rem 0",
        background: "transparent",
        userSelect: "none",
      }}
    >
      <div
        className="logoloop__track"
        style={{
          display: "flex",
          width: "max-content",
          willChange: "transform",
          animationDuration: `${speed}s`,
        }}
      >
        <ul
          className="logoloop__list"
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            listStyle: "none",
            listStyleType: "none",
            margin: 0,
            padding: 0,
            gap: `${gap}px`,
          }}
        >
          {quadSkills.map((skillName, itemIndex) => (
            <li
              key={itemIndex}
              className="logoloop__item"
              style={{
                flex: "0 0 auto",
                display: "inline-flex",
                alignItems: "center",
                whiteSpace: "nowrap",
                listStyleType: "none",
              }}
            >
              <span>{skillName}</span>
              <span
                style={{
                  opacity: 0.5,
                  marginLeft: `${gap}px`,
                  fontSize: "0.75rem",
                  verticalAlign: "middle",
                }}
              >
                •
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
