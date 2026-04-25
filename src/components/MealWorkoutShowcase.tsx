"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const workoutDays = [
  {
    day: "Monday",
    label: "Push Day",
    tag: "Strength",
    tagColor: "bg-orange-500/15 text-orange-400",
    exercises: [
      { name: "Barbell Bench Press", sets: "4", reps: "8-10", rest: "90s" },
      { name: "Incline Dumbbell Press", sets: "3", reps: "10-12", rest: "75s" },
      { name: "Cable Fly", sets: "3", reps: "12-15", rest: "60s" },
      { name: "Overhead Press", sets: "4", reps: "8-10", rest: "90s" },
    ],
  },
  {
    day: "Tuesday",
    label: "Pull Day",
    tag: "Back & Biceps",
    tagColor: "bg-amber-500/15 text-amber-400",
    exercises: [
      { name: "Deadlift", sets: "4", reps: "5-6", rest: "120s" },
      { name: "Pull-Ups", sets: "4", reps: "8-10", rest: "90s" },
      { name: "Seated Cable Row", sets: "3", reps: "12", rest: "75s" },
      { name: "Barbell Curl", sets: "3", reps: "10-12", rest: "60s" },
    ],
  },
  {
    day: "Wednesday",
    label: "Legs Day",
    tag: "Lower Body",
    tagColor: "bg-red-500/15 text-red-400",
    exercises: [
      { name: "Back Squat", sets: "4", reps: "8-10", rest: "120s" },
      { name: "Romanian Deadlift", sets: "3", reps: "10-12", rest: "90s" },
      { name: "Leg Press", sets: "3", reps: "12-15", rest: "75s" },
      { name: "Calf Raises", sets: "4", reps: "15-20", rest: "60s" },
    ],
  },
];

const mealPlan = [
  {
    meal: "Breakfast",
    time: "7:00 AM",
    calories: 520,
    items: [
      "6 Egg Whites + 2 Whole Eggs Scrambled",
      "Oats with Banana & Honey",
      "Black Coffee",
    ],
    macros: { protein: 42, carbs: 65, fat: 14 },
    icon: "🌅",
  },
  {
    meal: "Pre-Workout",
    time: "12:30 PM",
    calories: 380,
    items: ["Grilled Chicken 150g", "Brown Rice 100g", "Broccoli & Spinach"],
    macros: { protein: 40, carbs: 45, fat: 8 },
    icon: "⚡",
  },
  {
    meal: "Post-Workout",
    time: "3:30 PM",
    calories: 440,
    items: ["Whey Protein Shake", "Sweet Potato 200g", "Greek Yogurt"],
    macros: { protein: 50, carbs: 52, fat: 6 },
    icon: "💪",
  },
  {
    meal: "Dinner",
    time: "7:00 PM",
    calories: 490,
    items: ["Salmon Fillet 200g", "Quinoa 80g", "Avocado + Mixed Salad"],
    macros: { protein: 44, carbs: 38, fat: 22 },
    icon: "🌙",
  },
];

function MacroBar({
  protein,
  carbs,
  fat,
}: {
  protein: number;
  carbs: number;
  fat: number;
}) {
  const total = protein + carbs + fat;
  return (
    <div className="flex gap-1 h-1.5 rounded-full overflow-hidden mt-2">
      <div
        style={{ width: `${(protein / total) * 100}%` }}
        className="bg-orange-500 rounded-full"
      />
      <div
        style={{ width: `${(carbs / total) * 100}%` }}
        className="bg-amber-400 rounded-full"
      />
      <div
        style={{ width: `${(fat / total) * 100}%` }}
        className="bg-zinc-500 rounded-full"
      />
    </div>
  );
}

export default function MealWorkoutShowcase() {
  const [activeDay, setActiveDay] = useState(0);
  const titleRef = useRef<HTMLDivElement>(null);
  const inView = useInView(titleRef, { once: true, margin: "-80px" });
  const contentRef = useRef<HTMLDivElement>(null);
  const contentInView = useInView(contentRef, { once: true, margin: "-60px" });

  return (
    <section className="relative py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-[#080a0f] to-[#0d0f18]" />
      <div className="absolute bottom-0 left-0 w-125 h-125 rounded-full bg-amber-500/5 blur-[130px]" />
      <div className="absolute top-0 right-0 w-100 h-100 rounded-full bg-orange-600/5 blur-[120px]" />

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
              Plans & Nutrition
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Expert <span className="gradient-text">Plans</span> Built for You
          </h2>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto">
            Your coach crafts structured weekly workout programs and
            personalized meal plans — everything scheduled and ready to follow.
          </p>
          <div className="section-divider mx-auto mt-6" />
        </motion.div>

        <motion.div
          ref={contentRef}
          initial={{ opacity: 0, y: 40 }}
          animate={contentInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {/* Workout Plan */}
          <div className="glass-card rounded-2xl overflow-hidden">
            {/* Header */}
            <div className="bg-linear-to-r from-orange-600/20 to-transparent border-b border-white/5 p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-orange-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-white font-bold">Workout Schedule</h3>
                  <p className="text-zinc-500 text-xs">Week 3 of 12</p>
                </div>
              </div>
              <span className="text-orange-400 text-xs font-semibold bg-orange-500/10 px-2.5 py-1 rounded-full">
                Strength Phase
              </span>
            </div>

            {/* Day tabs */}
            <div className="flex border-b border-white/5">
              {workoutDays.map((d, i) => (
                <button
                  key={d.day}
                  onClick={() => setActiveDay(i)}
                  className={`flex-1 py-3 text-sm font-medium transition-all ${
                    activeDay === i
                      ? "text-orange-400 border-b-2 border-orange-500"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {d.day.slice(0, 3)}
                </button>
              ))}
            </div>

            {/* Day content */}
            <div className="p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-white font-bold text-lg">
                    {workoutDays[activeDay].label}
                  </h4>
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${workoutDays[activeDay].tagColor}`}
                  >
                    {workoutDays[activeDay].tag}
                  </span>
                </div>
                <span className="text-zinc-600 text-sm">
                  {workoutDays[activeDay].exercises.length} Exercises
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {workoutDays[activeDay].exercises.map((ex, i) => (
                  <motion.div
                    key={ex.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                    className="flex items-center justify-between bg-white/3 rounded-xl px-4 py-3 border border-white/5"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-orange-500/15 text-orange-400 text-xs font-bold flex items-center justify-center">
                        {i + 1}
                      </span>
                      <span className="text-zinc-200 text-sm font-medium">
                        {ex.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-zinc-500">
                      <span className="text-orange-400 font-semibold">
                        {ex.sets} sets
                      </span>
                      <span>×</span>
                      <span>{ex.reps}</span>
                      <span className="hidden sm:inline text-zinc-600">|</span>
                      <span className="hidden sm:inline">{ex.rest}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Meal Plan */}
          <div className="glass-card rounded-2xl overflow-hidden">
            {/* Header */}
            <div className="bg-linear-to-r from-amber-600/15 to-transparent border-b border-white/5 p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-amber-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-white font-bold">Daily Meal Plan</h3>
                  <p className="text-zinc-500 text-xs">
                    2,430 kcal · Muscle Building
                  </p>
                </div>
              </div>
              <div className="flex gap-2 text-xs">
                <span className="text-orange-400 bg-orange-500/10 px-2 py-1 rounded-full">
                  P: 176g
                </span>
                <span className="text-amber-400 bg-amber-500/10 px-2 py-1 rounded-full">
                  C: 200g
                </span>
              </div>
            </div>

            <div className="p-5 flex flex-col gap-4">
              {mealPlan.map((meal, i) => (
                <motion.div
                  key={meal.meal}
                  initial={{ opacity: 0, x: 10 }}
                  animate={contentInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="bg-white/3 rounded-xl p-4 border border-white/5"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl">{meal.icon}</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-white font-bold text-sm">
                            {meal.meal}
                          </span>
                          <span className="text-zinc-600 text-xs">
                            {meal.time}
                          </span>
                        </div>
                        <p className="text-zinc-500 text-xs mt-0.5 leading-relaxed">
                          {meal.items.slice(0, 2).join(" · ")}
                          {meal.items.length > 2 && (
                            <span className="text-zinc-600">
                              {" "}
                              +{meal.items.length - 2}
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                    <span className="text-orange-400 font-bold text-sm shrink-0">
                      {meal.calories} kcal
                    </span>
                  </div>
                  <MacroBar {...meal.macros} />
                  <div className="flex gap-3 mt-1.5">
                    <span className="text-zinc-600 text-xs">
                      P {meal.macros.protein}g
                    </span>
                    <span className="text-zinc-600 text-xs">
                      C {meal.macros.carbs}g
                    </span>
                    <span className="text-zinc-600 text-xs">
                      F {meal.macros.fat}g
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
