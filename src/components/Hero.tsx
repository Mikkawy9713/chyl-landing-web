"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// Deterministic "random" positions for particles so SSR and client match
const PARTICLES = [
  { x: 12, y: 18, delay: 0, dur: 6 },
  { x: 28, y: 72, delay: 1.2, dur: 7 },
  { x: 44, y: 35, delay: 0.5, dur: 8 },
  { x: 60, y: 85, delay: 2, dur: 5.5 },
  { x: 75, y: 22, delay: 0.8, dur: 9 },
  { x: 88, y: 60, delay: 1.5, dur: 6.5 },
  { x: 20, y: 50, delay: 3, dur: 7.5 },
  { x: 50, y: 10, delay: 1.8, dur: 5 },
  { x: 65, y: 48, delay: 0.3, dur: 8.5 },
  { x: 92, y: 30, delay: 2.5, dur: 6 },
  { x: 35, y: 90, delay: 0.9, dur: 7 },
  { x: 80, y: 78, delay: 1.1, dur: 9.5 },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const ring1Scale = useTransform(scrollYProgress, [0, 1], [1, 1.4]);
  const ring2Scale = useTransform(scrollYProgress, [0, 1], [1, 1.7]);

  const fadeIn = (delay: number) => ({
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay },
  });

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Parallax background layers */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
        {/* Dark gradient base */}
        <div className="absolute inset-0 bg-linear-to-br from-[#080a0f] via-[#0d0f1c] to-[#080a0f]" />

        {/* ── Glow orbs ── */}
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.07, 0.13, 0.07] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-150 h-150 rounded-full bg-orange-600 blur-[130px]"
        />
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.06, 0.11, 0.06] }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5,
          }}
          className="absolute bottom-1/4 right-1/4 w-100 h-100 rounded-full bg-orange-500 blur-[110px]"
        />
        <motion.div
          animate={{ scale: [1, 1.05, 1], opacity: [0.04, 0.08, 0.04] }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-200 rounded-full bg-amber-500 blur-[170px]"
        />
        {/* Extra accent orb — top-right */}
        <motion.div
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 right-[15%] w-75 h-75 rounded-full bg-amber-600 blur-[120px]"
        />

        {/* ── Expanding pulse rings from center ── */}
        {[0, 1.5, 3].map((delay, i) => (
          <motion.div
            key={i}
            animate={{ scale: [0.6, 2.2], opacity: [0.18, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeOut",
              delay,
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-100 h-100 rounded-full border border-orange-500/30"
          />
        ))}

        {/* ── Scroll-driven expanding rings ── */}
        <motion.div
          style={{ scale: ring1Scale }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 rounded-full border border-orange-500/8"
        />
        <motion.div
          style={{ scale: ring2Scale }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-225 h-225 rounded-full border border-orange-500/5"
        />

        {/* ── Grid lines ── */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(249,115,22,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(249,115,22,0.5) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />

        {/* ── Diagonal scan line ── */}
        <motion.div
          animate={{ x: ["-120%", "220%"] }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
            repeatDelay: 4,
          }}
          className="absolute top-0 bottom-0 w-[2px] bg-linear-to-b from-transparent via-orange-500/20 to-transparent blur-sm"
        />

        {/* ── Floating particles ── */}
        {PARTICLES.map((p, i) => (
          <motion.div
            key={i}
            animate={{ y: [0, -30, 0], opacity: [0, 0.6, 0] }}
            transition={{
              duration: p.dur,
              repeat: Infinity,
              ease: "easeInOut",
              delay: p.delay,
            }}
            className="absolute w-1 h-1 rounded-full bg-orange-400"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
          />
        ))}

        {/* ── Floating geometric shapes ── */}
        {/* Large slowly-rotating ring — top right */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 right-[10%] w-32 h-32 border border-orange-500/10 rounded-full"
        />
        {/* Medium counter-rotating ring — bottom left */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-32 left-[8%] w-48 h-48 border border-orange-500/8 rounded-full"
        />
        {/* Very large slow ring — center-right */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
          className="absolute top-[20%] right-[-5%] w-75 h-75 border border-orange-500/5 rounded-full"
        />
        {/* Spinning square — bottom right */}
        <motion.div
          animate={{ rotate: [0, 45, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[15%] right-[12%] w-16 h-16 border border-orange-500/10"
        />

        {/* ── Floating triangles ── */}
        <motion.div
          animate={{ y: [0, -18, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[30%] right-[5%] opacity-20"
        >
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
            <polygon
              points="30,3 57,48 3,48"
              stroke="#f97316"
              strokeWidth="2"
              fill="none"
            />
            <polygon
              points="30,12 50,44 10,44"
              stroke="#f97316"
              strokeWidth="1"
              fill="none"
              opacity="0.5"
            />
          </svg>
        </motion.div>
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5,
          }}
          className="absolute top-[60%] left-[5%] opacity-15"
        >
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <polygon
              points="20,2 38,32 2,32"
              stroke="#f97316"
              strokeWidth="2"
              fill="none"
            />
          </svg>
        </motion.div>
        {/* New — small triangle bottom-center */}
        <motion.div
          animate={{ y: [0, -22, 0], opacity: [0.1, 0.3, 0.1] }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2.2,
          }}
          className="absolute bottom-[30%] left-[40%] opacity-15"
        >
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <polygon
              points="14,2 26,22 2,22"
              stroke="#f97316"
              strokeWidth="1.5"
              fill="none"
            />
          </svg>
        </motion.div>
        {/* New — large faded triangle left side */}
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [0, -5, 0] }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.7,
          }}
          className="absolute top-[45%] left-[15%] opacity-8"
        >
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            <polygon
              points="40,4 76,66 4,66"
              stroke="#f97316"
              strokeWidth="1.5"
              fill="none"
            />
          </svg>
        </motion.div>
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 max-w-6xl mx-auto px-6 text-center pt-28"
      >
        {/* Badge */}
        <motion.div
          {...fadeIn(0.1)}
          className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-1.5 mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
          <span className="text-orange-400 text-xs font-semibold tracking-widest uppercase">
            Premium Fitness Platform
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          {...fadeIn(0.2)}
          className="text-5xl sm:text-6xl lg:text-8xl font-extrabold leading-[1.05] tracking-tight mb-6"
        >
          <span className="text-white">Your Fitness</span>
          <br />
          <span className="shimmer-text">Journey,</span>
          <br />
          <span className="text-white">Organized by</span>
          <br />
          <span className="gradient-text">Experts.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          {...fadeIn(0.35)}
          className="text-zinc-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          CHYL connects you with certified coaches who design your workouts,
          meals, and daily plan —{" "}
          <span className="text-zinc-200 font-medium">
            all in one smart platform.
          </span>
        </motion.p>

        {/* CTAs */}
        <motion.div
          {...fadeIn(0.5)}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <a
            href="#cta"
            className="btn-primary text-white font-bold text-base px-8 py-4 rounded-full w-full sm:w-auto flex items-center justify-center gap-2 group"
          >
            Start Your Journey
            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
          <a
            href="#for-coaches"
            className="text-white font-semibold text-base px-8 py-4 rounded-full border border-white/15 w-full sm:w-auto flex items-center justify-center gap-2 hover:border-orange-500 hover:bg-orange-500/5 transition-all"
          >
            Become a Coach
          </a>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          {...fadeIn(0.65)}
          className="flex flex-wrap items-center justify-center gap-8 sm:gap-16"
        >
          {[
            { value: "10K+", label: "Active Trainees" },
            { value: "500+", label: "Certified Coaches" },
            { value: "4.9★", label: "Average Rating" },
            { value: "98%", label: "Goal Achievement" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-extrabold gradient-text">
                {stat.value}
              </div>
              <div className="text-zinc-500 text-xs sm:text-sm mt-0.5 tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-linear-to-t from-[#080a0f] to-transparent z-10" />

      {/* Scroll indicator — hidden on mobile */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 hidden sm:flex flex-col items-center gap-2"
      >
        <span className="text-zinc-600 text-xs tracking-widest uppercase">
          Scroll
        </span>
        <div className="w-5 h-8 border border-zinc-700 rounded-full flex items-start justify-center p-1.5">
          <div className="w-1 h-2 bg-orange-500 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
