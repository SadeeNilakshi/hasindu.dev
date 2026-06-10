"use client";
export const dynamic = "force-dynamic";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { motion, Variants } from "framer-motion";
import Particles from "react-tsparticles";
import { FaGithub, FaLinkedin, FaTiktok } from "react-icons/fa";
import { Download, ArrowUpRight, Sparkles } from "lucide-react";

type Props = {
  projects: number;
  experience: number;
  cv: string | null;
};

const ROLES = [
  "Fullstack Developer",
  "React & Next.js Engineer",
  "Backend Architect",
  "UI Craftsman",
];

export default function HeroClient({ projects, experience, cv }: Props) {
  const projectsRef = useRef<HTMLSpanElement>(null);
  const experienceRef = useRef<HTMLSpanElement>(null);

  /* ────── TYPEWRITER ────── */
  const [roleIdx, setRoleIdx] = useState(0);
  const [typed, setTyped] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIdx];
    const delay = deleting ? 45 : 90;

    const t = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, typed.length + 1);
        setTyped(next);
        if (next === current) setTimeout(() => setDeleting(true), 1400);
      } else {
        const next = current.slice(0, typed.length - 1);
        setTyped(next);
        if (next === "") {
          setDeleting(false);
          setRoleIdx((i) => (i + 1) % ROLES.length);
        }
      }
    }, delay);

    return () => clearTimeout(t);
  }, [typed, deleting, roleIdx]);

  /* ────── PROFILE FLOAT ────── */
  useEffect(() => {
    gsap.fromTo(
      ".hero-image",
      { y: 0 },
      { y: -15, duration: 2, repeat: -1, yoyo: true, ease: "power1.inOut" }
    );
  }, []);

  /* ────── CV ────── */
  const getDrivePreviewUrl = (url: string) => url.replace("/view", "/preview");
  const getDriveDownloadUrl = (previewUrl: string) => {
    const match = previewUrl.match(/\/d\/([^/]+)/);
    if (!match) return previewUrl;
    return `https://drive.google.com/uc?export=download&id=${match[1]}`;
  };

  /* ────── STAT COUNTERS ────── */
  useEffect(() => {
    if (!projectsRef.current || !experienceRef.current) return;
    gsap.fromTo(
      projectsRef.current,
      { innerText: 0 },
      { innerText: projects, duration: 4.5, snap: { innerText: 1 }, ease: "power1.out" }
    );
    gsap.fromTo(
      experienceRef.current,
      { innerText: 0 },
      {
        innerText: experience,
        duration: 4.5,
        snap: { innerText: 1 },
        ease: "power1.out",
        delay: 0.2,
      }
    );
  }, [projects, experience]);

  /* ────── FRAMER VARIANTS ────── */
  const textContainer: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.18, delayChildren: 0.2 } },
  };
  const textItem: Variants = {
    hidden: { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
    },
  };
  const socialContainer: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 1.6 } },
  };
  const socialItem: Variants = {
    hidden: { opacity: 0, y: 8, scale: 0.85 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45 } },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      {/* ─────────────── AMBIENT BACKGROUND ─────────────── */}
      <div className="absolute inset-0 -z-10">
        {/* Aurora Blobs */}
        <div className="absolute top-[12%] left-[6%] w-[420px] h-[420px] bg-[#D946EF]/25 rounded-full blur-[120px] aurora-1" />
        <div className="absolute bottom-[10%] right-[6%] w-[480px] h-[480px] bg-[#A855F7]/20 rounded-full blur-[140px] aurora-2" />
        <div className="absolute top-[40%] left-[40%] w-[300px] h-[300px] bg-[#F0ABFC]/10 rounded-full blur-[110px] aurora-1" />

        <Particles
          className="absolute inset-0"
          options={{
            particles: {
              number: { value: 35 },
              size: { value: { min: 1, max: 2.5 } },
              color: { value: ["#D946EF", "#A855F7", "#F0ABFC"] },
              move: { speed: 0.6, direction: "none", outModes: { default: "out" } },
              opacity: { value: 0.55 },
              links: {
                enable: true,
                color: "#D946EF",
                distance: 130,
                opacity: 0.18,
                width: 1,
              },
            },
          }}
        />
      </div>

      {/* ─────────────── CONTENT ─────────────── */}
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-4 items-center relative z-10 mt-24 md:mt-12">
        {/* ─────────── LEFT ─────────── */}
        <div className="flex flex-col text-center md:text-left items-center md:items-start gap-5">
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full
                       border border-[#D946EF]/40 bg-[#D946EF]/10
                       text-xs font-mono text-[#F0ABFC]
                       shadow-[0_0_20px_rgba(217,70,239,0.25)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#D946EF] opacity-75 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D946EF]" />
            </span>
            Available for work
          </motion.div>

          <motion.div
            variants={textContainer}
            initial="hidden"
            animate="show"
            className="flex flex-col gap-3"
          >
            <motion.p
              variants={textItem}
              className="text-base font-mono text-white/60"
            >
              <span className="text-[#D946EF]">$</span> whoami
            </motion.p>

            <motion.h1
              variants={textItem}
              className="font-inter text-5xl md:text-7xl font-extrabold leading-tight"
            >
              I&apos;m{" "}
              <span className="text-shimmer">Hasindu</span>
            </motion.h1>

            <motion.h2
              variants={textItem}
              className="font-mono text-xl md:text-2xl font-semibold text-white/90 min-h-[2.5rem]"
            >
              <span className="text-[#D946EF]">&gt; </span>
              {typed}
              <span className="cursor-blink text-[#F0ABFC]">▌</span>
            </motion.h2>

            <motion.p
              variants={textItem}
              className="text-white/65 max-w-md leading-relaxed mt-1"
            >
              I build performant fullstack experiences — from elegant frontends
              to robust APIs, databases, and everything that ties them together.
            </motion.p>
          </motion.div>

          {/* SOCIAL */}
          <motion.div
            className="flex gap-3 mt-1 justify-center md:justify-start"
            variants={socialContainer}
            initial="hidden"
            animate="show"
          >
            {[
              { href: "https://github.com/Ravana77", Icon: FaGithub, label: "GitHub" },
              { href: "https://www.linkedin.com/", Icon: FaLinkedin, label: "LinkedIn" },
              { href: "https://www.tiktok.com/@that_backend_boy?is_from_webapp=1&sender_device=pc", Icon: FaTiktok, label: "TikTok" },
            ].map(({ href, Icon, label }, i) => (
              <motion.a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                variants={socialItem}
                whileHover={{ scale: 1.12, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="w-11 h-11 rounded-xl flex items-center justify-center
                           bg-[#13101F]/80 border border-[#D946EF]/25
                           text-white/80 hover:text-[#F0ABFC]
                           hover:border-[#D946EF]
                           hover:shadow-[0_0_20px_rgba(217,70,239,0.6)]
                           transition-all duration-300"
              >
                <Icon className="w-5 h-5" />
              </motion.a>
            ))}
          </motion.div>

          {/* CTA BUTTONS */}
          <motion.div
            className="flex gap-3 mt-3 justify-center md:justify-start flex-wrap"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
          >
            <a
              href="#contact"
              className="group relative px-7 py-3 rounded-xl font-medium text-white overflow-hidden
                         bg-gradient-to-r from-[#D946EF] to-[#A855F7]
                         shadow-[0_0_25px_rgba(217,70,239,0.45)]
                         hover:shadow-[0_0_40px_rgba(217,70,239,0.75)]
                         transition-all duration-300 hover:scale-[1.03]"
            >
              <span className="relative flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Hire Me
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            </a>

            {cv && (
              <button
                onClick={() => {
                  const previewUrl = getDrivePreviewUrl(cv);
                  const downloadUrl = getDriveDownloadUrl(previewUrl);
                  const finalUrl = `${downloadUrl}&nocache=${Date.now()}`;
                  window.open(previewUrl, "_blank");
                  const a = document.createElement("a");
                  a.href = finalUrl;
                  a.download = "Hasindu_CV.pdf";
                  document.body.appendChild(a);
                  a.click();
                  document.body.removeChild(a);
                }}
                className="group flex items-center gap-2 px-7 py-3 rounded-xl font-medium
                           border border-[#D946EF]/50 text-[#F0ABFC]
                           bg-[#D946EF]/5 backdrop-blur-md
                           hover:bg-[#D946EF]/15 hover:border-[#D946EF]
                           hover:shadow-[0_0_25px_rgba(217,70,239,0.5)]
                           transition-all duration-300"
              >
                <Download className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
                Download CV
              </button>
            )}
          </motion.div>

          {/* STATS */}
          <motion.div
            className="inline-flex gap-8 mt-5
                       px-7 py-4 rounded-2xl
                       bg-[#13101F]/70 backdrop-blur-md
                       border border-[#D946EF]/20
                       shadow-[0_0_30px_rgba(217,70,239,0.15)]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.7 }}
          >
            <div className="text-center min-w-[80px]">
              <h3 className="text-3xl md:text-4xl font-bold text-shimmer">
                <span ref={projectsRef}>0</span>+
              </h3>
              <p className="text-white/60 text-xs font-mono mt-1">PROJECTS</p>
            </div>

            <div className="w-px bg-gradient-to-b from-transparent via-[#D946EF]/50 to-transparent" />

            <div className="text-center min-w-[80px]">
              <h3 className="text-3xl md:text-4xl font-bold text-shimmer">
                <span ref={experienceRef}>0</span>+
              </h3>
              <p className="text-white/60 text-xs font-mono mt-1">EXPERIENCE</p>
            </div>

            <div className="w-px bg-gradient-to-b from-transparent via-[#D946EF]/50 to-transparent" />

            <div className="text-center min-w-[80px]">
              <h3 className="text-3xl md:text-4xl font-bold text-shimmer">∞</h3>
              <p className="text-white/60 text-xs font-mono mt-1">COFFEE</p>
            </div>
          </motion.div>
        </div>

        {/* ─────────── RIGHT — PROFILE ─────────── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center"
        >
          {/* Outer glow */}
          <div className="absolute w-[460px] h-[460px] bg-[#D946EF]/35 blur-[100px] rounded-full animate-pulseGlow" />

          {/* Rotating dashed ring */}
          <div
            className="absolute w-[420px] h-[420px] rounded-full border-2 border-dashed border-[#D946EF]/40 animate-spin-slow"
            style={{ animationDuration: "30s" }}
          />
          <div
            className="absolute w-[480px] h-[480px] rounded-full border border-[#A855F7]/30 animate-spin-reverse"
            style={{ animationDuration: "40s" }}
          />

          {/* Floating tag chips */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.1 }}
            className="absolute -left-2 top-10 px-3 py-1.5 rounded-lg
                       bg-[#13101F]/90 border border-[#D946EF]/30
                       text-xs font-mono text-[#F0ABFC]
                       shadow-[0_0_15px_rgba(217,70,239,0.4)]
                       animate-float"
          >
            { } React
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.3 }}
            className="absolute -right-1 top-1/3 px-3 py-1.5 rounded-lg
                       bg-[#13101F]/90 border border-[#D946EF]/30
                       text-xs font-mono text-[#F0ABFC]
                       shadow-[0_0_15px_rgba(217,70,239,0.4)]
                       animate-float-reverse"
          >
            Node.js
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5 }}
            className="absolute left-4 bottom-10 px-3 py-1.5 rounded-lg
                       bg-[#13101F]/90 border border-[#D946EF]/30
                       text-xs font-mono text-[#F0ABFC]
                       shadow-[0_0_15px_rgba(217,70,239,0.4)]
                       animate-float"
          >
            &lt;/&gt; TS
          </motion.div>

          {/* Profile image */}
          <div className="relative z-10 rounded-full p-[3px] bg-gradient-to-br from-[#D946EF] via-[#A855F7] to-[#F0ABFC] shadow-[0_0_60px_rgba(217,70,239,0.55)]">
            <img
              src="/profile.png"
              alt="Hasindu"
              className="hero-image rounded-full bg-[#0c0818]
                         w-[260px] h-[260px]
                         md:w-[400px] md:h-[400px]
                         object-cover"
            />
          </div>
        </motion.div>
      </div>

      {/* SCROLL HINT */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 font-mono text-[10px]"
      >
        <span>scroll</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-[#D946EF] to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}
