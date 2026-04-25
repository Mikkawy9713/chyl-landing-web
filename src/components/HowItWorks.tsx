"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    number: "01",
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
    title: "Create Your Profile",
    description:
      "Sign up and tell us your fitness goals, health history, and preferences. Our smart matching engine does the rest.",
    color: "from-orange-600 to-orange-400",
    bg: "from-orange-500/10 to-orange-600/5",
  },
  {
    number: "02",
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
        />
      </svg>
    ),
    title: "Match with a Coach",
    description:
      "Browse certified specialists filtered by expertise — workout, nutrition, or both. Read reviews and choose your perfect coach.",
    color: "from-amber-500 to-orange-500",
    bg: "from-amber-500/10 to-orange-500/5",
  },
  {
    number: "03",
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z"
        />
      </svg>
    ),
    title: "Get Your Custom Plan",
    description:
      "Your coach builds a structured package: daily workouts, meal plans, habit tracking, and check-ins — tailored 100% to you.",
    color: "from-orange-500 to-red-500",
    bg: "from-orange-500/10 to-red-500/5",
  },
  {
    number: "04",
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941"
        />
      </svg>
    ),
    title: "Track & Transform",
    description:
      "Log workouts, track meals, and measure progress. Your coach monitors results and adjusts the plan as you evolve.",
    color: "from-red-500 to-orange-500",
    bg: "from-red-500/10 to-orange-500/5",
  },
];

function StepCard({ step, index }: { step: (typeof steps)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative glass-card rounded-2xl p-7 group hover:border-orange-500/20 transition-all duration-300"
    >
      {/* Step number */}
      <span
        className={`absolute top-5 right-5 text-6xl font-black opacity-[0.07] bg-linear-to-br ${step.color} bg-clip-text text-transparent`}
      >
        {step.number}
      </span>

      {/* Icon */}
      <div
        className={`w-14 h-14 rounded-2xl bg-linear-to-br ${step.bg} border border-orange-500/15 flex items-center justify-center text-orange-400 mb-5 group-hover:scale-105 transition-transform`}
      >
        {step.icon}
      </div>

      {/* Connector line (not on last) */}
      {index < steps.length - 1 && (
        <div className="hidden lg:block absolute -right-px top-1/2 w-px h-1/2 bg-linear-to-b from-orange-500/20 to-transparent" />
      )}

      <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
      <p className="text-zinc-400 text-sm leading-relaxed">
        {step.description}
      </p>
    </motion.div>
  );
}

export default function HowItWorks() {
  const titleRef = useRef<HTMLDivElement>(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-100px" });

  return (
    <section id="how-it-works" className="relative py-28 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-linear-to-b from-[#080a0f] via-[#0a0d16] to-[#080a0f]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 rounded-full bg-orange-500/5 blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-1.5 mb-4">
            <span className="text-orange-400 text-xs font-semibold tracking-widest uppercase">
              Simple Process
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            How <span className="gradient-text">CHYL</span> Works
          </h2>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto">
            From sign-up to transformation in four simple steps. No guesswork.
            No generic plans. Just expert-driven results.
          </p>
          <div className="section-divider mx-auto mt-6" />
        </motion.div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step, i) => (
            <StepCard key={step.number} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
