"use client";

import { motion } from "framer-motion";
import { tokens, labelStyle } from "../tokens";
import { fadeInContainer, fadeInItem } from "../motion";

const specs: [string, string][] = [
  ["Lens Material", "Nylon Polarized TAC"],
  ["Frame Material", "Grade 5 Titanium"],
  ["UV Protection", "UV400 — 100% UVA/UVB"],
  ["Polarization", "99% Glare Reduction"],
  ["Lens Width", "54mm"],
  ["Bridge Width", "18mm"],
  ["Temple Length", "145mm"],
  ["Weight", "18g"],
  ["Hinge", "Spring-Loaded Titanium"],
  ["Case Included", "Hand-Stitched Leather Case"],
];

export default function SpecsSection() {
  return (
    <section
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
        style={{ maxWidth: "900px", margin: "0 auto" }}
      >
        <motion.span
          variants={fadeInItem}
          style={{ ...labelStyle, display: "block", marginBottom: "1rem" }}
        >
          Specifications
        </motion.span>
        <motion.h2
          variants={fadeInItem}
          style={{
            fontFamily: tokens.fontDisplay,
            fontWeight: 400,
            fontSize: "clamp(2rem, 4vw, 3.5rem)",
            color: tokens.textPrimary,
            marginBottom: "clamp(2.5rem, 6vw, 4.5rem)",
          }}
        >
          Every Detail, Considered
        </motion.h2>
        <div>
          {specs.map(([label, value]) => (
            <motion.div
              key={label}
              variants={fadeInItem}
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "1.5rem",
                padding: "1.1rem 0",
                borderBottom: "1px solid rgba(255, 255, 255, 0.07)",
              }}
            >
              <span
                style={{
                  fontFamily: tokens.fontBody,
                  fontWeight: 500,
                  fontSize: "0.85rem",
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  color: tokens.accent,
                }}
              >
                {label}
              </span>
              <span
                style={{
                  fontFamily: tokens.fontBody,
                  fontWeight: 300,
                  fontSize: "0.95rem",
                  color: tokens.textBody,
                  textAlign: "right",
                }}
              >
                {value}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
