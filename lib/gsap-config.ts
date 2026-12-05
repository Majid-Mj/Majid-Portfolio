/**
 * GSAP Global Configuration
 * Centralizes GSAP plugin registration and default settings
 */

// This file is imported once in layout.tsx to register plugins
export const GSAP_DEFAULTS = {
  ease: "power3.out",
  duration: 0.8,
  stagger: 0.08,
};

export const SCROLL_TRIGGER_DEFAULTS = {
  start: "top 85%",
  end: "bottom 20%",
  toggleActions: "play none none reverse",
};

/**
 * Hero animation config
 */
export const HERO_ANIMATION = {
  name: {
    y: 110,
    opacity: 0,
    duration: 1,
    ease: "power4.out",
    stagger: 0.04,
  },
  subtitle: {
    y: 20,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
    delay: 0.8,
  },
  cta: {
    y: 20,
    opacity: 0,
    duration: 0.6,
    ease: "power3.out",
    stagger: 0.1,
    delay: 1.2,
  },
};

/**
 * Section animation config
 */
export const SECTION_ANIMATION = {
  heading: {
    y: 60,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
  },
  content: {
    y: 40,
    opacity: 0,
    duration: 0.7,
    ease: "power3.out",
    stagger: 0.1,
  },
  cards: {
    y: 60,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
    stagger: 0.15,
  },
};
