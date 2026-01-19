"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const skills = [
  {
    category: "Frontend",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    items: [
      { name: "HTML / CSS / SCSS", level: 98 },
      { name: "React.js / Next.js", level: 95 },
      { name: "TypeScript / JavaScript", level: 92 },
      { name: "Tailwind CSS / Bootstrap", level: 95 },
    ],
  },
  {
    category: "Backend",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
      </svg>
    ),
    items: [
      { name: "Nest.js", level: 88 },
      { name: "Supabase", level: 90 },
      { name: "PostgreSQL", level: 85 },
      { name: "REST APIs", level: 92 },
    ],
  },
  {
    category: "Tools & Deployment",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    items: [
      { name: "Git / GitHub", level: 95 },
      { name: "Vercel", level: 92 },
      { name: "jQuery", level: 85 },
      { name: "VS Code", level: 98 },
    ],
  },
];

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm text-zinc-300">{name}</span>
        <motion.span
          className="text-xs text-[#e4ff1a] font-medium"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: delay + 0.5 }}
        >
          {level}%
        </motion.span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-[#e4ff1a] to-[#00ff88] rounded-full"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : {}}
          transition={{ delay, duration: 1, ease: [0.215, 0.61, 0.355, 1] }}
        />
      </div>
    </div>
  );
}

function SkillCard({ skill, index }: { skill: typeof skills[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.2, duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative group"
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-[#e4ff1a]/10 to-[#00ff88]/5 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
      />
      
      <div className="relative p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-[#e4ff1a]/30 transition-all duration-500 overflow-hidden">
        <motion.div
          className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#e4ff1a]/5 to-transparent rounded-full blur-2xl"
          animate={isHovered ? { scale: 1.5, opacity: 1 } : { scale: 1, opacity: 0.5 }}
          transition={{ duration: 0.5 }}
        />

        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-8">
            <motion.div
              className="w-14 h-14 rounded-2xl bg-[#e4ff1a]/10 border border-[#e4ff1a]/20 flex items-center justify-center text-[#e4ff1a]"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
            >
              {skill.icon}
            </motion.div>
            <div>
              <h3 className="text-xl font-bold text-white">{skill.category}</h3>
              <p className="text-sm text-zinc-500">{skill.items.length} skills</p>
            </div>
          </div>

          <div className="space-y-5">
            {skill.items.map((item, i) => (
              <SkillBar
                key={item.name}
                name={item.name}
                level={item.level}
                delay={0.3 + index * 0.2 + i * 0.1}
              />
            ))}
          </div>
        </div>

        <motion.div
          className="absolute bottom-4 right-4 text-6xl font-bold text-white/[0.02]"
          animate={isHovered ? { opacity: 0.1, scale: 1.1 } : { opacity: 0.02, scale: 1 }}
        >
          0{index + 1}
        </motion.div>
      </div>
    </motion.div>
  );
}

export function SkillsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const techLogos = [
    "HTML", "CSS", "SCSS", "Tailwind", "Bootstrap", "jQuery",
    "React.js", "Next.js", "JavaScript", "TypeScript", "Nest.js", 
    "Supabase", "PostgreSQL", "Vercel", "GitHub"
  ];

  return (
    <section id="skills" className="relative py-32 bg-[#0a0a0a] overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#e4ff1a]/20 to-transparent" />
        <motion.div
          className="absolute right-0 top-1/4 w-[500px] h-[500px] rounded-full bg-[#e4ff1a]/3 blur-[150px]"
          animate={{
            x: [0, -30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div ref={containerRef} className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-[#e4ff1a] text-sm font-medium uppercase tracking-widest">Skills & Expertise</span>
          <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            What I <span className="text-gradient">bring to the table</span>
          </h2>
          <p className="mt-6 text-lg text-zinc-400 max-w-2xl mx-auto">
            A comprehensive toolkit for building modern, performant, and visually stunning web applications.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <SkillCard key={skill.category} skill={skill} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-20 relative overflow-hidden py-8"
        >
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10" />
          
          <motion.div
            className="flex gap-8 items-center"
            animate={{ x: [0, -1200] }}
            transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          >
            {[...techLogos, ...techLogos].map((tech, i) => (
              <div
                key={`${tech}-${i}`}
                className="flex-shrink-0 px-6 py-3 bg-white/[0.02] border border-white/5 rounded-full text-zinc-400 hover:text-[#e4ff1a] hover:border-[#e4ff1a]/30 transition-all cursor-default whitespace-nowrap"
              >
                {tech}
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
