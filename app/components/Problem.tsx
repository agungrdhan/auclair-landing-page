"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, fadeIn, staggerContainer, cardItem } from "./motion-variants";

const stats = [
  {
    value: "1.5B+",
    label: "People worldwide experience some degree of hearing loss.",
    source: "WHO",
  },
  {
    value: "9+ yrs",
    label: "Researching, inventing, and building a patented platform that personalizes audio to every listener.",
    source: "",
  },
];

const viewport = { once: true, margin: "-80px" };

export default function Problem() {
  return (
    <section className="relative pt-10 pb-16 md:py-32 bg-[#08090A] overflow-hidden">

      {/* Mobile — girl with headphones at top of section */}
      <motion.div
        className="relative w-full lg:hidden overflow-hidden"
        style={{ height: "300px" }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-20px" }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      >
        <Image
          src="/updated-hearing-test.png"
          alt=""
          fill
          className="object-cover object-top"
          sizes="100vw"
        />
        {/* Bottom fade into section */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#08090A] to-transparent" />
        {/* Subtle side fades */}
        <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#08090A] to-transparent" />
        <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#08090A] to-transparent" />
      </motion.div>

      {/* Desktop — right-anchored, bleeds into the stats area */}
      <motion.div
        initial={{ opacity: 0, x: 32 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={viewport}
        transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
        className="absolute top-[152px] right-0 h-[96%] w-[53%] pointer-events-none z-0 hidden lg:block"
      >
        <Image
          src="/updated-hearing-test.png"
          alt=""
          fill
          className="object-contain object-center"
          sizes="44vw"
        />
        {/* Fade left edge so image blends into the dark page */}
        <div className="absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-[#08090A] to-transparent" />
        {/* Fade bottom so image dissolves before stats */}
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#08090A] to-transparent" />
      </motion.div>

      {/* Content — sits above the image */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-6 md:pt-0">

        {/* Label */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="text-[#E6C97A] text-xs font-medium tracking-widest uppercase mb-6"
        >
          Current Landscape
        </motion.div>

        {/* Headline */}
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="font-display font-black text-4xl md:text-5xl mb-6 md:max-w-xl leading-tight"
        >
          <span className="text-white">Audio Has</span>
          <br />
          <span className="text-white">Never Been </span>
          <span
            className="relative inline-block"
            style={{
              background: "linear-gradient(95deg, #E6C97A 0%, #f5e4a8 50%, #E6C97A 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              filter: "drop-shadow(0 0 24px rgba(230,201,122,0.35))",
            }}
          >
            Personal.
          </span>
        </motion.h2>

        {/* Body — constrained to left column so image shows on right */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="text-[#9CA3AF] text-lg max-w-lg mb-12 md:mb-20 leading-relaxed"
        >
          Every listener hears differently.<br /><br />
          Yet nearly every streaming platform delivers the same audio experience to everyone.<br /><br />
          AuClair changes that.<br /><br />
          Powered by patented perceptual audio technology, AuClair creates a listening experience tailored to your unique hearing profile and preferences.
        </motion.p>

        {/* Stats grid — frosted glass cards sit on top of the image */}
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.value}
              variants={cardItem}
              className="rounded-2xl p-6 sm:p-10 md:p-12 border border-white/[0.08] backdrop-blur-xl transition-colors duration-300 hover:border-[#E6C97A]/20"
              style={{ background: "rgba(8,9,10,0.72)" }}
            >
              <div className="font-display font-black text-5xl md:text-6xl text-[#E6C97A] mb-5">
                {stat.value}
              </div>
              <p className="text-[#9CA3AF] text-base leading-relaxed mb-4">
                {stat.label}
              </p>
              {stat.source && (
                <p className="text-[#4DD9C9] text-xs tracking-widest uppercase">
                  Source: {stat.source}
                </p>
              )}
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
