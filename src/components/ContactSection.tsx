"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

export function ContactSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormState({ name: "", email: "", subject: "", message: "" });
      } else {
        setSubmitStatus("error");
      }
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      label: "Email",
      value: "martin.jakovleski@uklo.edu.mk",
      href: "mailto:martin.jakovleski@uklo.edu.mk",
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      label: "Location",
      value: "Kicevo, Macedonia",
      href: "#",
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      label: "Phone",
      value: "+389 76 775 672",
      href: "tel:+38976775672",
    },
  ];

  const socialLinks = [
    { name: "GitHub", href: "https://github.com/Generateproduct", icon: "G" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/martin-jakovleski-820a0429b/", icon: "in" },
    { name: "Instagram", href: "https://www.instagram.com/martinjakovleski01/", icon: "Ig" },
    { name: "Facebook", href: "https://www.facebook.com/M.Jakovleski", icon: "Fb" },
  ];

  return (
<section id="contact" className="relative py-32 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#e4ff1a]/20 to-transparent" />

      <div ref={containerRef} className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-[#e4ff1a] text-sm font-medium uppercase tracking-widest">Get In Touch</span>
          <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Let&apos;s <span className="text-gradient">work together</span>
          </h2>
          <p className="mt-6 text-lg text-zinc-400 max-w-2xl mx-auto">
            Have a project in mind? Let&apos;s discuss how we can bring your vision to life.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="space-y-6">
              {contactInfo.map((info, i) => (
                <motion.a
                  key={info.label}
                  href={info.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                  className="group flex items-center gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-[#e4ff1a]/30 transition-all duration-300"
                  whileHover={{ x: 5 }}
                >
                  <div className="w-12 h-12 rounded-xl bg-[#e4ff1a]/10 border border-[#e4ff1a]/20 flex items-center justify-center text-[#e4ff1a] group-hover:bg-[#e4ff1a]/20 transition-colors">
                    {info.icon}
                  </div>
                  <div>
                    <span className="block text-xs text-zinc-500 uppercase tracking-wider">{info.label}</span>
                    <span className="block text-white font-medium group-hover:text-[#e4ff1a] transition-colors">{info.value}</span>
                  </div>
                </motion.a>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="pt-8 border-t border-white/5"
            >
              <h3 className="text-sm text-zinc-500 uppercase tracking-wider mb-4">Follow Me</h3>
              <div className="flex gap-3">
                {socialLinks.map((social, i) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-center text-zinc-400 hover:text-[#e4ff1a] hover:border-[#e4ff1a]/30 transition-all"
                    whileHover={{ y: -5, scale: 1.1 }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.7 + i * 0.1 }}
                  >
                    <span className="text-xs font-bold">{social.icon}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <motion.div
                  className="relative"
                  whileTap={{ scale: 0.995 }}
                >
                  <motion.label
                    className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                      focusedField === "name" || formState.name
                        ? "top-2 text-xs text-[#e4ff1a]"
                        : "top-1/2 -translate-y-1/2 text-zinc-500"
                    }`}
                  >
                    Your Name
                  </motion.label>
                  <input
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField(null)}
                    className="w-full pt-7 pb-3 px-4 bg-white/[0.02] border border-white/5 rounded-xl text-white focus:border-[#e4ff1a]/50 focus:bg-white/[0.04] transition-all outline-none"
                  />
                  <motion.div
                    className="absolute bottom-0 left-0 h-0.5 bg-[#e4ff1a]"
                    initial={{ width: 0 }}
                    animate={{ width: focusedField === "name" ? "100%" : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>

                <motion.div
                  className="relative"
                  whileTap={{ scale: 0.995 }}
                >
                  <motion.label
                    className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                      focusedField === "email" || formState.email
                        ? "top-2 text-xs text-[#e4ff1a]"
                        : "top-1/2 -translate-y-1/2 text-zinc-500"
                    }`}
                  >
                    Your Email
                  </motion.label>
                  <input
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField(null)}
                    className="w-full pt-7 pb-3 px-4 bg-white/[0.02] border border-white/5 rounded-xl text-white focus:border-[#e4ff1a]/50 focus:bg-white/[0.04] transition-all outline-none"
                  />
                  <motion.div
                    className="absolute bottom-0 left-0 h-0.5 bg-[#e4ff1a]"
                    initial={{ width: 0 }}
                    animate={{ width: focusedField === "email" ? "100%" : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              </div>

              <motion.div
                className="relative"
                whileTap={{ scale: 0.995 }}
              >
                <motion.label
                  className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                    focusedField === "subject" || formState.subject
                      ? "top-2 text-xs text-[#e4ff1a]"
                      : "top-1/2 -translate-y-1/2 text-zinc-500"
                  }`}
                >
                  Subject
                </motion.label>
                <input
                  type="text"
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                  onFocus={() => setFocusedField("subject")}
                  onBlur={() => setFocusedField(null)}
                  className="w-full pt-7 pb-3 px-4 bg-white/[0.02] border border-white/5 rounded-xl text-white focus:border-[#e4ff1a]/50 focus:bg-white/[0.04] transition-all outline-none"
                />
                <motion.div
                  className="absolute bottom-0 left-0 h-0.5 bg-[#e4ff1a]"
                  initial={{ width: 0 }}
                  animate={{ width: focusedField === "subject" ? "100%" : 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>

              <motion.div
                className="relative"
                whileTap={{ scale: 0.995 }}
              >
                <motion.label
                  className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                    focusedField === "message" || formState.message
                      ? "top-2 text-xs text-[#e4ff1a]"
                      : "top-6 text-zinc-500"
                  }`}
                >
                  Your Message
                </motion.label>
                <textarea
                  rows={5}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  onFocus={() => setFocusedField("message")}
                  onBlur={() => setFocusedField(null)}
                  className="w-full pt-7 pb-3 px-4 bg-white/[0.02] border border-white/5 rounded-xl text-white focus:border-[#e4ff1a]/50 focus:bg-white/[0.04] transition-all outline-none resize-none"
                />
                <motion.div
                  className="absolute bottom-0 left-0 h-0.5 bg-[#e4ff1a]"
                  initial={{ width: 0 }}
                  animate={{ width: focusedField === "message" ? "100%" : 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>

                {submitStatus === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 text-center"
                  >
                    Пораката е испратена успешно!
                  </motion.div>
                )}

                {submitStatus === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-center"
                  >
                    Грешка при испраќање. Обиди се повторно.
                  </motion.div>
                )}

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative w-full py-4 bg-[#e4ff1a] text-black font-bold rounded-xl overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {isSubmitting ? "Се испраќа..." : "Send Message"}
                    {!isSubmitting && (
                      <motion.svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </motion.svg>
                    )}
                  </span>
                  <motion.div
                    className="absolute inset-0 bg-white"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
