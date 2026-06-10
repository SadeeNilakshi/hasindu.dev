"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Code2 } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#hero" },
  { name: "Services", href: "#services" },
  { name: "About", href: "#about" },
  { name: "Stacks", href: "#stacks" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-50% 0px -40% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`
        fixed top-4 left-1/2 -translate-x-1/2 z-50
        w-[95vw] max-w-5xl
        rounded-2xl
        transition-all duration-500 ease-out
        ${
          scrolled
            ? "bg-[#0c0818]/80 backdrop-blur-2xl border border-[#D946EF]/30 shadow-[0_0_40px_rgba(217,70,239,0.35)]"
            : "bg-[#0c0818]/40 backdrop-blur-xl border border-white/10 shadow-[0_0_20px_rgba(217,70,239,0.15)]"
        }
      `}
    >
      <div className="flex items-center justify-between px-5 py-3 md:px-7 md:py-3.5">
        {/* LOGO */}
        <Link
          href="#hero"
          className="flex items-center gap-2 group"
        >
          <div className="relative w-9 h-9 rounded-lg bg-gradient-to-br from-[#D946EF] to-[#A855F7] flex items-center justify-center shadow-[0_0_20px_rgba(217,70,239,0.5)] group-hover:shadow-[0_0_30px_rgba(217,70,239,0.8)] transition-shadow">
            <Code2 className="w-5 h-5 text-white" />
          </div>
          <span className="font-mono text-sm md:text-base text-white tracking-wider">
            <span className="text-[#D946EF]">&lt;</span>
            Hasindu
            <span className="text-[#D946EF]">/&gt;</span>
          </span>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-7">
          {navLinks.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = active === id;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative font-mono text-sm transition group ${
                  isActive ? "text-[#F0ABFC]" : "text-white/60 hover:text-white"
                }`}
              >
                <span
                  className={`mr-1 text-xs ${
                    isActive ? "text-[#D946EF]" : "text-white/30"
                  }`}
                >
                  /
                </span>
                {link.name}
                <span
                  className={`
                    absolute left-0 -bottom-1 h-[2px]
                    bg-gradient-to-r from-[#D946EF] to-[#A855F7]
                    transition-all duration-300
                    shadow-[0_0_10px_rgba(217,70,239,0.8)]
                    ${isActive ? "w-full" : "w-0 group-hover:w-full"}
                  `}
                />
              </Link>
            );
          })}
        </div>

        {/* MOBILE BUTTON */}
        <button
          className="md:hidden text-white w-9 h-9 flex items-center justify-center rounded-lg hover:bg-[#D946EF]/15 transition"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden border-t border-[#D946EF]/20"
          >
            <div className="flex flex-col px-6 py-4 gap-1">
              {navLinks.map((link) => {
                const id = link.href.replace("#", "");
                const isActive = active === id;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`font-mono text-sm py-2 transition ${
                      isActive
                        ? "text-[#F0ABFC]"
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    <span className="text-[#D946EF] mr-2">/</span>
                    {link.name}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
