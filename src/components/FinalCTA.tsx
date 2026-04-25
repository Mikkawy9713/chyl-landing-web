"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import ChylLogo from "@/components/ChylLogo";

export default function FinalCTA() {
  const ref = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const inView = useInView(titleRef, { once: true, margin: "-80px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section id="cta" ref={ref} className="relative py-36 px-6 overflow-hidden">
      {/* Background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-linear-to-b from-[#0a0c14] to-[#080a0f]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-225 h-150 rounded-full bg-orange-500/10 blur-[150px]" />
        <div className="absolute top-1/4 left-1/4 w-75 h-75 rounded-full bg-amber-500/8 blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-100 h-100 rounded-full bg-orange-600/8 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(249,115,22,0.8) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </motion.div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Icon */}
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-linear-to-br from-orange-600/20 to-amber-500/10 border border-orange-500/20 mb-8 mx-auto"
          >
            <ChylLogo className="w-10 h-10" />
          </motion.div>

          <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
            <span className="text-orange-400 text-xs font-semibold tracking-widest uppercase">
              Join Thousands of Achievers
            </span>
          </div>

          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
            <span className="text-white">Ready to Start</span>
            <br />
            <span className="shimmer-text">Your Journey?</span>
          </h2>

          <p className="text-zinc-400 text-lg sm:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
            Join over{" "}
            <span className="text-white font-semibold">10,000 members</span> who
            have already transformed their lives with CHYL. Your certified coach
            is waiting.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              href="#"
              className="btn-primary text-white font-bold text-lg px-10 py-4 rounded-full w-full sm:w-auto flex items-center justify-center gap-2 group"
            >
              Start Your Journey — Free
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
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
              href="#"
              className="text-white font-semibold text-lg px-10 py-4 rounded-full border border-white/15 w-full sm:w-auto flex items-center justify-center gap-2 hover:border-orange-500 hover:bg-orange-500/5 transition-all"
            >
              Become a Coach
            </a>
          </div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-6 text-sm text-zinc-600"
          >
            {[
              { icon: "🔒", text: "No credit card required" },
              { icon: "✅", text: "Cancel anytime" },
              { icon: "🏆", text: "Certified coaches only" },
              { icon: "⚡", text: "Matched in 24 hours" },
            ].map((b) => (
              <div key={b.text} className="flex items-center gap-2">
                <span>{b.icon}</span>
                <span>{b.text}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
