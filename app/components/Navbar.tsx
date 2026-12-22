"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#08090A]/90 backdrop-blur-md border-b border-[#1E2422]"
          : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-20">
        <Image
          src="/logo.svg"
          alt="AuClair by AiSound"
          width={130}
          height={39}
          priority
        />

        <a
          href="#contact"
          className="border border-[#E6C97A]/50 text-[#E6C97A] px-5 py-2.5 text-sm font-medium tracking-wide rounded-xl backdrop-blur-md hover:bg-[#E6C97A] hover:text-black hover:border-[#E6C97A] transition-all duration-300 ease-out"
          style={{ background: "rgba(230,201,122,0.08)" }}
        >
          Request Deck
        </a>
      </div>
    </nav>
  );
}
