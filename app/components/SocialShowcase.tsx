"use client";

import React, { useEffect, useRef } from "react";

// ─── Carousel config (mirrors the purchased template) ────────────────────────
const RADIUS          = 800;      // cylinder radius (px)
const PERSPECTIVE     = 1400;     // stage perspective (px)
const SLIDE_H         = 500;      // slide height (px)
const SLIDES_IN_RING  = 10;       // total slides placed on cylinder
const SLIDE_SPACING   = 2;        // gap between slides (degrees)
const INITIAL_ROT     = 180;      // ring starts rotated 180° so front faces viewer
const ROT_SPEED       = 0.08;     // degrees per frame at 60 fps
const ROT_DIR         = 1;        // 1 = clockwise

const ANGLE_PER       = 360 / SLIDES_IN_RING;                            // 36°
const SLIDE_W         = (ANGLE_PER - SLIDE_SPACING) * (Math.PI / 180) * RADIUS; // ~474 px

// ─── Social content (duplicated to fill the ring) ────────────────────────────
const SOURCE_ITEMS = [
  { id: 1 },
  { id: 2 },
  { id: 4 },
  { id: 5 },
];

const SLIDES = Array.from({ length: SLIDES_IN_RING }, (_, i) => ({
  ...SOURCE_ITEMS[i % SOURCE_ITEMS.length],
  key: i,
  angle: i * -ANGLE_PER,   // each slide's own rotateY on the ring
}));

const BG = "#08090A";

// ─────────────────────────────────────────────────────────────────────────────

export default function SocialShowcase() {
  const ringRef   = useRef<HTMLDivElement>(null);
  const rotRef    = useRef(INITIAL_ROT);      // current ring rotation (degrees)
  const speedRef  = useRef(0);                // current speed (eased)
  const targetRef = useRef(ROT_SPEED);        // target speed
  const rafRef    = useRef<number>(0);

  useEffect(() => {
    // Ease speed toward target each frame, then apply rotation
    function tick() {
      speedRef.current += (targetRef.current - speedRef.current) * 0.05;
      rotRef.current   += speedRef.current * ROT_DIR;
      if (ringRef.current) {
        ringRef.current.style.transform = `rotateY(${rotRef.current}deg)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    }
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const pauseRotation  = () => { targetRef.current = 0; };
  const resumeRotation = () => { targetRef.current = ROT_SPEED; };

  return (
    <section
      style={{ background: BG, overflow: "hidden", userSelect: "none" }}
      onMouseEnter={pauseRotation}
      onMouseLeave={resumeRotation}
    >
      {/* ── Header ── */}
      <div style={{ textAlign: "center", padding: "80px 24px 64px" }}>
        <p style={{
          color: "#E6C97A",
          fontSize: "11px",
          fontWeight: 500,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          margin: "0 0 16px",
        }}>
          Our Community
        </p>

        <h2 style={{
          fontFamily: "var(--font-satoshi, sans-serif)",
          fontWeight: 900,
          fontSize: "clamp(36px, 4.5vw, 56px)",
          color: "#fff",
          lineHeight: 1.1,
          margin: "0 0 20px",
        }}>
          Follow Our{" "}
          <span style={{
            background: "linear-gradient(95deg, #E6C97A 0%, #f5e4a8 50%, #E6C97A 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}>
            Story
          </span>
        </h2>

        <p style={{
          color: "#6B7280",
          fontSize: "15px",
          maxWidth: "300px",
          margin: "0 auto",
          lineHeight: 1.6,
        }}>
          Behind the scenes, launches, and the moments that define the AuClair experience.
        </p>
      </div>

      {/* ── Carousel stage ── */}
      {/*
        Stage is ONE slide wide/tall and sits at the cylinder's centre.
        perspective here sets the camera distance (same as template).
      */}
      <div style={{
        position: "relative",
        height: SLIDE_H,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}>
        {/* perspective container — centred, one-slide sized */}
        <div style={{
          perspective: PERSPECTIVE,
          width:  SLIDE_W,
          height: SLIDE_H,
          position: "relative",
        }}>
          {/* ring — rotates as a whole */}
          <div
            ref={ringRef}
            style={{
              width: "100%",
              height: "100%",
              transformStyle: "preserve-3d",
              transform: `rotateY(${INITIAL_ROT}deg)`,
            }}
          >
            {SLIDES.map(({ key, id, angle }) => (
              <div
                key={key}
                style={{
                  position: "absolute",
                  width:  SLIDE_W,
                  height: SLIDE_H,
                  // Template formula: transformOrigin Z = radius, translateZ = -radius
                  transformOrigin: `50% 50% ${RADIUS}px`,
                  transform: `rotateY(${angle}deg) translateZ(${-RADIUS}px)`,
                  backfaceVisibility: "hidden",
                  overflow: "hidden",
                  borderRadius: 16,
                  background: "#1c1e20",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontSize: 48,
                  fontWeight: 700,
                  fontFamily: "var(--font-satoshi, sans-serif)",
                }}
              >
                {id}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Social links ── */}
      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: 32,
        padding: "40px 0 64px",
      }}>
        {["Instagram", "TikTok", "YouTube"].map((label) => (
          <a key={label} href="#" style={{
            color: "#4D5560",
            fontSize: 13,
            letterSpacing: "0.05em",
            textDecoration: "none",
          }}>
            {label}
          </a>
        ))}
      </div>
    </section>
  );
}
