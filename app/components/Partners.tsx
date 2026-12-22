"use client";

import { motion } from "framer-motion";

const GOLD_FILTER =
  "brightness(0) saturate(100%) invert(85%) sepia(28%) saturate(700%) hue-rotate(6deg) brightness(104%)";

const logos = [
  { src: "/logos/universal-music.svg", alt: "Universal Music Group", width: 168 },
  { src: "/logos/sony-music.svg",      alt: "Sony Music",            width: 150 },
  { src: "/logos/warner-music.svg",    alt: "Warner Music Group",    width: 150 },
  { src: "/logos/granderson.svg",      alt: "Granderson Des Rochers",width: 136 },
  { src: "/logos/workman.svg",         alt: "Workman Nydegger",      width: 150 },
  { src: "/logos/snellwilmer.svg",     alt: "Snell & Wilmer",        width: 150 },
];

function LogoItem({ src, alt, width }: { src: string; alt: string; width: number }) {
  return (
    <motion.div
      className="flex-shrink-0 flex items-center justify-center px-2 sm:px-12"
      whileHover={{ filter: GOLD_FILTER, opacity: 1 }}
      initial={{ filter: "none", opacity: 0.3 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={120}
        draggable={false}
        className="h-[88px] w-auto object-contain select-none"
      />
    </motion.div>
  );
}

function MarqueeRow({ direction }: { direction: "left" | "right" }) {
  // 4 copies + -25% keyframe = one seamless set scrolls off, 3 identical sets remain visible
  const quad = [...logos, ...logos, ...logos, ...logos];
  const cls = direction === "left" ? "animate-marquee-left" : "animate-marquee-right";

  return (
    <div
      className="overflow-hidden w-full group"
      style={{
        maskImage: "linear-gradient(to right, transparent 0%, transparent 15%, black 38%, black 62%, transparent 85%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to right, transparent 0%, transparent 15%, black 38%, black 62%, transparent 85%, transparent 100%)",
      }}
    >
      <div
        className={`flex items-center w-max ${cls} group-hover:[animation-play-state:paused]`}
        style={{ willChange: "transform" }}
      >
        {quad.map((logo, i) => (
          <LogoItem key={`${logo.alt}-${i}`} {...logo} />
        ))}
      </div>
    </div>
  );
}

const viewport = { once: true, margin: "-60px" };

export default function Partners() {
  return (
    <section className="py-12 md:py-24 overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={viewport}
        transition={{ duration: 0.8 }}
        className="flex flex-col gap-8"
      >
        <MarqueeRow direction="left" />
      </motion.div>
    </section>
  );
}
