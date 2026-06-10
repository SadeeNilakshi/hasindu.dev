"use client";

import { useState } from "react";
import { Project } from "@/lib/getProjects";
import ProjectCard from "./ProjectCard";
import { motion, AnimatePresence, Variants } from "framer-motion";

const categories = [
  { label: "Fullstack", key: "fullstack" },
  { label: "Frontend", key: "frontend" },
  { label: "UI / UX", key: "uiux" },
];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function ProjectsClient({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState("fullstack");

  const filtered = projects.filter(
    (p) => p.category_id?.trim().toLowerCase() === active
  );

  return (
    <div className="relative text-center px-4">
      {/* Ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#A855F7]/10 blur-[120px] rounded-full -z-10" />

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: false, amount: 0.3 }}
        className="flex flex-col items-center gap-3"
      >
        <span className="font-mono text-xs text-[#D946EF] tracking-[0.3em] uppercase">
          // recent work
        </span>
        <h2 className="text-3xl md:text-5xl font-bold text-white">
          Featured <span className="text-shimmer">Projects</span>
        </h2>
        <p className="text-white/60 max-w-xl mt-1">
          Real builds, real problems solved — from idea to deployment.
        </p>
      </motion.div>

      {/* TABS */}
      <div className="flex justify-center gap-2 mt-10 flex-wrap">
        {categories.map((cat) => {
          const isActive = active === cat.key;
          return (
            <button
              key={cat.key}
              onClick={() => setActive(cat.key)}
              className={`relative px-5 py-2.5 rounded-xl font-mono text-sm transition-all duration-300
                ${
                  isActive
                    ? "text-white bg-gradient-to-r from-[#D946EF]/20 to-[#A855F7]/10 border border-[#D946EF]/50 shadow-[0_0_20px_rgba(217,70,239,0.4)]"
                    : "text-white/55 border border-white/10 hover:border-[#D946EF]/30 hover:text-white"
                }`}
            >
              <span className={isActive ? "text-[#D946EF]" : "text-white/30"}>
                #
              </span>{" "}
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* GRID */}
      <motion.div
        className="mt-14 flex flex-wrap justify-center gap-10"
        initial="hidden"
        whileInView="show"
        viewport={{ once: false }}
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              layout
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>

        {filtered.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-white/40 font-mono text-sm py-12"
          >
            // no projects in this category yet
          </motion.p>
        )}
      </motion.div>
    </div>
  );
}
