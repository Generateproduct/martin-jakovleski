"use client";

import { memo, useMemo } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const particles = [
  { left: 5, top: 10 }, { left: 15, top: 25 }, { left: 25, top: 15 }, { left: 35, top: 45 },
  { left: 45, top: 30 }, { left: 55, top: 60 }, { left: 65, top: 20 }, { left: 75, top: 70 },
  { left: 85, top: 40 }, { left: 95, top: 55 }, { left: 10, top: 80 }, { left: 30, top: 90 },
  { left: 50, top: 85 }, { left: 70, top: 75 }, { left: 90, top: 65 }, { left: 20, top: 50 },
  { left: 40, top: 35 }, { left: 60, top: 95 }, { left: 80, top: 5 }, { left: 12, top: 42 },
  { left: 8, top: 120 }, { left: 22, top: 135 }, { left: 38, top: 110 }, { left: 52, top: 145 },
  { left: 68, top: 125 }, { left: 82, top: 140 }, { left: 92, top: 115 }, { left: 18, top: 155 },
  { left: 48, top: 160 }, { left: 78, top: 150 }, { left: 5, top: 180 }, { left: 25, top: 195 },
  { left: 45, top: 175 }, { left: 65, top: 190 }, { left: 85, top: 185 }, { left: 15, top: 210 },
  { left: 35, top: 225 }, { left: 55, top: 215 }, { left: 75, top: 230 }, { left: 95, top: 205 },
  { left: 10, top: 250 }, { left: 30, top: 265 }, { left: 50, top: 245 }, { left: 70, top: 270 },
  { left: 90, top: 255 }, { left: 20, top: 290 }, { left: 40, top: 305 }, { left: 60, top: 285 },
  { left: 80, top: 310 }, { left: 3, top: 330 }, { left: 33, top: 345 }, { left: 63, top: 335 },
  { left: 93, top: 320 }, { left: 13, top: 365 }, { left: 43, top: 380 }, { left: 73, top: 355 },
  { left: 23, top: 410 }, { left: 53, top: 425 }, { left: 83, top: 400 }, { left: 7, top: 450 },
];

const stars = [
  { left: 2, top: 15, size: 2 },
  { left: 98, top: 45, size: 3 },
  { left: 5, top: 75, size: 2 },
  { left: 95, top: 25, size: 2 },
  { left: 3, top: 55, size: 3 },
  { left: 97, top: 85, size: 2 },
];

const Particle = memo(function Particle({ pos, index }: { pos: { left: number; top: number }; index: number }) {
  const duration = 4 + (index % 5) * 0.5;
  const delay = (index % 10) * 0.3;
  
  return (
    <motion.div
      className="absolute w-1 h-1 bg-[#e4ff1a]/20 rounded-full will-change-transform"
      style={{
        left: `${pos.left}%`,
        top: `${pos.top}vh`,
      }}
      animate={{
        opacity: [0.1, 0.6, 0.1],
        scale: [1, 2, 1],
        y: [0, -20, 0],
      }}
      transition={{
        duration,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
    />
  );
});

const Star = memo(function Star({ star, index }: { star: { left: number; top: number; size: number }; index: number }) {
  return (
    <motion.div
      className="absolute rounded-full bg-white will-change-transform"
      style={{
        left: `${star.left}%`,
        top: `${star.top}vh`,
        width: star.size,
        height: star.size,
      }}
      animate={{
        opacity: [0.2, 1, 0.2],
        scale: [1, 1.5, 1],
        boxShadow: [
          "0 0 0px rgba(228,255,26,0)",
          "0 0 20px rgba(228,255,26,0.8)",
          "0 0 0px rgba(228,255,26,0)",
        ],
      }}
      transition={{
        duration: 3 + index * 0.5,
        repeat: Infinity,
        delay: index * 0.8,
      }}
    />
  );
});

function AnimatedBackgroundInner() {
  const { scrollYProgress } = useScroll();
  
  const blob1X = useTransform(scrollYProgress, [0, 0.5, 1], [0, 200, -100]);
  const blob1Y = useTransform(scrollYProgress, [0, 0.5, 1], [0, 300, 600]);
  const blob2X = useTransform(scrollYProgress, [0, 0.5, 1], [0, -150, 100]);
  const blob2Y = useTransform(scrollYProgress, [0, 0.5, 1], [0, 400, 800]);
  const blob3X = useTransform(scrollYProgress, [0, 0.5, 1], [0, 100, -200]);
  const blob3Y = useTransform(scrollYProgress, [0, 0.5, 1], [0, 500, 1000]);
  const blob4X = useTransform(scrollYProgress, [0, 0.5, 1], [0, -80, 150]);
  const blob4Y = useTransform(scrollYProgress, [0, 0.5, 1], [0, 200, 400]);

  const particleElements = useMemo(() => 
    particles.map((pos, i) => <Particle key={i} pos={pos} index={i} />),
    []
  );

  const starElements = useMemo(() => 
    stars.map((star, i) => <Star key={`star-${i}`} star={star} index={i} />),
    []
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#e4ff1a]/3 via-transparent to-transparent" />

      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full bg-[#e4ff1a]/8 blur-[180px] will-change-transform"
        style={{
          top: "5%",
          left: "10%",
          x: blob1X,
          y: blob1Y,
        }}
        animate={{
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full bg-[#00ff88]/6 blur-[160px] will-change-transform"
        style={{
          top: "20%",
          right: "5%",
          x: blob2X,
          y: blob2Y,
        }}
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute w-[450px] h-[450px] rounded-full bg-[#ff6b6b]/5 blur-[140px] will-change-transform"
        style={{
          top: "50%",
          left: "30%",
          x: blob3X,
          y: blob3Y,
        }}
        animate={{
          scale: [1, 1.4, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute w-[550px] h-[550px] rounded-full bg-[#a855f7]/5 blur-[150px] will-change-transform"
        style={{
          top: "70%",
          right: "20%",
          x: blob4X,
          y: blob4Y,
        }}
        animate={{
          scale: [1, 1.25, 1],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <svg className="absolute inset-0 w-full h-[500vh] opacity-[0.02]">
        <defs>
          <pattern id="global-grid" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#global-grid)" />
      </svg>

      {particleElements}
      {starElements}
    </div>
  );
}

export const AnimatedBackground = memo(AnimatedBackgroundInner);
