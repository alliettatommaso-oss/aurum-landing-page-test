"use client";

import { motion } from "framer-motion";
import { tokens, labelStyle } from "../tokens";
import { fadeInContainer, fadeInItem } from "../motion";

type Feature = {
  title: string;
  copy: string;
  icon: React.ReactNode;
};

const iconProps = {
  width: 32,
  height: 32,
  viewBox: "0 0 32 32",
  fill: "none",
  stroke: tokens.accent,
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const features: Feature[] = [
  {
    title: "Polarized Optics",
    copy: "Triple-layer polarized lenses eliminate glare without distorting true color.",
    icon: (
      <svg {...iconProps}>
        <circle cx="11" cy="16" r="7" />
        <circle cx="21" cy="16" r="7" />
        <path d="M18 16h-4" />
      </svg>
    ),
  },
  {
    title: "Titanium Frames",
    copy: "Aerospace-grade titanium, half the weight of standard alloy, built to outlast trends.",
    icon: (
      <svg {...iconProps}>
        <path d="M16 4l11 6.5v11L16 28 5 21.5v-11L16 4z" />
      </svg>
    ),
  },
  {
    title: "UV400 Protection",
    copy: "Full-spectrum UVA/UVB defense engineered into every lens, not coated on after.",
    icon: (
      <svg {...iconProps}>
        <circle cx="16" cy="16" r="6" />
        <path d="M16 3v4M16 25v4M3 16h4M25 16h4M7 7l2.8 2.8M22.2 22.2L25 25M25 7l-2.8 2.8M9.8 22.2L7 25" />
      </svg>
    ),
  },
  {
    title: "Handcrafted Acetate",
    copy: "Each frame is cut and polished by hand from Italian bio-acetate.",
    icon: (
      <svg {...iconProps}>
        <path d="M16 3l6 6-6 20-6-20 6-6z" />
        <path d="M10 9h12" />
      </svg>
    ),
  },
  {
    title: "Anti-Reflective Coating",
    copy: "A multi-layer coating cuts internal reflection for uncompromised clarity in any light.",
    icon: (
      <svg {...iconProps}>
        <path d="M6 12l10-6 10 6-10 6-10-6z" />
        <path d="M6 18l10 6 10-6" />
      </svg>
    ),
  },
  {
    title: "Lifetime Warranty",
    copy: "Every pair is backed by a lifetime structural warranty, no fine print.",
    icon: (
      <svg {...iconProps}>
        <path d="M16 4l9 4v7c0 6-4 10-9 13-5-3-9-7-9-13v-7l9-4z" />
        <path d="M12 16l3 3 5-6" />
      </svg>
    ),
  },
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      style={{
        background: tokens.background,
        padding: "clamp(4rem, 10vw, 8rem) clamp(1.5rem, 6vw, 5rem)",
      }}
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeInContainer}
        style={{ maxWidth: "1200px", margin: "0 auto" }}
      >
        <motion.span
          variants={fadeInItem}
          style={{ ...labelStyle, display: "block", marginBottom: "1rem" }}
        >
          The Difference
        </motion.span>
        <motion.h2
          variants={fadeInItem}
          style={{
            fontFamily: tokens.fontDisplay,
            fontWeight: 400,
            fontSize: "clamp(2rem, 4vw, 3.5rem)",
            color: tokens.textPrimary,
            marginBottom: "clamp(2.5rem, 6vw, 4.5rem)",
            maxWidth: "700px",
          }}
        >
          Engineered for Clarity
        </motion.h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "2.5rem",
          }}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={fadeInItem}
              style={{
                borderTop: `1px solid ${tokens.borderSubtle}`,
                paddingTop: "1.75rem",
              }}
            >
              <div style={{ marginBottom: "1.25rem" }}>{feature.icon}</div>
              <h3
                style={{
                  fontFamily: tokens.fontBody,
                  fontWeight: 500,
                  fontSize: "1.1rem",
                  color: tokens.textPrimary,
                  marginBottom: "0.6rem",
                }}
              >
                {feature.title}
              </h3>
              <p
                style={{
                  fontFamily: tokens.fontBody,
                  fontWeight: 300,
                  fontSize: "0.95rem",
                  color: tokens.textBody,
                  lineHeight: 1.6,
                }}
              >
                {feature.copy}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
