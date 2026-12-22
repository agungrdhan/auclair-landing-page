"use client";

import Image from "next/image";
import { useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, cardItem } from "./motion-variants";

const GRID_COLS = 7;
const TILE_H = 96;
const viewport = { once: true, margin: "-80px" };

const joshBullets = [
  "Founder and inventor behind AiSound's patented AI-powered audio personalization technology",
  "15+ years building and commercializing businesses across healthcare, medical devices, consumer products and technology",
  "Built and scaled market-leading teams, territories and revenue operations from zero within companies later acquired for $40M and $65M",
  "Self-funded AiSound from concept through patented technology, product development, intellectual property expansion and major-label engagement prior to institutional capital",
  "Led the development of AiSound's technology platform, international trademark portfolio, licensing strategy and strategic industry relationships",
  "Has spent the last decade building AiSound from the ground up, pursuing a vision to redefine how the world experiences sound through personalized audio, music and human connection",
];

const timBullets = [
  "20+ years leading Northrop Grumman systems",
  "Expert in secure and resilient networks",
  "Building a secure, scalable consumer platform",
];

const jayceeBullets = [
  "Former Founder & CEO of an innovative infant sound-protection company, leading product development, commercialization, and growth strategy.",
  "Negotiated and structured distribution partnerships with major retailers including Target Corporation and Walmart Inc., while expanding into major NICUs nationwide.",
  "Experienced in licensing strategy, strategic partnerships, and commercializing patented technologies through enterprise and retail channels.",
];

const elizabethBullets = [
  "Former executive at YouTube, Google and Pandora",
  "Leading AI, music rights and licensing strategist",
  "Recognized as a top lawyer by Billboard and Variety",
];

const joeyBullets = [
  "10+ years in music licensing and business affairs",
  "Former Head of Licensing at TIDAL and Block",
  "Built legal departments for global music startups",
];

const chuckBullets = [
  "Guided prosecution of AiSound's granted U.S. patent covering AI-powered audio personalization.",
  "Decades of experience protecting technology innovations and intellectual property assets.",
  "Advises on patent strategy, portfolio expansion, and long-term IP protection.",
];

const StarBullet = () => (
  <svg className="mt-[3px] w-3 h-3 shrink-0 opacity-70" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M25.549 14.392C22.8139 11.6279 20.8678 3.3887 20.2367 0.199336C20.1841 -0.0664452 19.8159 -0.0664452 19.7633 0.199336C19.0796 3.3887 17.1861 11.6279 14.451 14.392C11.6634 17.2093 3.40565 19.1229 0.197239 19.7608C-0.0657462 19.814 -0.0657462 20.186 0.197239 20.2392C3.40565 20.8771 11.6634 22.7907 14.451 25.608C17.1861 28.3721 19.1321 36.6113 19.7633 39.8007C19.8159 40.0664 20.1841 40.0664 20.2367 39.8007C20.9204 36.6113 22.8139 28.3721 25.549 25.608C28.3366 22.7907 36.5943 20.8771 39.8028 20.2392C40.0657 20.186 40.0657 19.814 39.8028 19.7608C36.5943 19.1229 28.3366 17.2625 25.549 14.392Z" fill="#E6C97A"/>
  </svg>
);

const DotBullet = () => (
  <span className="w-1.5 h-1.5 rounded-full bg-[#9CA3AF]/60 shrink-0 mt-[10px]" />
);

function MemberHeader({ photo, name, title, photoSize = 56 }: { photo: string; name: string; title: string; photoSize?: number }) {
  return (
    <div className="flex items-center gap-4 mb-5">
      <div
        className="rounded-full overflow-hidden border border-[#E6C97A30] shrink-0"
        style={{ width: photoSize, height: photoSize }}
      >
        <Image src={photo} alt={name} width={photoSize} height={photoSize} className="w-full h-full object-cover" />
      </div>
      <div>
        <div className="font-display font-bold text-lg text-white mb-0.5">{name}</div>
        <div className="text-[#E6C97A] text-sm">{title}</div>
      </div>
    </div>
  );
}

export default function Team() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState<{ x: number; y: number } | null>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = gridRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }, []);

  const handleMouseLeave = useCallback(() => setMouse(null), []);

  const getProximity = (ri: number, ci: number): number => {
    if (!mouse || !gridRef.current) return 0;
    const colW = gridRef.current.offsetWidth / GRID_COLS;
    const tileCX = (ci + 0.5) * colW;
    const tileCY = (ri + 0.5) * TILE_H;
    const dist = Math.sqrt((mouse.x - tileCX) ** 2 + (mouse.y - tileCY) ** 2);
    return Math.max(0, 1 - dist / 320);
  };

  const getTileBg = (ri: number, ci: number): string => {
    if (!mouse || !gridRef.current) return "transparent";
    const colW = gridRef.current.offsetWidth / GRID_COLS;
    const localX = mouse.x - ci * colW;
    const localY = mouse.y - ri * TILE_H;
    const t = getProximity(ri, ci);
    return [
      `radial-gradient(ellipse 180px 140px at ${localX}px ${localY}px, rgba(77,217,201,${(t * 0.07).toFixed(3)}) 0%, transparent 70%)`,
      `linear-gradient(to bottom, rgba(255,255,255,${(t * 0.055).toFixed(3)}) 0px, transparent 2px)`,
      `radial-gradient(ellipse 420px 320px at ${localX}px ${localY}px, rgba(22,24,21,0.55) 0%, rgba(15,17,14,0.22) 45%, rgba(12,13,11,0.08) 68%, transparent 88%)`,
    ].join(", ");
  };

  const getTileBorderColor = (ri: number, ci: number): string => {
    const t = getProximity(ri, ci);
    const opacity = 0.4 + t * 0.6;
    return `rgba(30,36,34,${opacity.toFixed(2)})`;
  };

  const getTileGlow = (ri: number, ci: number): string => {
    const t = getProximity(ri, ci);
    if (t < 0.04) return "none";
    const inset   = `inset 0 0 0 1px rgba(77,217,201,${(t * 0.28).toFixed(3)})`;
    const outer   = `0 0 ${(t * 18).toFixed(0)}px rgba(77,217,201,${(t * 0.1).toFixed(3)})`;
    const topGlow = `inset 0 1px 0 rgba(255,255,255,${(t * 0.08).toFixed(3)})`;
    return `${inset}, ${outer}, ${topGlow}`;
  };

  const cardClass = "border border-[#1E2422] bg-[#0D0F0E] rounded-2xl p-5 sm:p-8 cursor-default transition-all duration-300";

  return (
    <section className="py-16 md:py-32 bg-[#08090A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="text-[#E6C97A] text-xs font-medium tracking-widest uppercase mb-6"
        >
          The Team
        </motion.div>

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="font-display font-black text-4xl md:text-5xl mb-12 md:mb-20 max-w-2xl leading-tight"
        >
          <span className="text-white">Led by Operators Who&apos;ve </span>
          <span
            style={{
              background: "linear-gradient(95deg, #E6C97A 0%, #f5e4a8 50%, #E6C97A 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              filter: "drop-shadow(0 0 24px rgba(230,201,122,0.35))",
            }}
          >Done It Before.</span>
        </motion.h2>

        {/* ── Top section: Josh (left tall) + Jaycee & Tim (right stacked) ── */}
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Josh — left full-height card */}
          <motion.div
            variants={cardItem}
            whileHover={{ y: -6, borderColor: "rgba(201,168,76,0.2)" }}
            transition={{ duration: 0.2 }}
            className="border border-[#1E2422] bg-[#0D0F0E] rounded-2xl p-6 sm:p-10 cursor-default transition-all duration-300"
          >
            <div className="w-20 h-20 rounded-full overflow-hidden border border-[#E6C97A30] mb-8">
              <Image src="/team/josh-picture.webp" alt="Josh Kovacevic" width={80} height={80} className="w-full h-full object-cover" />
            </div>
            <div className="font-display font-bold text-xl text-white mb-1">Josh Kovacevic</div>
            <div className="text-[#E6C97A] text-sm mb-5">Chief Executive Officer</div>
            <ul className="flex flex-col gap-3">
              {joshBullets.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[#9CA3AF] text-base leading-relaxed">
                  <StarBullet />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right column: Jaycee (with bullets) + Tim (compact) */}
          <div className="flex flex-col gap-6 h-full">
            {/* Jaycee */}
            <motion.div
              variants={cardItem}
              whileHover={{ y: -4, borderColor: "rgba(201,168,76,0.2)" }}
              transition={{ duration: 0.2 }}
              className={`${cardClass} flex-1`}
            >
              <MemberHeader photo="/team/jaycee.webp" name="Jaycee Kovacevic" title="Chief Operating Officer" />
              <ul className="flex flex-col gap-3">
                {jayceeBullets.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[#9CA3AF] text-base leading-relaxed">
                    <StarBullet />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Tim */}
            <motion.div
              variants={cardItem}
              whileHover={{ y: -4, borderColor: "rgba(201,168,76,0.2)" }}
              transition={{ duration: 0.2 }}
              className={`${cardClass} flex-1`}
            >
              <MemberHeader photo="/team/tim.png" name="Tim Delamare" title="Chief Technology Officer" />
              <ul className="flex flex-col gap-3">
                {timBullets.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[#9CA3AF] text-base leading-relaxed">
                    <StarBullet />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </motion.div>

        {/* ── Bottom row: Elizabeth | Joey | Chuck ── */}
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6"
        >
          {/* Elizabeth */}
          <motion.div
            variants={cardItem}
            whileHover={{ y: -4, borderColor: "rgba(201,168,76,0.2)" }}
            transition={{ duration: 0.2 }}
            className={cardClass}
          >
            <MemberHeader photo="/team/elizabeth.png" name="Elizabeth Moody" title="Legal Partner at GDR Firm" />
            <ul className="flex flex-col gap-3">
              {elizabethBullets.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[#9CA3AF] text-base leading-relaxed">
                  <StarBullet />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Joey */}
          <motion.div
            variants={cardItem}
            whileHover={{ y: -4, borderColor: "rgba(201,168,76,0.2)" }}
            transition={{ duration: 0.2 }}
            className={cardClass}
          >
            <MemberHeader photo="/team/joey.png" name="Joey Seiler" title="Senior Counsel at GDR Firm" />
            <ul className="flex flex-col gap-3">
              {joeyBullets.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[#9CA3AF] text-base leading-relaxed">
                  <StarBullet />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Chuck */}
          <motion.div
            variants={cardItem}
            whileHover={{ y: -4, borderColor: "rgba(201,168,76,0.2)" }}
            transition={{ duration: 0.2 }}
            className={cardClass}
          >
            <MemberHeader photo="/team/chuck.webp" name="Chuck Meeker" title="Patent Counsel | Workman Nydegger" />
            <ul className="flex flex-col gap-3">
              {chuckBullets.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[#9CA3AF] text-base leading-relaxed">
                  <StarBullet />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* ── Product Development block ── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-16 md:mt-36 mb-8 md:mb-16 text-center"
        >
          <h3
            className="font-display font-black text-2xl md:text-3xl lg:text-4xl mb-4"
            style={{
              background: "linear-gradient(95deg, #E6C97A 0%, #f5e4a8 50%, #E6C97A 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              filter: "drop-shadow(0 0 24px rgba(230,201,122,0.25))",
            }}
          >
            Product Development
          </h3>
          <p className="text-[#9CA3AF] text-lg md:text-xl font-display">
            A team built to execute at scale from day one
          </p>
        </motion.div>

        {/* Podium logo grid — 7 cols × 4 rows */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="w-full"
        >
          {/* Mobile: simple 3-col grid */}
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-px lg:hidden">
            {["logo-spotiy.svg","logo-tiktok.svg","logo-ibm.svg","logo-google.svg","logo-microsoft.svg","logo-bose.svg","logo-northrop.svg","logo-youtube.svg","logo-pandora.svg","logo-gdr.svg","logo-tidar.svg","logo-apple.svg"].map((logo) => (
              <div key={logo} className="flex items-center justify-center h-20 border border-[#1E2422]">
                <img src={`/team-logos/${logo}`} alt="" className="h-8 w-auto object-contain" style={{ filter: "brightness(0) invert(0.45)" }} draggable={false} />
              </div>
            ))}
          </div>

          {/* Desktop: magic-light cross pattern */}
          <div
            ref={gridRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="hidden lg:block"
          >
            {([
              [null,             null,              "logo-spotiy.svg",   null,              "logo-tiktok.svg",    null,                null            ],
              [null,             "logo-ibm.svg",    null,                "logo-google.svg", null,                 "logo-microsoft.svg", null           ],
              ["logo-bose.svg",  null,              "logo-northrop.svg", null,              "logo-youtube.svg",   null,                "logo-pandora.svg"],
              [null,             "logo-gdr.svg",    null,                "logo-tidar.svg",  null,                 "logo-apple.svg",    null            ],
            ] as (string | null)[][]).map((row, ri) => (
              <div key={ri} className="grid grid-cols-7">
                {row.map((logo, ci) => (
                  logo ? (
                    <div
                      key={ci}
                      className="flex items-center justify-center h-24 border overflow-hidden"
                      style={{ background: getTileBg(ri, ci), borderColor: getTileBorderColor(ri, ci), boxShadow: getTileGlow(ri, ci) }}
                    >
                      <img
                        src={`/team-logos/${logo}`}
                        alt=""
                        className="h-[57px] w-auto object-contain relative z-10"
                        style={{ filter: "brightness(0) invert(0.45)" }}
                        draggable={false}
                      />
                    </div>
                  ) : (
                    <div key={ci} className="h-24" />
                  )
                ))}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Product Development bullet points */}
        <motion.ul
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 w-full max-w-4xl mx-auto"
        >
          {[
            "60+ years of combined leadership experience building and scaling mission-critical, consumer-scale platforms",
            "Proven delivery across music streaming, social platforms, fintech, gaming, automotive systems and cloud-native products",
            "End-to-end ownership from product strategy and architecture through engineering, cloud infrastructure, QA, and UX",
            "0 → scale execution expertise, owning feasibility, delivery timelines, and execution risk",
            "Production-grade cloud and DevOps mastery (CI/CD, automation, reliability, performance, cost optimization)",
            "Quality-first engineering culture covering security, accessibility, AI testing and compliance",
            "Hands-on music and audio domain depth, bringing an audiophile mindset into platform decisions",
            "Led and mentored 40+ person global teams across multiple geographies and regulatory environments",
          ].map((item) => (
            <li key={item} className="flex items-start gap-3 text-[#9CA3AF] text-base leading-relaxed md:max-w-[42ch]">
              <StarBullet />
              {item}
            </li>
          ))}
        </motion.ul>

      </div>
    </section>
  );
}
