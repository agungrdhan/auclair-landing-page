"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp, slideFromLeft, slideFromRight } from "./motion-variants";

const viewport = { once: true, margin: "-80px" };

const inputClass =
  "w-full bg-[#08090A] border border-[#1E2422] text-white placeholder-[#4D5560] px-5 py-4 text-sm rounded-xl focus:outline-none focus:border-[#E6C97A50] transition-colors duration-300";

const TABS = ["Early Access", "Inquiry"] as const;
type Tab = (typeof TABS)[number];

function SuccessState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="w-12 h-12 rounded-full border border-[#E6C97A30] bg-[#E6C97A0A] flex items-center justify-center"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E6C97A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </motion.div>
      <div className="font-display font-bold text-white text-xl">Done!</div>
      <p className="text-[#9CA3AF] text-sm">{message}</p>
    </div>
  );
}

function EarlyAccessForm() {
  const [form, setForm] = useState({ name: "", email: "", interest: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(false);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "early-access", ...form }),
      });
      if (res.ok) setSubmitted(true);
      else setError(true);
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted)
    return <SuccessState message="You're on the list. We'll reach out when AuClair is ready for you." />;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-[#6B7280] text-xs block mb-2">Full Name *</label>
          <input
            type="text"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            className={inputClass}
          />
        </div>
        <div>
          <label className="text-[#6B7280] text-xs block mb-2">Email *</label>
          <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>
      </div>
      <div>
        <label className="text-[#6B7280] text-xs block mb-2">I Am A</label>
        <div className="relative">
          <select
            name="interest"
            value={form.interest}
            onChange={handleChange}
            className={`${inputClass} appearance-none cursor-pointer pr-10`}
          >
            <option value="" disabled>Select your profile...</option>
            <option value="Music Listener">Music Listener</option>
            <option value="Artist / Creator">Artist / Creator</option>
            <option value="Industry Professional">Industry Professional</option>
            <option value="Other">Other</option>
          </select>
          <svg className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#4D5560]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>
      <div>
        <label className="text-[#6B7280] text-xs block mb-2">Message</label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={4}
          placeholder="Anything you'd like to share..."
          className={`${inputClass} resize-none`}
        />
      </div>
      <motion.button
        type="submit"
        disabled={submitting}
        className="w-full bg-[#E6C97A] text-black font-display font-semibold py-4 text-sm tracking-wide rounded-xl mt-2 disabled:opacity-70"
        whileHover={submitting ? {} : { scale: 1.01 }}
        whileTap={submitting ? {} : { scale: 0.98 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        <span className="flex items-center justify-center gap-3">
          {submitting ? (
            <>
              <svg className="animate-spin" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
              </svg>
              Submitting
            </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
                <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>
                <line x1="6" y1="1" x2="6" y2="4"/>
                <line x1="10" y1="1" x2="10" y2="4"/>
                <line x1="14" y1="1" x2="14" y2="4"/>
              </svg>
              Join the Waitlist
            </>
          )}
        </span>
      </motion.button>
      {error ? (
        <p className="text-[#E58177] text-sm text-center mt-3" role="alert">
          Something went wrong sending that. Please try again, or email us directly.
        </p>
      ) : (
        <p className="text-[#4D5560] text-sm text-center mt-3">
          No spam. Early access and product updates only.
        </p>
      )}
    </form>
  );
}

function InvestorForm() {
  const [form, setForm] = useState({ name: "", email: "", firm: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(false);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "investor", ...form }),
      });
      if (res.ok) setSubmitted(true);
      else setError(true);
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted)
    return <SuccessState message="Check your inbox for a confirmation. Someone from our team will be in touch." />;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-[#6B7280] text-xs block mb-2">Full Name *</label>
          <input
            type="text"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            className={inputClass}
          />
        </div>
        <div>
          <label className="text-[#6B7280] text-xs block mb-2">Email *</label>
          <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="you@fund.com"
            className={inputClass}
          />
        </div>
      </div>
      <div>
        <label className="text-[#6B7280] text-xs block mb-2">Fund / Firm</label>
        <input
          type="text"
          name="firm"
          value={form.firm}
          onChange={handleChange}
          placeholder="Optional"
          className={inputClass}
        />
      </div>
      <div>
        <label className="text-[#6B7280] text-xs block mb-2">Message</label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={4}
          placeholder="Tell us about your focus or any specific questions..."
          className={`${inputClass} resize-none`}
        />
      </div>
      <motion.button
        type="submit"
        disabled={submitting}
        className="w-full bg-[#E6C97A] text-black font-display font-semibold py-4 text-sm tracking-wide rounded-xl mt-2 disabled:opacity-70"
        whileHover={submitting ? {} : { scale: 1.01 }}
        whileTap={submitting ? {} : { scale: 0.98 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        <span className="flex items-center justify-center gap-3">
          {submitting ? (
            <>
              <svg className="animate-spin" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
              </svg>
              Submitting
            </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
              Connect With Us
            </>
          )}
        </span>
      </motion.button>
      {error ? (
        <p className="text-[#E58177] text-sm text-center mt-3" role="alert">
          Something went wrong sending that. Please try again, or email us directly.
        </p>
      ) : (
        <p className="text-[#4D5560] text-sm text-center mt-3">
          We look forward to connecting with you soon.
        </p>
      )}
    </form>
  );
}

const leftCopy: Record<Tab, { eyebrow: string; heading: React.ReactNode; body: string }> = {
  "Early Access": {
    eyebrow: "Join the Waitlist",
    heading: (
      <>
        <span className="text-white">Experience </span>
        <span style={{ background: "linear-gradient(95deg, #E6C97A 0%, #f5e4a8 50%, #E6C97A 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", filter: "drop-shadow(0 0 24px rgba(230,201,122,0.35))" }}>
          AuClair
        </span>
        <span className="text-white"> First</span>
      </>
    ),
    body: "Get early access, product updates, and be among the first to hear the future of audio.",
  },
  "Inquiry": {
    eyebrow: "Get In Touch",
    heading: (
      <>
        <span className="text-white">Ready to </span>
        <span style={{ background: "linear-gradient(95deg, #E6C97A 0%, #f5e4a8 50%, #E6C97A 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", filter: "drop-shadow(0 0 24px rgba(230,201,122,0.35))" }}>
          Hear More?
        </span>
      </>
    ),
    body: "We are building a new standard for how the world experiences audio. Reach out to access our private documentation and explore the core of our ecosystem.",
  },
};

export default function Contact() {
  const [activeTab, setActiveTab] = useState<Tab>("Early Access");
  const copy = leftCopy[activeTab];

  return (
    <section id="contact" className="py-16 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left */}
          <motion.div
            variants={slideFromLeft}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab + "-copy"}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-[#E6C97A] text-xs font-medium tracking-widest uppercase mb-6">
                  {copy.eyebrow}
                </div>
                <h2 className="font-display font-black text-4xl md:text-5xl mb-6 leading-tight">
                  {copy.heading}
                </h2>
                <p className="text-[#9CA3AF] text-lg leading-relaxed mb-10">
                  {copy.body}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="space-y-6">
              <motion.div variants={fadeUp}>
                <div className="text-white font-medium text-sm">Josh Kovacevic, CEO</div>
                <a href="mailto:Josh@aisound.music" className="text-[#E6C97A] text-sm hover:text-[#E6C97A]/80 transition-colors">
                  Josh@aisound.music
                </a>
              </motion.div>
              <motion.div variants={fadeUp}>
                <div className="text-white font-medium text-sm">Headquarters</div>
                <div className="text-[#9CA3AF] text-sm">Salt Lake City, Utah</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            variants={slideFromRight}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="border border-[#1E2422] bg-[#08090A] rounded-3xl p-5 sm:p-8 md:p-10"
          >
            {/* Tab switcher */}
            <div className="flex gap-1 p-1 bg-[#0D0F0E] border border-[#1E2422] rounded-xl mb-8">
              {TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className="relative flex-1 py-2.5 text-sm font-display font-medium rounded-lg transition-colors duration-200 cursor-pointer"
                  style={{ color: activeTab === tab ? "#08090A" : "#6B7280" }}
                >
                  {activeTab === tab && (
                    <motion.span
                      layoutId="tab-pill"
                      className="absolute inset-0 rounded-lg"
                      style={{ background: "#E6C97A" }}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              ))}
            </div>

            {/* Form body */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                {activeTab === "Early Access" ? <EarlyAccessForm /> : <InvestorForm />}
              </motion.div>
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
