"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const stats = [
    { value: "5+", label: "Years Experience" },
    { value: "50+", label: "Projects Completed" },
    { value: "30+", label: "Happy Clients" },
    { value: "100%", label: "Dedication" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.215, 0.61, 0.355, 1],
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8, rotateY: -15 },
    visible: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        duration: 1,
        ease: [0.215, 0.61, 0.355, 1],
      },
    },
  };

  return (
    <section id="about" className="relative py-32 bg-[#0a0a0a] overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#e4ff1a]/20 to-transparent" />
        <motion.div
          className="absolute -left-40 top-1/3 w-80 h-80 rounded-full bg-[#00ff88]/5 blur-[100px]"
          animate={{
            y: [0, 30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div ref={containerRef} className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          <motion.div variants={imageVariants} className="relative">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#e4ff1a]/20 via-[#00ff88]/10 to-transparent z-10" />
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80"
                alt="Profile"
                className="w-full h-full object-cover"
              />
              
              <motion.div
                className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#e4ff1a] rounded-2xl flex items-center justify-center"
                animate={{
                  rotate: [0, 5, 0, -5, 0],
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="text-4xl font-bold text-black">5+</span>
              </motion.div>
              
              <motion.div
                className="absolute -top-4 -left-4 px-6 py-3 bg-[#111111] border border-white/10 rounded-xl"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                <span className="text-[#e4ff1a] font-medium">Available for work</span>
              </motion.div>
            </div>

            <motion.div
              className="absolute -z-10 inset-0 rounded-3xl border border-[#e4ff1a]/20"
              style={{ transform: "translate(20px, 20px)" }}
              animate={{
                borderColor: ["rgba(228,255,26,0.2)", "rgba(0,255,136,0.2)", "rgba(228,255,26,0.2)"],
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </motion.div>

          <div className="space-y-8">
            <motion.div variants={itemVariants}>
              <span className="text-[#e4ff1a] text-sm font-medium uppercase tracking-widest">About Me</span>
              <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Passionate about creating
                <span className="text-gradient"> digital experiences</span>
              </h2>
            </motion.div>

            <motion.p variants={itemVariants} className="text-lg text-zinc-400 leading-relaxed">
              I&apos;m a front-end developer and UI designer based in Macedonia, specializing in 
              crafting beautiful, responsive, and highly interactive web experiences. With over 
              5 years of experience, I transform ideas into pixel-perfect realities.
            </motion.p>

            <motion.p variants={itemVariants} className="text-lg text-zinc-400 leading-relaxed">
              My approach combines technical expertise with creative vision, ensuring every project 
              not only looks stunning but performs flawlessly. I believe great design should be 
              both beautiful and functional.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-3 pt-4">
              {["React", "Next.js", "TypeScript", "Framer Motion", "Tailwind CSS"].map((tech, i) => (
                <motion.span
                  key={tech}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-zinc-300 hover:border-[#e4ff1a]/50 hover:text-[#e4ff1a] transition-all cursor-default"
                  whileHover={{ scale: 1.05, y: -2 }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.8 + i * 0.1 }}
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="text-center p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-[#e4ff1a]/30 transition-colors"
                  whileHover={{ y: -5, scale: 1.02 }}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 1 + i * 0.15 }}
                >
                  <motion.span
                    className="block text-3xl md:text-4xl font-bold text-gradient"
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ delay: 1.2 + i * 0.15, type: "spring", stiffness: 200 }}
                  >
                    {stat.value}
                  </motion.span>
                  <span className="text-xs text-zinc-500 uppercase tracking-wider mt-2 block">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
