"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const packages = [
  {
    tag: "Recommended",
    name: "12-Week Transformation",
    coach: "Ahmed Hassan",
    specialty: "Strength Training · Bodybuilding · Weight Loss",
    duration: "3 Months",
    price: "2,500 EGP",
    rating: 4.8,
    clients: "320+",
    experience: "8+",
    gradient: "from-orange-600 to-amber-500",
    features: [
      "5x Weekly Workout Programs",
      "Custom Macro Meal Plans",
      "Weekly Check-ins + Adjustments",
      "Direct Coach Messaging",
      "Progress Photo Reviews",
      "Supplement Guidance",
    ],
    popular: true,
  },
  {
    tag: "Nutrition Focus",
    name: "30-Day Lean Diet Plan",
    coach: "Youssef Ibrahim",
    specialty: "Nutrition · Meal Planning · Coach",
    duration: "1 Month",
    price: "1,200 EGP",
    rating: 4.5,
    clients: "120+",
    experience: "5+",
    gradient: "from-zinc-600 to-zinc-500",
    features: [
      "Daily Meal Plan Templates",
      "Calorie & Macro Tracking",
      "Grocery Shopping Lists",
      "Supplement Advice",
      "Bi-Weekly Check-ins",
    ],
    popular: false,
  },
  {
    tag: "Premium Bundle",
    name: "Elite 6-Month Program",
    coach: "Sarah Mohamed",
    specialty: "Nutrition · Weight Loss · Meal Planning",
    duration: "6 Months",
    price: "5,800 EGP",
    rating: 4.6,
    clients: "90+",
    experience: "7+",
    gradient: "from-amber-500 to-orange-400",
    features: [
      "Full Workout + Nutrition Plans",
      "Body Composition Analysis",
      "Monthly Program Resets",
      "Unlimited Coach Messaging",
      "Video Form Reviews",
      "Community Group Access",
    ],
    popular: false,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-3.5 h-3.5 ${star <= Math.floor(rating) ? "text-amber-400" : star - rating < 1 ? "text-amber-400 opacity-50" : "text-zinc-600"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="text-zinc-400 text-xs ml-1">{rating}</span>
    </div>
  );
}

function PackageCard({
  pkg,
  index,
}: {
  pkg: (typeof packages)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`relative glass-card rounded-3xl overflow-hidden flex flex-col transition-all duration-300 ${
        pkg.popular
          ? "border-orange-500/40 shadow-[0_0_40px_rgba(249,115,22,0.15)]"
          : "hover:border-orange-500/20"
      }`}
    >
      {/* Top accent bar */}
      <div className={`h-1 bg-linear-to-r ${pkg.gradient}`} />

      {/* Tag */}
      {pkg.popular && (
        <div className="absolute top-4 right-4">
          <span className="bg-linear-to-r from-orange-600 to-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            {pkg.tag}
          </span>
        </div>
      )}
      {!pkg.popular && (
        <div className="absolute top-4 right-4">
          <span className="bg-white/8 text-zinc-300 text-xs font-medium px-3 py-1 rounded-full border border-white/10">
            {pkg.tag}
          </span>
        </div>
      )}

      <div className="p-6 flex flex-col flex-1">
        {/* Coach info */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-full overflow-hidden bg-linear-to-br from-zinc-700 to-zinc-800 flex items-center justify-center border-2 border-orange-500/20">
            <span className="text-xl">{pkg.coach.charAt(0)}</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-white font-bold text-sm">{pkg.coach}</span>
              <svg
                className="w-3.5 h-3.5 text-orange-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <p className="text-zinc-500 text-xs">{pkg.specialty}</p>
          </div>
        </div>

        {/* Rating */}
        <StarRating rating={pkg.rating} />

        {/* Package name */}
        <h3 className="text-white font-extrabold text-xl mt-4 mb-1">
          {pkg.name}
        </h3>
        <p className="text-zinc-500 text-xs mb-5">{pkg.duration} Duration</p>

        {/* Stats */}
        <div className="flex items-center gap-4 mb-5 py-4 border-t border-b border-white/5">
          {[
            { icon: "👥", val: pkg.clients, lbl: "Clients" },
            { icon: "💪", val: pkg.experience + " yrs", lbl: "Experience" },
            { icon: "💰", val: pkg.price, lbl: "Price" },
          ].map((s) => (
            <div key={s.lbl} className="flex-1 text-center">
              <div className="text-sm font-bold text-white">{s.val}</div>
              <div className="text-xs text-zinc-500 mt-0.5">{s.lbl}</div>
            </div>
          ))}
        </div>

        {/* Features */}
        <ul className="flex flex-col gap-2.5 mb-6 flex-1">
          {pkg.features.map((f) => (
            <li
              key={f}
              className="flex items-start gap-2 text-zinc-300 text-sm"
            >
              <svg
                className="w-4 h-4 text-orange-500 mt-0.5 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              {f}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          className={`w-full py-3 rounded-xl font-bold text-sm transition-all ${
            pkg.popular
              ? "btn-primary text-white"
              : "border border-white/15 text-white hover:border-orange-500/40 hover:bg-orange-500/5"
          }`}
        >
          View Package
        </button>
      </div>
    </motion.div>
  );
}

export default function PackagePlanning() {
  const titleRef = useRef<HTMLDivElement>(null);
  const inView = useInView(titleRef, { once: true, margin: "-80px" });

  return (
    <section id="features" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-[#0a0c14] via-[#080a0f] to-[#0a0c14]" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-175 h-100 rounded-full bg-orange-500/6 blur-[140px]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-1.5 mb-4">
            <span className="text-orange-400 text-xs font-semibold tracking-widest uppercase">
              Coach Packages
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Choose Your <span className="gradient-text">Expert Plan</span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto">
            Each coach builds a fully structured package with everything you
            need. Browse, compare, and start today.
          </p>
          <div className="section-divider mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {packages.map((pkg, i) => (
            <PackageCard key={pkg.name} pkg={pkg} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
