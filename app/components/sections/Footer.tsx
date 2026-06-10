import { FaWhatsapp, FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { Code2, Heart } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { name: "Home", href: "#hero" },
  { name: "Services", href: "#services" },
  { name: "About", href: "#about" },
  { name: "Stacks", href: "#stacks" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative w-full border-t border-[#D946EF]/20 text-white px-4 sm:px-6 py-14 overflow-hidden"
    >
      {/* Top glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-[#D946EF] to-transparent shadow-[0_0_15px_rgba(217,70,239,0.6)]" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-[#D946EF]/8 blur-[120px] rounded-full -z-10" />

      <div className="max-w-6xl mx-auto flex flex-col gap-10">
        {/* TOP — brand + nav */}
        <div className="flex flex-col md:flex-row md:justify-between gap-8">
          {/* Brand */}
          <div className="flex flex-col gap-3 max-w-sm">
            <Link href="#hero" className="flex items-center gap-2 w-fit">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#D946EF] to-[#A855F7] flex items-center justify-center shadow-[0_0_15px_rgba(217,70,239,0.5)]">
                <Code2 className="w-5 h-5 text-white" />
              </div>
              <span className="font-mono text-base text-white tracking-wider">
                <span className="text-[#D946EF]">&lt;</span>
                Hasindu
                <span className="text-[#D946EF]">/&gt;</span>
              </span>
            </Link>
            <p className="text-white/55 text-sm leading-relaxed">
              Fullstack developer crafting performant, scalable, and delightful
              digital experiences.
            </p>

            {/* Socials */}
            <div className="flex gap-2 mt-2">
              {[
                { Icon: FaGithub, href: "https://github.com/Ravana77", label: "GitHub" },
                { Icon: FaLinkedin, href: "https://www.linkedin.com/", label: "LinkedIn" },
                { Icon: FaWhatsapp, href: "https://wa.me/+94719052813", label: "WhatsApp" },
                { Icon: FaEnvelope, href: "mailto:hasindu@example.com", label: "Email" },
              ].map(({ Icon, href, label }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center
                             bg-[#13101F]/70 border border-[#D946EF]/20
                             text-white/70 hover:text-[#F0ABFC]
                             hover:border-[#D946EF]
                             hover:shadow-[0_0_15px_rgba(217,70,239,0.5)]
                             transition-all"
                >
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick nav */}
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs text-[#D946EF] tracking-[0.25em] uppercase">
              // sitemap
            </span>
            <div className="grid grid-cols-2 gap-x-8 gap-y-1.5">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-white/65 text-sm hover:text-[#F0ABFC] transition font-mono"
                >
                  <span className="text-[#D946EF]/70 mr-1">/</span>
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact mini */}
          <div className="flex flex-col gap-3 max-w-xs">
            <span className="font-mono text-xs text-[#D946EF] tracking-[0.25em] uppercase">
              // reach me
            </span>
            <a
              href="mailto:hasindu@example.com"
              className="text-white/75 hover:text-[#F0ABFC] text-sm transition truncate"
            >
              hasindu@example.com
            </a>
            <a
              href="https://wa.me/+94719052813"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/75 hover:text-[#F0ABFC] text-sm transition"
            >
              WhatsApp →
            </a>
            <span className="inline-flex items-center gap-2 text-xs text-white/40 font-mono mt-1">
              <span className="w-2 h-2 rounded-full bg-[#D946EF] shadow-[0_0_8px_rgba(217,70,239,0.8)]" />
              Available for work
            </span>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#D946EF]/30 to-transparent" />

        {/* BOTTOM */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55 font-mono">
          <div className="flex items-center gap-1.5">
            <span>©</span>
            <span className="text-white font-semibold">Hasindu.dev</span>
            <span>— all rights reserved.</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span>built with</span>
            <Heart className="w-3.5 h-3.5 text-[#D946EF] fill-[#D946EF]" />
            <span>and a lot of</span>
            <span className="text-[#F0ABFC]">caffeine</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
