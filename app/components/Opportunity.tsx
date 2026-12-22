"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, ease } from "./motion-variants";

const viewport = { once: true, margin: "-80px" };

export default function Opportunity() {
  const screenRef  = useRef<HTMLDivElement>(null);
  const dragging   = useRef(false);
  const lastY      = useRef(0);
  const velocityY  = useRef(0);
  const rafId      = useRef<number | undefined>(undefined);

  /* ── wheel: stop propagation so Lenis never sees the event ── */
  useEffect(() => {
    const el = screenRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      const atTop    = el.scrollTop <= 0;
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;

      if ((e.deltaY < 0 && atTop) || (e.deltaY > 0 && atBottom)) return;

      e.preventDefault();
      e.stopImmediatePropagation();
      el.scrollTop += e.deltaY;
    };
    el.addEventListener("wheel", onWheel, { passive: false, capture: true });
    return () => el.removeEventListener("wheel", onWheel, { capture: true });
  }, []);

  /* ── touch: prevent page/Lenis scroll while dragging the mockup ── */
  useEffect(() => {
    const el = screenRef.current;
    if (!el) return;

    let touchStartY = 0;

    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!dragging.current) return;

      const deltaY   = touchStartY - e.touches[0].clientY;
      touchStartY    = e.touches[0].clientY;

      const atTop    = el.scrollTop <= 0;
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;

      if ((deltaY < 0 && atTop) || (deltaY > 0 && atBottom)) return;

      e.preventDefault();
    };

    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove",  onTouchMove,  { passive: false });
    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove",  onTouchMove);
    };
  }, []);

  /* ── drag-to-scroll with momentum ── */
  useEffect(() => {
    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!dragging.current) return;
      const y = "touches" in e ? e.touches[0].clientY : e.clientY;
      const delta = lastY.current - y;
      lastY.current = y;
      velocityY.current = delta;
      if (screenRef.current) screenRef.current.scrollTop += delta;
    };

    const onUp = () => {
      if (!dragging.current) return;
      dragging.current = false;
      document.body.style.cursor = "";
      // Momentum glide
      const glide = () => {
        if (!screenRef.current) return;
        if (Math.abs(velocityY.current) < 0.5) return;
        screenRef.current.scrollTop += velocityY.current;
        velocityY.current *= 0.92;
        rafId.current = requestAnimationFrame(glide);
      };
      rafId.current = requestAnimationFrame(glide);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup",   onUp);
    window.addEventListener("touchmove", onMove as EventListener, { passive: true });
    window.addEventListener("touchend",  onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup",   onUp);
      window.removeEventListener("touchmove", onMove as EventListener);
      window.removeEventListener("touchend",  onUp);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  const startDrag = (clientY: number) => {
    if (rafId.current) cancelAnimationFrame(rafId.current);
    dragging.current  = true;
    lastY.current     = clientY;
    velocityY.current = 0;
    document.body.style.cursor = "grabbing";
  };

  return (
    <section id="opportunity" className="pt-16 md:pt-32 pb-0 bg-[#08090A] overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 text-center">

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="text-[#E6C97A] text-xs font-medium tracking-widest uppercase mb-6"
        >
          The Next Big Thing
        </motion.div>

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="font-display font-black text-4xl md:text-5xl lg:text-6xl leading-tight mb-6"
        >
          <span className="text-white">Discover the </span>
          <span
            style={{
              background: "linear-gradient(95deg, #E6C97A 0%, #f5e4a8 50%, #E6C97A 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              filter: "drop-shadow(0 0 24px rgba(230,201,122,0.35))",
            }}
          >Future</span>
          <span className="text-white"> of Audio</span>
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="text-[#E6C97A] text-sm font-medium tracking-widest uppercase mb-6"
        >
          Coming Soon to iOS and Android
        </motion.p>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="text-[#9CA3AF] text-lg md:text-xl font-display mb-12 md:mb-20 max-w-3xl mx-auto px-2 sm:px-0"
        >
          AuClair combines a personalized listening experience with patented Ai-Powered perceptual audio technology-powering a consumer platform today and the next generation of audio across streaming platforms, hearables, hearing aids, speakers, vehicles, and connected devices.
        </motion.p>

        {/* Instruction caption */}
        <motion.div
          className="flex flex-col items-center gap-2 mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewport}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-[#4D5560] text-xs tracking-widest uppercase">
            Scroll the phone mockup screen to view AuClair home content
          </p>
          <motion.svg
            width="16" height="24" viewBox="0 0 16 24" fill="none" xmlns="http://www.w3.org/2000/svg"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <path d="M8 0v20M1 13l7 7 7-7" stroke="#4D5560" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </motion.svg>
        </motion.div>

        <motion.div
          className="relative flex justify-center"
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.9, ease }}
        >
          {/* Far-left phone — content-control, behind hearing test */}
          <motion.div
            className="absolute z-[1] hidden lg:block"
            style={{
              width: "240px",
              left: "50%",
              top: "calc(6% + 240px)",
              marginLeft: "-120px",
            }}
            initial={{ x: 0, rotate: 0, opacity: 0, scale: 0.78 }}
            whileInView={{ x: -530, rotate: -22, opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
          >
            <motion.div
              style={{ borderRadius: "16px", overflow: "hidden" }}
              initial={{ filter: "saturate(0.15)", scale: 1 }}
              whileHover={{ filter: "saturate(1)", scale: 1.06 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <img
                src="/content-control.png"
                alt=""
                className="w-full block"
                draggable={false}
              />
            </motion.div>
          </motion.div>

          {/* Far-right phone — henry-content-control, behind media player */}
          <motion.div
            className="absolute z-[1] hidden lg:block"
            style={{
              width: "240px",
              left: "50%",
              top: "calc(6% + 240px)",
              marginLeft: "-120px",
            }}
            initial={{ x: 0, rotate: 0, opacity: 0, scale: 0.78 }}
            whileInView={{ x: 530, rotate: 22, opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
          >
            <motion.div
              style={{ borderRadius: "16px", overflow: "hidden" }}
              initial={{ filter: "saturate(0.15)", scale: 1 }}
              whileHover={{ filter: "saturate(1)", scale: 1.06 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <img
                src="/henry-content-control.png"
                alt=""
                className="w-full block"
                draggable={false}
              />
            </motion.div>
          </motion.div>

          {/* Left phone — hearing test screen, blooms left from center */}
          <motion.div
            className="absolute z-[2] hidden lg:block"
            style={{
              width: "270px",
              left: "50%",
              top: "calc(6% + 112px)",
              marginLeft: "-135px",
            }}
            initial={{ x: 0, rotate: 0, opacity: 0, scale: 0.82 }}
            whileInView={{ x: -290, rotate: -13, opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            <motion.div
              style={{ borderRadius: "16px", overflow: "hidden" }}
              initial={{ filter: "saturate(0.15)", scale: 1 }}
              whileHover={{ filter: "saturate(1)", scale: 1.06 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <img
                src="/hearing-test-screen.png"
                alt=""
                className="w-full block"
                draggable={false}
              />
            </motion.div>
          </motion.div>

          {/* Right phone — media player, blooms right from center */}
          <motion.div
            className="absolute z-[2] hidden lg:block"
            style={{
              width: "270px",
              left: "50%",
              top: "calc(6% + 112px)",
              marginLeft: "-135px",
            }}
            initial={{ x: 0, rotate: 0, opacity: 0, scale: 0.82 }}
            whileInView={{ x: 290, rotate: 13, opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
          >
            <motion.div
              style={{ borderRadius: "16px", overflow: "hidden" }}
              initial={{ filter: "saturate(0.15)", scale: 1 }}
              whileHover={{ filter: "saturate(1)", scale: 1.06 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <img
                src="/media-player.png"
                alt=""
                className="w-full block"
                draggable={false}
              />
            </motion.div>
          </motion.div>

          <div className="relative w-[375px] md:w-[380px] lg:w-[440px] z-[5]">

            {/* Glow */}
            <div
              className="absolute inset-0 -z-10 blur-3xl opacity-30 scale-75"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 30%, #4DD9C9 0%, #E6C97A 50%, transparent 80%)",
              }}
            />

            {/* Scrollable screen — custom phone-like scroll */}
            <div
              ref={screenRef}
              data-lenis-prevent
              className="no-scrollbar absolute overflow-hidden"
              style={{
                top: "3%",
                left: "calc(3.5% + 12px)",
                right: "calc(3.5% + 12px)",
                bottom: "calc(3% + 12px)",
                borderRadius: "44px",
                cursor: "grab",
                userSelect: "none",
              }}
              onMouseDown={e => { e.preventDefault(); startDrag(e.clientY); }}
              onTouchStart={e => startDrag(e.touches[0].clientY)}
            >
              <img
                src="/updated2-homescreen.png"
                alt=""
                className="w-full block pointer-events-none"
                draggable={false}
              />
            </div>

            {/* Status bar gradient — fixed dark→transparent fade, content scrolls behind */}
            <div
              aria-hidden
              className="absolute pointer-events-none z-[9]"
              style={{
                top: "3%",
                left: "calc(3.5% + 12px)",
                right: "calc(3.5% + 12px)",
                height: "96px",
                borderRadius: "44px 44px 0 0",
                background:
                  "linear-gradient(to bottom, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.52) 35%, rgba(0,0,0,0.18) 65%, transparent 100%)",
              }}
            />

            {/* iPhone frame — on top, passes pointer events through */}
            <Image
              src="/iphone-frame.png"
              alt="AuClair iPhone mockup"
              width={440}
              height={900}
              className="relative z-10 pointer-events-none w-full h-auto"
            />

            {/* Status bar */}
            <img
              src="/status-bar.svg"
              alt=""
              aria-hidden
              className="absolute z-20 pointer-events-none w-[82%] left-[9%]"
              style={{ top: "32px" }}
            />

            {/* Bottom nav — behind the iPhone frame layer */}
            <div
              aria-hidden
              className="absolute z-[9] pointer-events-none w-[87%] left-[6.5%] overflow-hidden"
              style={{
                bottom: "calc(4% - 8px)",
                borderBottomLeftRadius: "32px",
                borderBottomRightRadius: "32px",
                backdropFilter: "blur(20px) saturate(180%)",
                WebkitBackdropFilter: "blur(20px) saturate(180%)",
                background: "rgba(10,11,14,0.88)",
              }}
            >
              <img
                src="/bottom-nav.svg"
                alt=""
                className="w-full block"
              />
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
