"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, animate, stagger } from "framer-motion";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import emailjs from "@emailjs/browser";

export const ContactSection = () => {
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<string>("Freelance / Contract");
  const [preferredMethod, setPreferredMethod] = useState<"Email" | "WhatsApp">("Email");
  const [contactInfo, setContactInfo] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  // Portal animation for buttons on hover
  const handleButtonHover = async (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const letters = Array.from(button.querySelectorAll<HTMLElement>(".portal-letter"));
    if (letters.length === 0 || button.dataset.portalAnimating) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    button.dataset.portalAnimating = "1";
    try {
      // Letters slide up and out, then re-enter from below.
      await animate(letters, { y: ["0%", "-110%"] }, { duration: 0.18, delay: stagger(0.02), ease: "easeIn" });
      await animate(letters, { y: ["110%", "0%"] }, { duration: 0.22, delay: stagger(0.02), ease: "easeOut" });
    } finally {
      delete button.dataset.portalAnimating;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactInfo.trim()) {
      setError(
        preferredMethod === "Email"
          ? "Please enter your email address so I can get back to you."
          : "Please enter your WhatsApp number so I can reach out to you."
      );
      return;
    }

    setError("");
    setLoading(true);

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "";
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "";
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "";

    const templateParams = {
      from_name: name || "Anonymous",
      from_country: country || "Not specified",
      topic: selectedTopic,
      preferred_method: preferredMethod,
      contact_info: contactInfo,
      message: message || "No message provided",
    };

    // If credentials exist, send via EmailJS
    if (serviceId && templateId && publicKey) {
      try {
        await emailjs.send(serviceId, templateId, templateParams, publicKey);
        setSubmitted(true);
      } catch (err: any) {
        console.error("EmailJS sending error:", err);
        setError("Failed to send message. Please check your EmailJS configuration.");
      } finally {
        setLoading(false);
      }
    } else {
      // Fallback preview mode when keys aren't set in env yet
      setTimeout(() => {
        setSubmitted(true);
        setLoading(false);
      }, 600);
    }
  };

  // Helper component to render Portal Masked Letters inside buttons with descendant breathing room
  const PortalButtonText = ({ text }: { text: string }) => {
    return (
      <span style={{ display: "inline-flex", flexWrap: "nowrap", alignItems: "center" }}>
        {text.split("").map((char, index) => {
          if (char === " ") {
            return (
              <span key={index} style={{ whiteSpace: "pre" }}>
                {" "}
              </span>
            );
          }
          return (
            <span
              key={index}
              className="portal-mask"
              style={{
                display: "inline-block",
                overflow: "hidden",
                position: "relative",
                lineHeight: 1.25,
                paddingBottom: "0.22em",
                marginBottom: "-0.22em",
                paddingTop: "0.05em",
                marginTop: "-0.05em",
              }}
            >
              <span
                className="portal-letter"
                style={{
                  display: "inline-block",
                  willChange: "transform",
                }}
              >
                {char}
              </span>
            </span>
          );
        })}
      </span>
    );
  };

  return (
    <section
      id="contact"
      style={{
        background: "transparent",
        color: "#ffffff",
        padding: "0.5rem 6vw 3.5rem",
        position: "relative",
        boxSizing: "border-box",
      }}
    >
      <div style={{ maxWidth: "1220px", width: "100%", margin: "0 auto" }}>
        
        {/* Section Heading matching My Services style */}
        <div style={{ marginBottom: "2.2rem" }}>
          <p
            style={{
              textTransform: "uppercase",
              letterSpacing: "0.15em",
              fontSize: "0.78rem",
              color: "rgba(255, 255, 255, 0.6)",
              fontWeight: 600,
              margin: "0 0 0.4rem 0",
            }}
          >
            Get In Touch
          </p>
          <h2
            style={{
              fontSize: "clamp(2.4rem, 5vw, 4.8rem)",
              fontWeight: 900,
              color: "#ffffff",
              margin: 0,
              lineHeight: 0.95,
              letterSpacing: "-0.03em",
              textTransform: "uppercase",
              fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif",
            }}
          >
            Let&apos;s Connect
          </h2>
        </div>

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "2rem",
              }}
            >
              {/* Interactive Paragraph Form */}
              <div
                style={{
                  fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif",
                  fontSize: "clamp(1.3rem, 2.5vw, 2.1rem)",
                  fontWeight: 300,
                  lineHeight: 1.75,
                  letterSpacing: "-0.015em",
                  color: "#ffffff",
                }}
              >
                {/* Line 1 */}
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "0.5rem 0.8rem", marginBottom: "1rem" }}>
                  <span>Hey, Abdul Majid! My name is</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="dark-contact-input dark-contact-input-light-line"
                    style={{ minWidth: "165px" }}
                  />
                  <span>and I am from</span>
                  <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="Country"
                    className="dark-contact-input dark-contact-input-light-line"
                    style={{ minWidth: "140px" }}
                  />
                </div>

                {/* Line 2: Connect about pills with Portal Animation */}
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.6rem 0.8rem", marginBottom: "1rem" }}>
                  <span>Let&apos;s connect about</span>
                  {[
                    "Full-Time Role",
                    "Freelance / Contract",
                    "Building a Product",
                  ].map((topic) => {
                    const isSelected = selectedTopic === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setSelectedTopic(topic)}
                        onMouseEnter={handleButtonHover}
                        className={`dark-contact-pill ${isSelected ? "active" : ""}`}
                      >
                        <PortalButtonText text={topic} />
                      </button>
                    );
                  })}
                </div>

                {/* Line 3: Email vs WhatsApp Dynamic Input */}
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.6rem 0.8rem", marginBottom: "1rem" }}>
                  <span>We can talk in more detail at</span>
                  <input
                    type={preferredMethod === "Email" ? "email" : "tel"}
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder={preferredMethod === "Email" ? "your email" : "your WhatsApp number"}
                    className="dark-contact-input dark-contact-input-light-line"
                    style={{ minWidth: "240px" }}
                  />
                  <div style={{ display: "inline-flex", gap: "0.5rem" }}>
                    {(["WhatsApp", "Email"] as const).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPreferredMethod(method)}
                        onMouseEnter={handleButtonHover}
                        className={`dark-contact-pill ${preferredMethod === method ? "active" : ""}`}
                      >
                        <PortalButtonText text={method} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Line 4: Message */}
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "0.5rem 0.8rem" }}>
                  <span>In short,</span>
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type your message"
                    className="dark-contact-input dark-contact-input-bold-line dark-contact-input-wide"
                  />
                </div>
              </div>

              {error && (
                <div style={{ color: "#FF6B6B", fontSize: "0.9rem", fontWeight: 500 }}>
                  {error}
                </div>
              )}

              {/* Big Action Submit Button with Portal Animation */}
              <div style={{ marginTop: "2rem" }}>
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover="hover"
                  whileTap={{ scale: 0.98 }}
                  onMouseEnter={handleButtonHover}
                  style={{
                    background: "none",
                    border: "none",
                    padding: 0,
                    cursor: loading ? "wait" : "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.9rem",
                    color: "#ffffff",
                    fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif",
                    fontSize: "clamp(2.6rem, 5.8vw, 4.8rem)",
                    fontWeight: 400,
                    letterSpacing: "-0.03em",
                    lineHeight: 1,
                    opacity: loading ? 0.7 : 1,
                  }}
                >
                  <span>
                    <PortalButtonText text={loading ? "Sending..." : "Send message"} />
                  </span>
                  <motion.span
                    variants={{
                      hover: { x: 8, y: -8 },
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    style={{ display: "inline-block", color: "#ffffff" }}
                  >
                    {loading ? (
                      <Loader2 size={50} className="animate-spin" />
                    ) : (
                      <ArrowUpRight size={60} strokeWidth={2.2} />
                    )}
                  </motion.span>
                </motion.button>
              </div>
            </motion.form>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{
                padding: "2.5rem 0",
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "1.1rem",
              }}
            >
              <div
                style={{
                  width: "60px",
                  height: "60px",
                  borderRadius: "50%",
                  background: "#ffffff",
                  color: "#000000",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Check size={30} strokeWidth={2.5} />
              </div>
              <h3 style={{ fontSize: "clamp(1.7rem, 3.2vw, 2.7rem)", fontWeight: 700, margin: 0, color: "#ffffff" }}>
                Message Sent!
              </h3>
              <p style={{ fontSize: "1rem", color: "rgba(255, 255, 255, 0.7)", maxWidth: "480px", margin: 0 }}>
                Thank you for reaching out, {name || "friend"}! I&apos;ll get back to you at {contactInfo || preferredMethod} as soon as possible.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                onMouseEnter={handleButtonHover}
                className="dark-contact-pill active"
                style={{ marginTop: "0.6rem" }}
              >
                <PortalButtonText text="Send another message" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer info line at very bottom */}
        <div
          style={{
            marginTop: "3.5rem",
            paddingTop: "1.2rem",
            borderTop: "1px solid rgba(255, 255, 255, 0.08)",
            textAlign: "center",
            fontFamily: "ui-sans-serif, system-ui, sans-serif",
            fontSize: "0.82rem",
            color: "rgba(255, 255, 255, 0.45)",
          }}
        >
          Or just write me at{" "}
          <a
            href="mailto:majidvp501@gmail.com"
            style={{ color: "#ffffff", fontWeight: 600, textDecoration: "underline" }}
          >
            majidvp501@gmail.com
          </a>{" "}
          · or WhatsApp{" "}
          <a
            href="https://wa.me/7510851668"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#ffffff", fontWeight: 600, textDecoration: "underline" }}
          >
            +91 7510851668
          </a>
        </div>
      </div>

      <style>{`
        .dark-contact-input {
          background: transparent !important;
          border: none !important;
          border-radius: 0 !important;
          padding: 0 0.18rem 0.18rem 0.18rem !important;
          font-family: inherit !important;
          font-size: inherit !important;
          font-weight: 300 !important;
          color: #ffffff !important;
          outline: none !important;
          transition: border-color 0.25s ease !important;
        }

        .dark-contact-input-light-line {
          border-bottom: 1.5px solid rgba(255, 255, 255, 0.3) !important;
        }

        .dark-contact-input-light-line::placeholder {
          color: rgba(255, 255, 255, 0.4) !important;
          font-weight: 300 !important;
        }

        .dark-contact-input-light-line:focus {
          border-bottom-color: #ffffff !important;
        }

        .dark-contact-input-bold-line {
          border-bottom: 1.5px solid #ffffff !important;
        }

        .dark-contact-input-bold-line::placeholder {
          color: rgba(255, 255, 255, 0.4) !important;
          font-weight: 300 !important;
        }

        .dark-contact-input-wide {
          flex: 1;
          min-width: 240px;
        }

        .dark-contact-pill {
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.25);
          border-radius: 9999px;
          padding: 0.5rem 1.45rem;
          font-family: ui-sans-serif, system-ui, sans-serif;
          font-size: clamp(0.9rem, 1.5vw, 1.1rem);
          font-weight: 400;
          color: rgba(255, 255, 255, 0.85);
          cursor: pointer;
          transition: all 0.2s ease;
          user-select: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          white-space: nowrap;
        }

        .dark-contact-pill:hover {
          border-color: rgba(255, 255, 255, 0.6);
          color: #ffffff;
        }

        .dark-contact-pill.active {
          background: #ffffff;
          color: #000000;
          border-color: #ffffff;
          font-weight: 600;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </section>
  );
};
