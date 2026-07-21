"use client";

import { motion } from "framer-motion";
import { tokens, labelStyle } from "../tokens";
import { fadeInContainer, fadeInItem } from "../motion";

export default function ClosingCTA() {
  return (
    <section
      style={{
        background: tokens.background,
        padding: "clamp(5rem, 14vw, 10rem) clamp(1.5rem, 6vw, 5rem)",
        display: "flex",
        justifyContent: "center",
        textAlign: "center",
      }}
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInContainer}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          maxWidth: "700px",
        }}
      >
        <motion.span variants={fadeInItem} style={{ ...labelStyle, marginBottom: "1.25rem" }}>
          Ready When You Are
        </motion.span>
        <motion.h2
          variants={fadeInItem}
          style={{
            fontFamily: tokens.fontDisplay,
            fontWeight: 400,
            fontSize: "clamp(2.2rem, 5vw, 4.5rem)",
            color: tokens.textPrimary,
            lineHeight: 1.15,
            marginBottom: "1.5rem",
          }}
        >
          See the world <em style={{ fontStyle: "italic", color: tokens.textBody }}>in focus.</em>
        </motion.h2>
        <motion.p
          variants={fadeInItem}
          style={{
            fontFamily: tokens.fontBody,
            fontWeight: 300,
            fontSize: "1.05rem",
            color: tokens.textBody,
            maxWidth: "480px",
            lineHeight: 1.6,
            marginBottom: "2.5rem",
          }}
        >
          Join thousands who&apos;ve made the switch to eyewear built without compromise.
        </motion.p>
        <motion.div variants={fadeInItem} style={{ position: "relative" }}>
          <div
            style={{
              position: "absolute",
              inset: "-40px",
              background: `radial-gradient(ellipse, rgba(201, 162, 75, 0.10) 0%, transparent 70%)`,
              pointerEvents: "none",
              zIndex: 0,
            }}
          />
          <motion.a
            href="#"
            style={{
              position: "relative",
              zIndex: 1,
              display: "inline-block",
              background: tokens.accent,
              color: "#000",
              border: `1px solid ${tokens.accent}`,
              fontFamily: tokens.fontBody,
              fontWeight: 500,
              fontSize: "0.7rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              textDecoration: "none",
              padding: "0.9rem 2.6rem",
            }}
            whileHover={{ backgroundColor: "#000", color: tokens.accent }}
            transition={{ duration: 0.25 }}
          >
            Explore Aurum
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}
