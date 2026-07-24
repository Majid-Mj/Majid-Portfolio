"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Home", id: "hero" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Works", id: "projects" },
  { label: "Contact", id: "contact" },
];

const scrollTo = (id: string) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  // lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <style>{`
        .nav-icon-btn {
          position: fixed;
          top: 2.2rem;
          right: 2.5rem;
        }

        .nav-icon-btn:hover {
          background: rgba(255, 255, 255, 0.15) !important;
          box-shadow: 0 0 20px rgba(255, 255, 255, 0.2) !important;
          transform: scale(1.08);
        }

        @media (max-width: 768px) {
          .nav-icon-btn {
            top: 1.2rem !important;
            right: 1.2rem !important;
            width: 42px !important;
            height: 42px !important;
          }
        }
      `}</style>

      {/* Fixed hamburger icon button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="nav-icon-btn"
          style={{
            zIndex: 1000,
            width: "46px",
            height: "46px",
            borderRadius: "50%",
            background: "rgba(0, 0, 0, 0.4)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            border: "none",
            cursor: "pointer",
            color: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0.25s ease",
            padding: 0,
          }}
        >
          <Menu size={20} strokeWidth={1.8} />
        </button>
      )}

      {/* Full-screen overlay menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 1001,
              background: "#080808",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "0 8vw",
            }}
          >
            {/* Close button */}
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="nav-icon-btn"
              style={{
                zIndex: 1002,
                width: "46px",
                height: "46px",
                borderRadius: "50%",
                background: "rgba(255, 255, 255, 0.08)",
                border: "none",
                cursor: "pointer",
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.25s ease",
                padding: 0,
              }}
            >
              <X size={20} strokeWidth={2} />
            </button>

            {/* Nav links */}
            <nav style={{ maxWidth: "800px" }}>
              {links.map((link, i) => (
                <motion.div
                  key={link.id}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.08)", padding: "1.2rem 0" }}
                >
                  <button
                    onClick={() => {
                      setOpen(false);
                      setTimeout(() => scrollTo(link.id), 400);
                    }}
                    style={{
                      background: "transparent",
                      border: "none",
                      cursor: "pointer",
                      textAlign: "left",
                      width: "100%",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-playfair), 'Playfair Display', Georgia, serif",
                        fontSize: "clamp(2rem, 7vw, 5rem)",
                        fontWeight: 900,
                        color: "#fff",
                        letterSpacing: "-0.02em",
                        lineHeight: 1,
                      }}
                    >
                      {link.label}
                    </span>
                    <span
                      style={{
                        fontFamily: "ui-sans-serif, system-ui, sans-serif",
                        fontSize: "0.75rem",
                        color: "rgba(255,255,255,0.3)",
                        letterSpacing: "0.1em",
                      }}
                    >
                      0{i + 1}
                    </span>
                  </button>
                </motion.div>
              ))}
            </nav>

            {/* Bottom socials */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              style={{
                position: "absolute",
                bottom: "3rem",
                left: "8vw",
                display: "flex",
                gap: "2rem",
              }}
            >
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
                    fontFamily: "ui-sans-serif, system-ui, sans-serif",
                    fontSize: "0.7rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.4)",
                    textDecoration: "none",
                  }}
                >
                  {s.label}
                </a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
