"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const metrics = [
  {
    label: "Body Weight",
    unit: "kg",
    data: [88, 86.5, 85, 83, 81.5, 80, 78.5, 77],
    color: "#f97316",
  },
  {
    label: "Body Fat",
    unit: "%",
    data: [22, 21.2, 20.5, 19.8, 18.9, 18, 17.2, 16.5],
    color: "#fbbf24",
  },
  {
    label: "Muscle Mass",
    unit: "kg",
    data: [62, 62.5, 63, 63.8, 64.5, 65.2, 66, 66.8],
    color: "#34d399",
  },
];

const weekLabels = [
  "Wk 1",
  "Wk 2",
  "Wk 3",
  "Wk 4",
  "Wk 5",
  "Wk 6",
  "Wk 7",
  "Wk 8",
];

function MiniSparkline({
  data,
  color,
  width = 200,
  height = 60,
}: {
  data: number[];
  color: string;
  width?: number;
  height?: number;
}) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data.map((val, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((val - min) / range) * (height - 10) - 5;
    return `${x},${y}`;
  });

  const areaPoints = [`0,${height}`, ...points, `${width},${height}`];

  return (
    <svg width={width} height={height} className="overflow-visible">
      <defs>
        <linearGradient
          id={`grad-${color.replace("#", "")}`}
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon
        points={areaPoints.join(" ")}
        fill={`url(#grad-${color.replace("#", "")})`}
      />
      <polyline
        points={points.join(" ")}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {data.map((_, i) => {
        const [x, y] = points[i].split(",").map(Number);
        return i === data.length - 1 ? (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="4"
            fill={color}
            stroke="rgba(0,0,0,0.5)"
            strokeWidth="1.5"
          />
        ) : null;
      })}
    </svg>
  );
}

const habitData = [
  { label: "Workouts Done", value: 7, total: 7, icon: "🏋️" },
  { label: "Meals Logged", value: 6, total: 7, icon: "🥗" },
  { label: "Water Goal", value: 5, total: 7, icon: "💧" },
  { label: "Steps Goal", value: 7, total: 7, icon: "👣" },
];

export default function ProgressTracking() {
  const titleRef = useRef<HTMLDivElement>(null);
  const inView = useInView(titleRef, { once: true, margin: "-80px" });
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section ref={sectionRef} className="relative py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-[#0d0f18] to-[#080a0f]" />
      <motion.div
        style={{ y: parallaxY }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-1/4 right-1/4 w-100 h-100 rounded-full bg-green-500/5 blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/4 w-125 h-125 rounded-full bg-orange-500/5 blur-[130px]" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-1.5 mb-4">
            <span className="text-orange-400 text-xs font-semibold tracking-widest uppercase">
              Progress Tracking
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Watch Your <span className="gradient-text">Transformation</span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto">
            Data-driven progress tracking so you and your coach can see exactly
            what&apos;s working — and optimize everything.
          </p>
          <div className="section-divider mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Metrics panel */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-card rounded-2xl overflow-hidden"
          >
            <div className="bg-linear-to-r from-orange-600/15 to-transparent border-b border-white/5 p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-white font-bold">
                  Body Metrics — 8 Week Progress
                </h3>
                <span className="text-green-400 text-xs font-semibold bg-green-500/10 px-2.5 py-1 rounded-full">
                  On Track ↑
                </span>
              </div>
            </div>
            <div className="p-5 flex flex-col gap-5">
              {metrics.map((metric, i) => {
                const first = metric.data[0];
                const last = metric.data[metric.data.length - 1];
                const diff = last - first;
                const pct = ((Math.abs(diff) / first) * 100).toFixed(1);
                const improved =
                  metric.label === "Muscle Mass" ? diff > 0 : diff < 0;

                return (
                  <motion.div
                    key={metric.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="bg-white/3 rounded-xl p-4 border border-white/5"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-zinc-300 font-medium text-sm">
                        {metric.label}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-zinc-500 text-xs">
                          {first}
                          {metric.unit} →{" "}
                          <span className="text-white font-bold">
                            {last}
                            {metric.unit}
                          </span>
                        </span>
                        <span
                          className={`text-xs font-bold px-2 py-0.5 rounded-full ${improved ? "text-green-400 bg-green-500/10" : "text-red-400 bg-red-500/10"}`}
                        >
                          {improved ? "-" : "+"}
                          {pct}%
                        </span>
                      </div>
                    </div>
                    <MiniSparkline
                      data={metric.data}
                      color={metric.color}
                      width={320}
                      height={55}
                    />
                    <div className="flex justify-between mt-1">
                      {weekLabels.map((w) => (
                        <span key={w} className="text-zinc-700 text-[10px]">
                          {w}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right column: Habit tracker + Daily streak */}
          <div className="flex flex-col gap-6">
            {/* This week habits */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="glass-card rounded-2xl overflow-hidden"
            >
              <div className="bg-linear-to-r from-amber-600/12 to-transparent border-b border-white/5 p-5">
                <h3 className="text-white font-bold">This Week Habits</h3>
                <p className="text-zinc-500 text-xs mt-0.5">
                  Mon–Sun consistency tracking
                </p>
              </div>
              <div className="p-5 grid grid-cols-2 gap-3">
                {habitData.map((h, i) => (
                  <motion.div
                    key={h.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.4 + i * 0.08 }}
                    className="bg-white/3 rounded-xl p-4 border border-white/5"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xl">{h.icon}</span>
                      <span className="text-xs text-zinc-500">
                        {h.value}/{h.total}
                      </span>
                    </div>
                    <p className="text-zinc-300 text-xs font-medium mb-2">
                      {h.label}
                    </p>
                    {/* Day dots */}
                    <div className="flex gap-1">
                      {Array.from({ length: 7 }).map((_, d) => (
                        <div
                          key={d}
                          className={`flex-1 h-1.5 rounded-full ${d < h.value ? "bg-orange-500" : "bg-white/8"}`}
                        />
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Coach feedback card */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="glass-card rounded-2xl p-5"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-linear-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white font-bold shrink-0">
                  A
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-white font-bold text-sm">
                      Ahmed Hassan
                    </span>
                    <span className="text-zinc-600 text-xs">
                      · Coach Feedback
                    </span>
                  </div>
                  <p className="text-zinc-300 text-sm leading-relaxed">
                    {
                      "Outstanding progress this week! 🔥 Your consistency is showing — you're down 2kg from last week. Keep up the cardio sessions and we'll review your macros on Sunday."
                    }
                  </p>
                  <div className="flex items-center gap-3 mt-3">
                    <span className="text-zinc-600 text-xs">2 hours ago</span>
                    <div className="flex items-center gap-1 text-xs text-orange-400">
                      <svg
                        className="w-3.5 h-3.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                      </svg>
                      Motivating
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Overall progress ring */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="glass-card rounded-2xl p-5 flex items-center gap-5"
            >
              <div className="relative w-20 h-20 shrink-0">
                <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
                  <circle
                    cx="40"
                    cy="40"
                    r="32"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="8"
                    fill="none"
                  />
                  <circle
                    cx="40"
                    cy="40"
                    r="32"
                    stroke="url(#progressGrad)"
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 32 * 0.73} ${2 * Math.PI * 32}`}
                  />
                  <defs>
                    <linearGradient
                      id="progressGrad"
                      x1="0"
                      y1="0"
                      x2="1"
                      y2="0"
                    >
                      <stop offset="0%" stopColor="#f97316" />
                      <stop offset="100%" stopColor="#fbbf24" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white font-extrabold text-lg">73%</span>
                </div>
              </div>
              <div>
                <h4 className="text-white font-bold text-lg">Goal Progress</h4>
                <p className="text-zinc-400 text-sm mt-1">
                  6 of 8 weeks complete. You&apos;re ahead of schedule on your
                  12-week transformation plan.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
