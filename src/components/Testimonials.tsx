"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const testimonials = [
  {
    name: "Karim Youssef",
    role: "Software Engineer · Lost 18kg",
    avatar: "K",
    gradient: "from-orange-500 to-amber-400",
    rating: 5,
    text: "I never thought I'd actually stick to a fitness plan. CHYL paired me with Coach Ahmed and the structure was incredible — daily tasks, meal plans, and someone actually checking in. I lost 18kg in 4 months.",
    highlight: "Lost 18kg in 4 months",
    icon: "⚡",
  },
  {
    name: "Nour El-Din",
    role: "Student · Gained Muscle Mass",
    avatar: "N",
    gradient: "from-amber-500 to-orange-400",
    rating: 5,
    text: "The meal plan alone changed everything for me. My coach adjusted my macros every two weeks based on my progress. I went from skinny-fat to actually having definition. The app is beautifully designed too.",
    highlight: "+8kg lean muscle gain",
    icon: "💪",
  },
  {
    name: "Dina Hassan",
    role: "Marketing Manager · Post-pregnancy fitness",
    avatar: "D",
    gradient: "from-orange-600 to-red-400",
    rating: 5,
    text: "Finding a nutrition specialist who understands women's health was everything. Sarah Mohamed built me a realistic plan that I could maintain around my busy schedule. CHYL made the whole process seamless.",
    highlight: "Back to pre-pregnancy shape",
    icon: "🌟",
  },
  {
    name: "Omar Khalil",
    role: "Powerlifter · Competition Prep",
    avatar: "O",
    gradient: "from-amber-600 to-orange-500",
    rating: 5,
    text: "As a competitive athlete, I needed a coach who understood periodization and peak timing. CHYL's coach matching algorithm nailed it. My performance numbers went through the roof ahead of nationals.",
    highlight: "PR in all 3 lifts",
    icon: "🏆",
  },
  {
    name: "Mariam Saad",
    role: "Physiotherapist · General Wellness",
    avatar: "M",
    gradient: "from-orange-500 to-amber-500",
    rating: 5,
    text: "I appreciate that CHYL takes injury history seriously. My coach designed all workouts around my lower back condition. Six months in and I'm stronger than I've ever been, with zero flare-ups.",
    highlight: "Pain-free & stronger than ever",
    icon: "✨",
  },
  {
    name: "Tarek Medhat",
    role: "Entrepreneur · Busy Schedule",
    avatar: "T",
    gradient: "from-red-500 to-orange-500",
    rating: 5,
    text: "I travel constantly and have zero time to plan. My CHYL coach created adaptable workout plans — gym, home, or hotel room. The meal plan had easy options for when I'm eating out. Total game-changer.",
    highlight: "50+ travel-friendly workouts",
    icon: "🌍",
  },
];

function StarRow({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < count ? "text-amber-400" : "text-zinc-700"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({
  t,
  index,
  hoveredIdx,
  setHoveredIdx,
}: {
  t: (typeof testimonials)[0];
  index: number;
  hoveredIdx: number | null;
  setHoveredIdx: (i: number | null) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const cardInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={cardInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.1 }}
      onMouseEnter={() => setHoveredIdx(index)}
      onMouseLeave={() => setHoveredIdx(null)}
      className={`glass-card rounded-2xl p-6 flex flex-col gap-4 transition-all duration-300 cursor-default ${
        hoveredIdx === index
          ? "border-orange-500/25 shadow-[0_0_30px_rgba(249,115,22,0.1)] -translate-y-1"
          : ""
      }`}
    >
      <svg
        className="w-7 h-7 text-orange-500/30"
        fill="currentColor"
        viewBox="0 0 30 30"
      >
        <path d="M9.2 2C4.8 2 2 5.2 2 9.2c0 3.6 2.2 6.6 5.4 7.8L4 28h6l5-11c.2-.4.2-.8 0-1.2C13.8 14.4 14 13 14 11.8V9.2C14 5.2 11.4 2 9.2 2zm16 0c-4.4 0-7.2 3.2-7.2 7.2 0 3.6 2.2 6.6 5.4 7.8L20 28h6l5-11c.2-.4.2-.8 0-1.2C29.8 14.4 30 13 30 11.8V9.2C30 5.2 27.4 2 25.2 2z" />
      </svg>
      <p className="text-zinc-300 text-sm leading-relaxed flex-1">{t.text}</p>
      <div className="inline-flex items-center gap-1.5 bg-orange-500/10 border border-orange-500/15 rounded-full px-3 py-1 w-fit">
        <span>{t.icon}</span>
        <span className="text-orange-400 text-xs font-semibold">
          {t.highlight}
        </span>
      </div>
      <div className="border-t border-white/5 pt-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-full bg-linear-to-br ${t.gradient} flex items-center justify-center text-white font-bold text-sm`}
          >
            {t.avatar}
          </div>
          <div>
            <p className="text-white font-semibold text-sm">{t.name}</p>
            <p className="text-zinc-600 text-xs">{t.role}</p>
          </div>
        </div>
        <StarRow count={t.rating} />
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const titleRef = useRef<HTMLDivElement>(null);
  const inView = useInView(titleRef, { once: true, margin: "-80px" });
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section id="testimonials" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-[#080a0f] to-[#0a0c14]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-100 rounded-full bg-orange-500/5 blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-4"
        >
          <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-1.5 mb-4">
            <span className="text-orange-400 text-xs font-semibold tracking-widest uppercase">
              Real Results
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Transformations That <span className="gradient-text">Speak</span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto">
            Over 10,000 clients have transformed their lives with CHYL.
            Here&apos;s what they say.
          </p>
        </motion.div>

        {/* Aggregate rating */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center justify-center gap-3 mb-14"
        >
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <svg
                key={s}
                className="w-5 h-5 text-amber-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-white font-bold text-xl">4.9</span>
          <span className="text-zinc-500">from 2,400+ reviews</span>
        </motion.div>

        <div className="section-divider mx-auto mb-14" />

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <TestimonialCard
              key={t.name}
              t={t}
              index={i}
              hoveredIdx={hoveredIdx}
              setHoveredIdx={setHoveredIdx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
