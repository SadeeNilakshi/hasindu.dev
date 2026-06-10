"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const services = [
  {
    title: "Frontend Development",
    desc: "Crafting fast, responsive, accessible interfaces with React, Next.js and modern tooling.",
    icon: "/frontend.png",
    tag: "<frontend />",
  },
  {
    title: "Backend Engineering",
    desc: "Designing scalable APIs, authentication flows and clean service architectures that just work.",
    icon: "/backend.png",
    tag: "{ backend }",
  },
  {
    title: "Database Design",
    desc: "Modeling relational and NoSQL schemas — MySQL, Firebase — tuned for speed and integrity.",
    icon: "/database.png",
    tag: "SELECT *",
  },
  {
    title: "Mobile Development",
    desc: "Building cross-platform mobile experiences with native feel and smooth performance.",
    icon: "/mobile.png",
    tag: "[ mobile ]",
  },
  {
    title: "System Architecture",
    desc: "Planning end-to-end systems — from data flow to deployment — with maintainability in mind.",
    icon: "/system.png",
    tag: "// system",
  },
  {
    title: "Performance & SEO",
    desc: "Optimizing load times, Lighthouse scores and discoverability with engineering rigor.",
    icon: "/performance_seo.png",
    tag: "++ perf",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative w-full py-20 md:py-28 justify-center px-6 overflow-hidden"
    >
      {/* Section ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#D946EF]/10 blur-[120px] rounded-full -z-10" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: false, amount: 0.3 }}
        className="text-center mb-16 flex flex-col items-center gap-3"
      >
        <span className="font-mono text-xs text-[#D946EF] tracking-[0.3em] uppercase">
          // what i do
        </span>
        <h2 className="text-3xl md:text-5xl font-bold text-white">
          Services <span className="text-shimmer">I Offer</span>
        </h2>
        <p className="text-white/60 max-w-xl">
          End-to-end engineering — from the database all the way to the pixel.
        </p>
      </motion.div>

      {/* Cards */}
      <div className="services-grid">
        {services.map((service, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            viewport={{ once: false, amount: 0.3 }}
            whileHover={{ y: -10 }}
            className="group relative rounded-2xl p-8
              w-full max-w-[340px] h-full
              flex flex-col items-start text-left
              bg-[#13101F]/60 backdrop-blur-xl
              border border-white/10
              hover:border-[#D946EF]/60
              transition-all duration-300 ease-out
              overflow-hidden"
          >
            {/* Hover glow */}
            <div
              className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100
              transition-opacity duration-500 pointer-events-none
              bg-gradient-to-br from-[#D946EF]/20 via-transparent to-[#A855F7]/10
              blur-xl"
            />

            {/* Corner index */}
            <span className="absolute top-4 right-5 font-mono text-xs text-white/30 group-hover:text-[#D946EF] transition">
              {String(i + 1).padStart(2, "0")}
            </span>

            {/* Tag pill */}
            <span className="relative font-mono text-[10px] tracking-wider text-[#F0ABFC]
                             px-2.5 py-1 rounded-md bg-[#D946EF]/10 border border-[#D946EF]/30 mb-6">
              {service.tag}
            </span>

            {/* Icon */}
            <div className="relative w-16 h-16 mb-5 rounded-xl
                            bg-gradient-to-br from-[#D946EF]/15 to-[#A855F7]/5
                            border border-[#D946EF]/25
                            flex items-center justify-center
                            shadow-[inset_0_0_15px_rgba(217,70,239,0.15)]
                            group-hover:shadow-[0_0_25px_rgba(217,70,239,0.4)]
                            transition-shadow duration-300">
              <Image
                src={service.icon}
                alt={service.title}
                width={42}
                height={42}
              />
            </div>

            {/* Title */}
            <h3 className="relative text-xl font-semibold text-white mb-2 group-hover:text-[#F0ABFC] transition">
              {service.title}
            </h3>

            {/* Description */}
            <p className="relative text-white/65 text-sm leading-relaxed">
              {service.desc}
            </p>

            {/* Bottom accent line */}
            <div className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full
                            bg-gradient-to-r from-[#D946EF] to-[#A855F7]
                            transition-all duration-500
                            shadow-[0_0_10px_rgba(217,70,239,0.6)]" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
