"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer, cardItem } from "./motion-variants";

const pillars = [
  {
    badge: "Intellectual Property",
    title: "Protected",
    description:
      "Protected by U.S. Patent No. 10,838,686 with 18 granted claims covering our core personalization technology.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E6C97A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    badge: "Strategic Partnerships",
    title: "Established",
    description:
      "Built through years of development, industry engagement, and platform refinement.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E6C97A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    badge: "Product Readiness",
    title: "Ready",
    description:
      "A fully operational platform preparing for public launch and early access.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E6C97A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
      </svg>
    ),
  },
];

const timeline = [
  { year: "2017", label: "Concept & IP Foundation", active: false },
  { year: "2020", label: "Patent Granted", active: false },
  { year: "2024", label: "First External Investment", active: false },
  { year: "2026", label: "Market Ready & Partnerships", active: true },
];

const viewport = { once: true, margin: "-80px" };

export default function Credibility() {
  return (
    <section className="py-16 md:py-32 bg-[#08090A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-10 md:mb-20">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="font-display font-black text-4xl md:text-5xl leading-tight"
          >
            <span className="text-white">Built For The </span>
            <span
              style={{
                background: "linear-gradient(95deg, #E6C97A 0%, #f5e4a8 50%, #E6C97A 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                filter: "drop-shadow(0 0 24px rgba(230,201,122,0.35))",
              }}
            >Future </span>
            <span className="text-white">Of Audio.</span>
          </motion.h2>
        </div>

        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {pillars.map((pillar) => (
            <motion.div
              key={pillar.title}
              variants={cardItem}
              whileHover={{ y: -6, borderColor: "rgba(201,168,76,0.25)" }}
              transition={{ duration: 0.2 }}
              className="border border-[#1E2422] bg-[#0D0F0E] rounded-2xl p-6 sm:p-10 flex flex-col gap-6 cursor-default transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl border border-[#1E2422] flex items-center justify-center bg-[#08090A]">
                {pillar.icon}
              </div>
              <div>
                <span className="border border-[#E6C97A30] text-[#E6C97A] text-[10px] px-3 py-1 tracking-widest uppercase" style={{ borderRadius: "8px" }}>
                  {pillar.badge}
                </span>
              </div>
              <div>
                <h3 className="font-display font-bold text-2xl text-white mb-3">
                  {pillar.title}
                </h3>
                <p className="text-[#9CA3AF] text-base leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
