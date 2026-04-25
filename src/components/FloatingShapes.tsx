"use client";

import { motion } from "framer-motion";

/* ── Shape SVG primitives ── */
type SP = { stroke: string };

const InvTriangle = ({ stroke }: SP) => (
  <svg viewBox="0 0 60 52" fill="none" className="w-full h-full">
    <polygon
      points="30,49 3,3 57,3"
      stroke={stroke}
      strokeWidth="1.5"
      fill="none"
    />
    <polygon
      points="30,38 17,16 43,16"
      stroke={stroke}
      strokeWidth="1"
      fill="none"
      opacity="0.5"
    />
  </svg>
);

const Triangle = ({ stroke }: SP) => (
  <svg viewBox="0 0 60 52" fill="none" className="w-full h-full">
    <polygon
      points="30,3 57,49 3,49"
      stroke={stroke}
      strokeWidth="1.5"
      fill="none"
    />
  </svg>
);

const Hexagon = ({ stroke }: SP) => (
  <svg viewBox="0 0 60 60" fill="none" className="w-full h-full">
    <polygon
      points="30,3 53,15 53,45 30,57 7,45 7,15"
      stroke={stroke}
      strokeWidth="1.5"
      fill="none"
    />
  </svg>
);

const Diamond = ({ stroke }: SP) => (
  <svg viewBox="0 0 60 60" fill="none" className="w-full h-full">
    <polygon
      points="30,3 57,30 30,57 3,30"
      stroke={stroke}
      strokeWidth="1.5"
      fill="none"
    />
    <polygon
      points="30,14 46,30 30,46 14,30"
      stroke={stroke}
      strokeWidth="1"
      fill="none"
      opacity="0.4"
    />
  </svg>
);

const Ring = ({ stroke }: SP) => (
  <svg viewBox="0 0 60 60" fill="none" className="w-full h-full">
    <circle
      cx="30"
      cy="30"
      r="27"
      stroke={stroke}
      strokeWidth="1.5"
      fill="none"
    />
    <circle
      cx="30"
      cy="30"
      r="20"
      stroke={stroke}
      strokeWidth="0.8"
      fill="none"
      opacity="0.4"
    />
  </svg>
);

const Plus = ({ stroke }: SP) => (
  <svg viewBox="0 0 60 60" fill="none" className="w-full h-full">
    <line x1="30" y1="5" x2="30" y2="55" stroke={stroke} strokeWidth="1.5" />
    <line x1="5" y1="30" x2="55" y2="30" stroke={stroke} strokeWidth="1.5" />
  </svg>
);

/* ── Shape definitions ── */
// Each shape has: a fixed start position, 2-D drift keyframes (px), rotation, opacity, duration, delay
const SHAPES = [
  // ── Far left column ──
  {
    Shape: InvTriangle,
    stroke: "#f97316",
    size: 100,
    left: "3%",
    top: "10%",
    x: [0, 140, 280, 160, 0],
    y: [0, 100, 220, 350, 0],
    rotate: [0, 90, 210, 330, 360],
    opacity: [0.12, 0.2, 0.14, 0.2, 0.12],
    dur: 52,
    delay: 0,
  },
  {
    Shape: Diamond,
    stroke: "#fff",
    size: 60,
    left: "8%",
    top: "48%",
    x: [0, 220, 360, 140, 0],
    y: [0, -160, 60, 260, 0],
    rotate: [0, 90, 180, 270, 360],
    opacity: [0.08, 0.14, 0.08],
    dur: 44,
    delay: 7,
  },
  {
    Shape: Triangle,
    stroke: "#f97316",
    size: 50,
    left: "12%",
    top: "80%",
    x: [0, 190, 320, 90, 0],
    y: [0, -260, -100, -420, 0],
    rotate: [360, 180, 0],
    opacity: [0.1, 0.17, 0.1],
    dur: 38,
    delay: 16,
  },

  // ── Centre-left column ──
  {
    Shape: Hexagon,
    stroke: "#fb923c",
    size: 80,
    left: "28%",
    top: "4%",
    x: [0, -70, 160, 210, 0],
    y: [0, 210, 360, 140, 0],
    rotate: [0, 60, 180, 300, 360],
    opacity: [0.09, 0.15, 0.1, 0.15, 0.09],
    dur: 58,
    delay: 20,
  },
  {
    Shape: Ring,
    stroke: "#f97316",
    size: 90,
    left: "32%",
    top: "57%",
    x: [0, 160, -60, 220, 0],
    y: [0, -310, -110, -260, 0],
    rotate: [0, 360],
    opacity: [0.08, 0.14, 0.08],
    dur: 46,
    delay: 5,
  },
  {
    Shape: Plus,
    stroke: "#fff",
    size: 50,
    left: "20%",
    top: "87%",
    x: [0, 320, 160, 420, 0],
    y: [0, -200, -420, -100, 0],
    rotate: [0, 90, 180, 270, 360],
    opacity: [0.07, 0.12, 0.07],
    dur: 50,
    delay: 30,
  },

  // ── Centre column ──
  {
    Shape: Triangle,
    stroke: "#f97316",
    size: 70,
    left: "47%",
    top: "14%",
    x: [0, -210, 110, 310, 0],
    y: [0, 160, 420, 200, 0],
    rotate: [0, 120, 240, 360],
    opacity: [0.1, 0.16, 0.1],
    dur: 54,
    delay: 11,
  },
  {
    Shape: InvTriangle,
    stroke: "#fff",
    size: 55,
    left: "51%",
    top: "72%",
    x: [0, -110, -320, -160, 0],
    y: [0, -210, -60, -360, 0],
    rotate: [0, -180, -360],
    opacity: [0.08, 0.13, 0.08],
    dur: 42,
    delay: 26,
  },

  // ── Centre-right column ──
  {
    Shape: Diamond,
    stroke: "#f97316",
    size: 85,
    left: "65%",
    top: "7%",
    x: [0, -310, -100, 160, 0],
    y: [0, 210, 420, 150, 0],
    rotate: [0, 45, 135, 225, 315, 360],
    opacity: [0.1, 0.17, 0.11, 0.17, 0.1],
    dur: 60,
    delay: 3,
  },
  {
    Shape: Hexagon,
    stroke: "#fff",
    size: 65,
    left: "70%",
    top: "52%",
    x: [0, -210, -360, -100, 0],
    y: [0, -100, 160, -210, 0],
    rotate: [360, 240, 120, 0],
    opacity: [0.07, 0.12, 0.07],
    dur: 47,
    delay: 18,
  },
  {
    Shape: Ring,
    stroke: "#fb923c",
    size: 75,
    left: "60%",
    top: "84%",
    x: [0, -160, -320, -55, 0],
    y: [0, -310, -160, -420, 0],
    rotate: [0, 360],
    opacity: [0.08, 0.14, 0.08],
    dur: 40,
    delay: 12,
  },

  // ── Far right column ──
  {
    Shape: InvTriangle,
    stroke: "#f97316",
    size: 92,
    left: "84%",
    top: "18%",
    x: [0, -310, -160, -420, 0],
    y: [0, 160, 370, 100, 0],
    rotate: [0, 180, 360],
    opacity: [0.1, 0.18, 0.1],
    dur: 50,
    delay: 8,
  },
  {
    Shape: Plus,
    stroke: "#f97316",
    size: 44,
    left: "91%",
    top: "62%",
    x: [0, -220, -420, -110, 0],
    y: [0, -110, 110, -260, 0],
    rotate: [0, 90, 180, 270, 360],
    opacity: [0.08, 0.13, 0.08],
    dur: 36,
    delay: 23,
  },
  {
    Shape: Triangle,
    stroke: "#fff",
    size: 62,
    left: "77%",
    top: "90%",
    x: [0, -110, -310, -210, 0],
    y: [0, -360, -160, -520, 0],
    rotate: [360, 180, 0],
    opacity: [0.07, 0.12, 0.07],
    dur: 45,
    delay: 36,
  },
] as const;

export default function FloatingShapes() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 0 }}
    >
      {SHAPES.map(
        (
          { Shape, stroke, size, left, top, x, y, rotate, opacity, dur, delay },
          i,
        ) => (
          <motion.div
            key={i}
            className="absolute"
            style={{ left, top, width: size, height: size }}
            animate={{
              x: [...x],
              y: [...y],
              rotate: [...rotate],
              opacity: [...opacity],
            }}
            transition={{
              duration: dur,
              repeat: Infinity,
              ease: "linear",
              delay,
            }}
          >
            <Shape stroke={stroke} />
          </motion.div>
        ),
      )}
    </div>
  );
}
