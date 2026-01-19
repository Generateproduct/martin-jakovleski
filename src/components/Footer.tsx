"use client";

import { motion } from "framer-motion";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 bg-[#0a0a0a] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2"
          >
            <span className="text-2xl font-bold">
              <span className="text-[#e4ff1a]">M</span>
              <span className="text-white">oe</span>
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm text-zinc-500"
          >
            © {currentYear} Moe. All rights reserved. Crafted with passion.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-6"
          >
            {["GitHub", "LinkedIn", "Dribbble"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-xs text-zinc-500 hover:text-[#e4ff1a] transition-colors uppercase tracking-wider"
              >
                {social}
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-8 h-px bg-gradient-to-r from-transparent via-[#e4ff1a]/20 to-transparent"
        />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-center text-xs text-zinc-600"
        >
          Built with Next.js, Tailwind CSS & Framer Motion
        </motion.p>
      </div>
    </footer>
  );
}
