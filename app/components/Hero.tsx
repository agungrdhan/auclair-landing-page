"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ease } from "./motion-variants";
import DotGrid from "./DotGrid";

const heroItem = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, ease, delay },
});

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#08090A] pt-16 pb-20 sm:pt-0 sm:pb-0">
      {/* Teal radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 65% 25%, #4DD9C914 0%, transparent 70%)",
        }}
      />
      {/* Gold glow bottom-left */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 40% 30% at 15% 80%, #E6C97A08 0%, transparent 70%)",
        }}
      />
      {/* Interactive dot grid */}
      <DotGrid />

      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#08090A] to-transparent pointer-events-none" />

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 text-center">
        {/* Logo */}
        <motion.div className="flex justify-center mb-8 sm:mb-14" {...heroItem(0)}>
          <Image
            src="/logo.svg"
            alt="AuClair by AiSound"
            width={200}
            height={60}
            priority
            className="w-[100px] sm:w-[200px] h-auto"
          />
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="font-display font-black text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-white leading-[1.05] tracking-tight mb-6"
          {...heroItem(0.35)}
        >
          Hear What You&apos;ve
          <br />
          <span
            style={{
              background: "linear-gradient(95deg, #E6C97A 0%, #f5e4a8 50%, #E6C97A 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              filter: "drop-shadow(0 0 32px rgba(230,201,122,0.4))",
            }}
          >Been Missing</span>
          <span
            className="text-3xl align-super font-normal"
            style={{
              background: "linear-gradient(95deg, #E6C97A 0%, #f5e4a8 50%, #E6C97A 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >™</span>
        </motion.h1>

        {/* Subline */}
        <motion.p
          className="text-[#9CA3AF] text-lg md:text-2xl max-w-xl mx-auto leading-relaxed mb-10 sm:mb-14"
          {...heroItem(0.5)}
        >
          The future of personalized audio. Because no two people hear the world the same way.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          {...heroItem(0.65)}
        >
          <motion.a
            href="#contact"
            className="bg-[#E6C97A] text-black font-display font-semibold px-9 py-4 text-base tracking-wide rounded-xl w-full sm:w-auto"
            whileHover={{ backgroundColor: "#E6C97A", scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            Get In Touch
          </motion.a>
          <motion.a
            href="#opportunity"
            className="border border-white/[0.18] text-white px-9 py-4 text-base tracking-wide rounded-xl w-full sm:w-auto backdrop-blur-md"
            style={{ background: "rgba(255,255,255,0.06)" }}
            whileHover={{ borderColor: "rgba(255,255,255,0.32)", background: "rgba(255,255,255,0.11)" }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            Learn More
          </motion.a>
        </motion.div>

        {/* Descriptor */}
        <motion.div
          className="mt-6 sm:mt-24 text-[#9CA3AF] text-sm sm:text-xl md:text-2xl mx-auto leading-relaxed px-5 sm:px-16 py-5 sm:py-12 relative overflow-hidden text-center italic font-light"
          style={{
            background: "#08090A",
            width: "100%",
            maxWidth: "932px",
            borderRadius: "12px",
            border: "0.5px solid rgba(255,255,255,0.04)",
            boxShadow: "0 0 0 1px rgba(255,255,255,0.02), 0 8px 32px rgba(0,0,0,0.3), 0 2px 8px rgba(0,0,0,0.2)",
          }}
          {...heroItem(0.85)}
        >
          {/* Light sweep */}
          <div
            aria-hidden
            className="animate-light-sweep absolute inset-0 pointer-events-none"
            style={{
              background: "linear-gradient(108deg, transparent 30%, rgba(255,255,255,0.045) 50%, transparent 70%)",
            }}
          />
          AuClair uses patented technology to personalize audio to your unique hearing profile and preferences, helping you experience sound in a way that&apos;s uniquely your own.
        </motion.div>
      </div>

    </section>
  );
}
