"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import { Terminal, Coffee, Code, Sparkles, GraduationCap, Rocket } from "lucide-react";

type Token = { text: string; color?: string };

const codeLines: { tokens: Token[]; indent: number }[] = [
  {
    indent: 0,
    tokens: [
      { text: "const ", color: "#D946EF" },
      { text: "developer ", color: "#F4ECFF" },
      { text: "= ", color: "#F4ECFF" },
      { text: "{", color: "#D946EF" },
    ],
  },
  {
    indent: 1,
    tokens: [
      { text: "name", color: "#a78bfa" },
      { text: ": ", color: "#F4ECFF" },
      { text: '"Hasindu"', color: "#F0ABFC" },
      { text: ",", color: "#F4ECFF" },
    ],
  },
  {
    indent: 1,
    tokens: [
      { text: "role", color: "#a78bfa" },
      { text: ": ", color: "#F4ECFF" },
      { text: '"Fullstack Developer"', color: "#F0ABFC" },
      { text: ",", color: "#F4ECFF" },
    ],
  },
  {
    indent: 1,
    tokens: [
      { text: "stack", color: "#a78bfa" },
      { text: ": ", color: "#F4ECFF" },
      { text: "[", color: "#D946EF" },
      { text: '"React"', color: "#F0ABFC" },
      { text: ", ", color: "#F4ECFF" },
      { text: '"Next.js"', color: "#F0ABFC" },
      { text: ", ", color: "#F4ECFF" },
      { text: '"Node"', color: "#F0ABFC" },
      { text: ", ", color: "#F4ECFF" },
      { text: '"MySQL"', color: "#F0ABFC" },
      { text: ", ", color: "#F4ECFF" },
      { text: '"Firebase"', color: "#F0ABFC" },
      { text: "]", color: "#D946EF" },
      { text: ",", color: "#F4ECFF" },
    ],
  },
  {
    indent: 1,
    tokens: [
      { text: "mindset", color: "#a78bfa" },
      { text: ": ", color: "#F4ECFF" },
      { text: '"build → break → learn → ship"', color: "#F0ABFC" },
      { text: ",", color: "#F4ECFF" },
    ],
  },
  {
    indent: 1,
    tokens: [
      { text: "currentlyBuilding", color: "#a78bfa" },
      { text: ": ", color: "#F4ECFF" },
      { text: '"scalable web experiences"', color: "#F0ABFC" },
      { text: ",", color: "#F4ECFF" },
    ],
  },
  {
    indent: 1,
    tokens: [
      { text: "open_to_work", color: "#a78bfa" },
      { text: ": ", color: "#F4ECFF" },
      { text: "true", color: "#D946EF" },
      { text: ",", color: "#F4ECFF" },
    ],
  },
  {
    indent: 0,
    tokens: [
      { text: "}", color: "#D946EF" },
      { text: ";", color: "#F4ECFF" },
    ],
  },
];

const highlights = [
  { icon: Code, label: "Clean, maintainable code" },
  { icon: Rocket, label: "Ship-first, refine-later mindset" },
  { icon: Coffee, label: "Powered by curiosity & caffeine" },
  { icon: GraduationCap, label: "Always learning, always building" },
];

export default function AboutClient() {
  return (
    <section
      id="about"
      className="relative w-full py-20 md:py-28 flex flex-col items-center justify-center px-6"
    >
      {/* Section ambient glow */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-[#A855F7]/10 blur-[140px] rounded-full -z-10" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-14 flex flex-col items-center gap-3"
      >
        <span className="font-mono text-xs text-[#D946EF] tracking-[0.3em] uppercase">
          // about me
        </span>
        <h2 className="text-3xl md:text-5xl font-bold text-white">
          The dev behind the <span className="text-shimmer">screen</span>
        </h2>
        <p className="text-white/60 max-w-xl">
          A peek into who I am and how I build.
        </p>
      </motion.div>

      {/* Two-column layout */}
      <div className="grid lg:grid-cols-2 gap-8 max-w-6xl w-full items-stretch">
        {/* LEFT — CODE EDITOR CARD */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: false, amount: 0.3 }}
          className="relative rounded-2xl overflow-hidden
                     bg-[#0c0818]/90 backdrop-blur-xl
                     border border-[#D946EF]/25
                     shadow-[0_0_40px_rgba(217,70,239,0.2)]"
        >
          {/* Window chrome */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-[#13101F]">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <span className="w-3 h-3 rounded-full bg-[#28c840]" />
            </div>
            <div className="flex items-center gap-2 text-white/50 font-mono text-xs">
              <Terminal className="w-3.5 h-3.5" />
              hasindu.ts
            </div>
            <span className="font-mono text-[10px] text-white/30">ts</span>
          </div>

          {/* Code body */}
          <div className="p-6 font-mono text-sm md:text-base leading-relaxed">
            {codeLines.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                viewport={{ once: false, amount: 0.3 }}
                className="flex"
              >
                <span className="w-8 text-white/25 select-none">{i + 1}</span>
                <span style={{ paddingLeft: `${line.indent * 1.25}rem` }}>
                  {line.tokens.map((t, j) => (
                    <Fragment key={j}>
                      <span style={{ color: t.color ?? "#F4ECFF" }}>
                        {t.text}
                      </span>
                    </Fragment>
                  ))}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT — BIO + HIGHLIGHTS */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: false, amount: 0.3 }}
          className="flex flex-col gap-6"
        >
          <div className="rounded-2xl p-7 bg-[#13101F]/60 backdrop-blur-xl
                          border border-white/10
                          shadow-[0_0_30px_rgba(217,70,239,0.15)]">
            <p className="text-white/85 leading-relaxed">
              Hey, I&apos;m{" "}
              <span className="text-shimmer font-semibold">Hasindu</span> — a
              fullstack developer who lives at the intersection of design and
              engineering. From the database schema to the smallest UI
              micro-interaction, I love owning the whole stack.
            </p>
            <p className="text-white/70 leading-relaxed mt-4">
              I build with intention — favoring clean architecture, fast
              feedback loops, and code that other humans can actually read. If
              it&apos;s on a screen and it talks to a server, I probably enjoy
              building it.
            </p>
            <p className="text-white/70 leading-relaxed mt-4">
              Currently open to freelance work, collaborations, and exciting
              fulltime roles.
            </p>
          </div>

          {/* Highlight chips */}
          <div className="grid grid-cols-2 gap-3">
            {highlights.map(({ icon: Icon, label }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 * i }}
                viewport={{ once: false, amount: 0.3 }}
                whileHover={{ y: -4 }}
                className="group flex items-center gap-3 p-4 rounded-xl
                           bg-[#13101F]/60 backdrop-blur-xl
                           border border-white/10
                           hover:border-[#D946EF]/50
                           hover:shadow-[0_0_25px_rgba(217,70,239,0.3)]
                           transition-all duration-300"
              >
                <div className="w-9 h-9 flex items-center justify-center rounded-lg
                                bg-[#D946EF]/15 border border-[#D946EF]/30
                                text-[#F0ABFC] group-hover:scale-110 transition">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-white/80 text-sm">{label}</span>
              </motion.div>
            ))}
          </div>

          {/* Education badge */}
          <div className="flex items-center gap-3 p-4 rounded-xl
                          bg-gradient-to-r from-[#D946EF]/10 to-transparent
                          border-l-2 border-[#D946EF]">
            <Sparkles className="w-5 h-5 text-[#F0ABFC] shrink-0" />
            <div>
              <p className="text-white text-sm font-medium">
                BSc (Hons) in Software Engineering
              </p>
              <p className="text-white/55 text-xs mt-0.5">
                Driven by craft. Sharpened by practice.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
