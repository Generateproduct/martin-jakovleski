"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const projects = [
  {
    id: 1,
    title: "Artifact Jewelry",
    category: "E-Commerce",
    description: "Luxury online jewelry store with elegant minimalist design. Features Cargo shipping integration, contact form for custom orders, full admin panel with real-time client-side interaction, and Supabase backend for complete inventory and order management.",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Resend", "REST API", "Cargo Shipping", "Admin Panel", "Real-time Sync"],
    color: "#D4AF37",
    link: "https://www.artifact-jewelry.com/",
    year: "2024",
    client: "Artifact Jewelry",
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const handleViewProject = () => {
    window.parent.postMessage({ type: "OPEN_EXTERNAL_URL", data: { url: project.link } }, "*");
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.2, duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
      className="group"
    >
      <div
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-zinc-900/80 to-zinc-950 border border-white/5"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="grid lg:grid-cols-2 gap-0">
          {/* Image Side */}
          <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[500px] overflow-hidden">
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"
              animate={isHovered ? { opacity: 0.4 } : { opacity: 0.6 }}
            />
            <motion.img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
              animate={isHovered ? { scale: 1.08 } : { scale: 1 }}
              transition={{ duration: 0.7, ease: [0.215, 0.61, 0.355, 1] }}
            />
            
            {/* Floating Badge */}
            <motion.div
              className="absolute top-6 left-6 z-20"
              initial={{ x: -30, opacity: 0 }}
              animate={isInView ? { x: 0, opacity: 1 } : {}}
              transition={{ delay: index * 0.2 + 0.3 }}
            >
              <span 
                className="px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-full backdrop-blur-md"
                style={{
                  backgroundColor: `${project.color}20`,
                  color: project.color,
                  border: `1px solid ${project.color}40`,
                }}
              >
                {project.category}
              </span>
            </motion.div>

            {/* Year Badge */}
            <motion.div
              className="absolute top-6 right-6 z-20"
              initial={{ x: 30, opacity: 0 }}
              animate={isInView ? { x: 0, opacity: 1 } : {}}
              transition={{ delay: index * 0.2 + 0.4 }}
            >
              <span className="px-3 py-1.5 text-xs font-mono text-white/60 bg-black/40 backdrop-blur-md rounded-full border border-white/10">
                {project.year}
              </span>
            </motion.div>
          </div>

          {/* Content Side */}
          <div className="relative p-8 lg:p-12 flex flex-col justify-center">
            {/* Decorative Line */}
            <motion.div
              className="absolute top-0 left-0 w-px h-full"
              style={{ backgroundColor: project.color }}
              initial={{ scaleY: 0 }}
              animate={isInView ? { scaleY: 1 } : {}}
              transition={{ delay: index * 0.2 + 0.5, duration: 0.8 }}
            />

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: index * 0.2 + 0.3 }}
            >
              <span className="text-xs font-medium text-zinc-500 uppercase tracking-widest">
                  Client: {project.client}
                </span>
            </motion.div>

            <motion.h3
              className="mt-4 text-3xl lg:text-4xl font-bold text-white leading-tight"
              initial={{ y: 20, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: index * 0.2 + 0.4 }}
            >
              {project.title}
            </motion.h3>

            <motion.p
              className="mt-4 text-zinc-400 leading-relaxed"
              initial={{ y: 20, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: index * 0.2 + 0.5 }}
            >
              {project.description}
            </motion.p>

            <motion.div
              className="mt-6 flex flex-wrap gap-2"
              initial={{ y: 20, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: index * 0.2 + 0.6 }}
            >
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 text-xs font-medium bg-white/5 text-zinc-300 rounded-lg border border-white/5 hover:border-white/20 transition-colors"
                >
                  {tag}
                </span>
              ))}
            </motion.div>

              <motion.div
                className="mt-8"
                initial={{ y: 20, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: index * 0.2 + 0.7 }}
              >
                <motion.a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn relative inline-flex items-center gap-3 px-8 py-4 overflow-hidden rounded-full font-semibold transition-all duration-300"
                  style={{
                    backgroundColor: project.color,
                    color: "#000",
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="relative z-10">View Project</span>
                  <motion.svg 
                    className="w-5 h-5 relative z-10" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                    animate={isHovered ? { x: [0, 4, 0] } : {}}
                    transition={{ duration: 0.6, repeat: isHovered ? Infinity : 0 }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </motion.svg>
                  <motion.div
                    className="absolute inset-0 bg-white/20"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.5 }}
                  />
                </motion.a>
              </motion.div>

            {/* Decorative Elements */}
            <div 
              className="absolute bottom-8 right-8 w-32 h-32 rounded-full blur-3xl opacity-20"
              style={{ backgroundColor: project.color }}
            />
          </div>
        </div>

        {/* Bottom Accent Line */}
        <motion.div
          className="absolute bottom-0 left-0 h-1"
          style={{ backgroundColor: project.color }}
          initial={{ width: 0 }}
          animate={isHovered ? { width: "100%" } : { width: "30%" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      
      {/* Background Decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -right-32 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" />
      </div>

      <div ref={containerRef} className="relative max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span 
            className="inline-block px-4 py-2 text-sm font-medium uppercase tracking-widest rounded-full bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            Featured Work
          </motion.span>
          <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Selected <span className="text-[#D4AF37]">Projects</span>
          </h2>
          <p className="mt-4 text-zinc-400 max-w-xl mx-auto">
            Explore the projects I&apos;ve crafted. Each one is unique with its own character and purpose.
          </p>
        </motion.div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-20 text-center"
        >
          <div className="inline-flex items-center gap-4 px-6 py-3 rounded-full bg-white/5 border border-white/10">
            <div className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
            <p className="text-zinc-400 text-sm">
              More projects coming soon
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-12 text-center"
        >
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-[#D4AF37] transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start a Project
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
