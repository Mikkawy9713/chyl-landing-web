"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const traineeFeatures = [
  {
    icon: "🏋️",
    title: "Personalized Workout Plans",
    description:
      "Receive day-by-day workout schedules built by your coach, with exercise demos, sets, reps, and rest guidance.",
  },
  {
    icon: "🥗",
    title: "Custom Meal Plans",
    description:
      "Eat smarter with nutrition plans tailored to your body, goals, and food preferences — updated weekly.",
  },
  {
    icon: "📊",
    title: "Real-Time Progress Tracking",
    description:
      "Log your workouts and measurements. See beautiful graphs charting your transformation over time.",
  },
  {
    icon: "💬",
    title: "Direct Coach Messaging",
    description:
      "Ask questions, share updates, and get feedback directly from your coach through in-app messaging.",
  },
  {
    icon: "🎯",
    title: "Daily Task Checklists",
    description:
      "Stay accountable with daily habit trackers — hydration, sleep, steps, and training completion.",
  },
  {
    icon: "🏆",
    title: "Achievement Milestones",
    description:
      "Celebrate wins with milestone badges and progress photos shared with your coaching team.",
  },
];

const coachFeatures = [
  {
    icon: "📦",
    title: "Package Builder",
    description:
      "Create flexible coaching packages — set duration, pricing, and deliverables. Launch in minutes.",
  },
  {
    icon: "👥",
    title: "Client Management",
    description:
      "Manage all clients in one dashboard — view progress, review logs, and send personalized feedback.",
  },
  {
    icon: "📝",
    title: "Plan Templates",
    description:
      "Build reusable workout and meal plan templates. Assign, duplicate, and customize for each client.",
  },
  {
    icon: "💰",
    title: "Revenue Dashboard",
    description:
      "Track earnings, manage subscriptions, and get paid instantly. Full financial transparency.",
  },
  {
    icon: "🔒",
    title: "Verified Coach Badge",
    description:
      "Upload certifications and get your CHYL Verified badge — build trust and attract premium clients.",
  },
  {
    icon: "📱",
    title: "Client Engagement Tools",
    description:
      "Send check-in reminders, broadcast announcements, and schedule video call sessions seamlessly.",
  },
];

function FeatureCard({
  feature,
  index,
  accent = false,
}: {
  feature: { icon: string; title: string; description: string };
  index: number;
  accent?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`glass-card rounded-2xl p-6 group hover:border-orange-500/25 transition-all duration-300 ${
        accent ? "hover:bg-orange-500/5" : "hover:bg-white/5"
      }`}
    >
      <div className="text-3xl mb-4">{feature.icon}</div>
      <h4 className="text-white font-bold text-lg mb-2">{feature.title}</h4>
      <p className="text-zinc-400 text-sm leading-relaxed">
        {feature.description}
      </p>
    </motion.div>
  );
}

function FeaturesSection({
  id,
  badge,
  title,
  highlight,
  subtitle,
  features,
  side = "left",
}: {
  id: string;
  badge: string;
  title: string;
  highlight: string;
  subtitle: string;
  features: typeof traineeFeatures;
  side?: "left" | "right";
}) {
  const headerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section id={id} className="relative py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-[#080a0f] to-[#0a0c14]" />
      {side === "left" ? (
        <div className="absolute top-0 left-0 w-125 h-125 rounded-full bg-orange-500/5 blur-[130px]" />
      ) : (
        <div className="absolute top-0 right-0 w-125 h-125 rounded-full bg-amber-500/6 blur-[130px]" />
      )}

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-1.5 mb-4">
            <span className="text-orange-400 text-xs font-semibold tracking-widest uppercase">
              {badge}
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            {title} <span className="gradient-text">{highlight}</span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto">{subtitle}</p>
          <div className="section-divider mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} accent />
          ))}
        </div>
      </div>
    </section>
  );
}

export function TraineeFeatures() {
  return (
    <FeaturesSection
      id="for-trainees"
      badge="For Trainees"
      title="Everything You Need to"
      highlight="Transform"
      subtitle="CHYL puts your entire fitness journey in one place — plans, tracking, nutrition, and coaching support."
      features={traineeFeatures}
    />
  );
}

export function CoachFeatures() {
  return (
    <FeaturesSection
      id="for-coaches"
      badge="For Coaches"
      title="Grow Your Coaching"
      highlight="Business"
      subtitle="CHYL gives coaches the tools to deliver elite results at scale — with zero admin headaches."
      features={coachFeatures}
      side="right"
    />
  );
}
