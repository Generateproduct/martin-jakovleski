"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  const rotateX = useTransform(y, [-300, 300], [5, -5]);
  const rotateY = useTransform(x, [-300, 300], [-5, 5]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set(clientX - innerWidth / 2);
      mouseY.set(clientY - innerHeight / 2);
      setMousePosition({ x: clientX, y: clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const titleVariants = {
    hidden: { opacity: 0, y: 100 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.15,
        duration: 0.8,
        ease: [0.215, 0.61, 0.355, 1],
      },
    }),
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -90 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        delay: 0.8 + i * 0.05,
        duration: 0.6,
        ease: [0.215, 0.61, 0.355, 1],
      },
    }),
  };

  const name = "MARTIN";

  const socialLinks = [
    { name: "GitHub", href: "https://github.com/Generateproduct" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/martin-jakovleski-820a0429b/" },
    { name: "Instagram", href: "https://www.instagram.com/martinjakovleski01/" },
  ];

  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-[#0a0a0a]">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#e4ff1a]/5 via-transparent to-transparent" />
        
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#e4ff1a]/10 blur-[120px]"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-[#00ff88]/8 blur-[100px]"
          animate={{
            x: [0, -40, 0],
            y: [0, -40, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {[
          { left: 5, top: 10 }, { left: 15, top: 25 }, { left: 25, top: 15 }, { left: 35, top: 45 },
          { left: 45, top: 30 }, { left: 55, top: 60 }, { left: 65, top: 20 }, { left: 75, top: 70 },
          { left: 85, top: 40 }, { left: 95, top: 55 }, { left: 10, top: 80 }, { left: 30, top: 90 },
          { left: 50, top: 85 }, { left: 70, top: 75 }, { left: 90, top: 65 }, { left: 20, top: 50 },
          { left: 40, top: 35 }, { left: 60, top: 95 }, { left: 80, top: 5 }, { left: 12, top: 42 },
        ].map((pos, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#e4ff1a]/30 rounded-full"
            style={{
              left: `${pos.left}%`,
              top: `${pos.top}%`,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + i * 0.2,
              repeat: Infinity,
              delay: i * 0.1,
            }}
          />
        ))}
      </div>

      <motion.div
        className="absolute w-6 h-6 rounded-full border border-[#e4ff1a]/50 pointer-events-none mix-blend-difference"
        style={{
          x: mousePosition.x - 12,
          y: mousePosition.y - 12,
        }}
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 1,
          repeat: Infinity,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 min-h-screen flex flex-col justify-center">
        <motion.div
          style={{ rotateX, rotateY, perspective: 1000 }}
          className="text-center lg:text-left"
        >
          <motion.div
            initial="hidden"
            animate="visible"
            custom={0}
            variants={titleVariants}
            className="mb-4"
          >
            <span className="inline-block px-4 py-2 text-sm font-medium text-[#e4ff1a] border border-[#e4ff1a]/30 rounded-full bg-[#e4ff1a]/5">
              Full-Stack Developer
            </span>
          </motion.div>

          <div className="overflow-hidden mb-6">
            <motion.h2
              initial="hidden"
              animate="visible"
              custom={1}
              variants={titleVariants}
              className="text-zinc-400 text-xl md:text-2xl font-medium"
            >
              Hello, I&apos;m
            </motion.h2>
          </div>

          <div className="overflow-hidden mb-8">
            <motion.h1
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-extrabold tracking-tighter leading-none"
              style={{ perspective: 1000 }}
            >
              {name.split("").map((letter, i) => (
                <motion.span
                  key={i}
                  custom={i}
                  initial="hidden"
                  animate="visible"
                  variants={letterVariants}
                  className="inline-block text-gradient"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {letter}
                </motion.span>
              ))}
            </motion.h1>
          </div>

          <motion.p
            initial="hidden"
            animate="visible"
            custom={3}
            variants={titleVariants}
            className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto lg:mx-0 mb-12 leading-relaxed"
          >
            Crafting immersive digital experiences with 
            <span className="text-[#e4ff1a]"> pixel-perfect precision</span> and 
            <span className="text-[#00ff88]"> modern technologies</span> that leave lasting impressions.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="visible"
            custom={4}
            variants={titleVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <motion.a
              href="#projects"
              className="group relative px-8 py-4 bg-[#e4ff1a] text-black font-bold rounded-full overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                View My Work
                <motion.svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </motion.svg>
              </span>
              <motion.div
                className="absolute inset-0 bg-white"
                initial={{ x: "-100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
            
            <motion.a
              href="#contact"
              className="group px-8 py-4 border border-white/20 text-white font-bold rounded-full hover:border-[#e4ff1a]/50 hover:bg-[#e4ff1a]/5 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="flex items-center justify-center gap-2">
                Get In Touch
                <svg className="w-5 h-5 transition-transform group-hover:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <motion.div
            className="flex flex-col items-center gap-2 text-zinc-500"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="text-xs uppercase tracking-widest">Scroll Down</span>
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-6"
        >
          {socialLinks.map((social, i) => (
            <motion.a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs uppercase tracking-widest text-zinc-500 hover:text-[#e4ff1a] transition-colors writing-mode-vertical"
              style={{ writingMode: "vertical-rl" }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2 + i * 0.1 }}
              whileHover={{ x: -5 }}
            >
              {social.name}
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
