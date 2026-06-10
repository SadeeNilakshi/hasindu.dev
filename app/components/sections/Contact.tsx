"use client";

import Image from "next/image";
import {
  FaWhatsapp,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaYoutube,
  FaTiktok,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { ArrowUpRight, Send } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative min-h-screen flex items-center py-20 md:py-28 justify-center text-white px-6 overflow-hidden"
    >
      {/* Ambient blobs */}
      <div className="absolute top-10 left-1/4 w-[500px] h-[500px] bg-[#D946EF]/12 blur-[140px] rounded-full -z-10" />
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-[#A855F7]/12 blur-[140px] rounded-full -z-10" />

      <div className="max-w-7xl w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-center mb-14 flex flex-col items-center gap-3"
        >
          <span className="font-mono text-xs text-[#D946EF] tracking-[0.3em] uppercase">
            // get in touch
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Let&apos;s <span className="text-shimmer">build</span> together
          </h2>
          <p className="text-white/60 max-w-xl">
            Got an idea, a role, or just want to say hi? My inbox is open.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <p className="text-white/75 leading-relaxed max-w-xl">
              I&apos;m always open to discussing fullstack projects, freelance
              gigs, or collaboration on something ambitious. Drop a message via
              any of the channels below — I reply faster than my code compiles.
            </p>

            {/* Email CTA */}
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="mailto:hasindu@example.com?subject=Portfolio%20Contact"
              className="group mt-7 flex items-center justify-between gap-4
                         p-5 rounded-2xl
                         bg-gradient-to-r from-[#D946EF]/15 to-[#A855F7]/10
                         border border-[#D946EF]/40
                         hover:border-[#D946EF]
                         hover:shadow-[0_0_35px_rgba(217,70,239,0.5)]
                         transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#D946EF] to-[#A855F7]
                                flex items-center justify-center
                                shadow-[0_0_20px_rgba(217,70,239,0.4)]">
                  <Send className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-mono text-[10px] text-[#F0ABFC] tracking-widest uppercase">
                    drop a line
                  </p>
                  <p className="text-white font-medium">
                    hasindu@example.com
                  </p>
                </div>
              </div>
              <ArrowUpRight className="text-white/60 group-hover:text-[#F0ABFC] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </motion.a>

            {/* CONTACT CARD */}
            <div
              className="mt-6 p-6 rounded-2xl
                bg-[#13101F]/70 backdrop-blur-xl
                border border-white/10
                shadow-[0_0_30px_rgba(217,70,239,0.15)]"
            >
              <p className="font-mono text-xs text-white/40 mb-4 tracking-widest uppercase">
                // socials
              </p>
              <div className="grid grid-cols-2 gap-3">
                <ContactItem
                  icon={<FaWhatsapp />}
                  label="WhatsApp"
                  link="https://wa.me/+94719052813"
                />
                <ContactItem
                  icon={<FaLinkedin />}
                  label="LinkedIn"
                  link="https://www.linkedin.com/"
                />
                <ContactItem
                  icon={<FaGithub />}
                  label="GitHub"
                  link="https://github.com/Ravana77"
                />
                <ContactItem
                  icon={<FaYoutube />}
                  label="YouTube"
                  link="https://youtube.com/"
                />
                <ContactItem
                  icon={<FaTiktok />}
                  label="TikTok"
                  link="https://www.tiktok.com/@that_backend_boy?is_from_webapp=1&sender_device=pc"
                />
                <ContactItem
                  icon={<FaEnvelope />}
                  label="Email"
                  link="mailto:hasindu@example.com"
                />
              </div>
            </div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center overflow-hidden">
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: false }}
              className="relative"
            >
              {/* Glow halo */}
              <div className="absolute inset-0 bg-[#D946EF]/30 blur-[100px] rounded-full" />
              {/* Rotating ring */}
              <div className="absolute -inset-6 rounded-full border-2 border-dashed border-[#D946EF]/30 animate-spin-slow"
                   style={{ animationDuration: "30s" }} />

              <Image
                src="/my_image.png"
                alt="Hasindu"
                width={500}
                height={550}
                className="relative object-contain z-10 drop-shadow-[0_0_30px_rgba(217,70,239,0.4)]"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= COMPONENT ================= */

function ContactItem({
  icon,
  label,
  link,
}: {
  icon: React.ReactNode;
  label: string;
  link: string;
}) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="
        group flex items-center gap-3 p-3 rounded-xl
        bg-[#0c0818]/60 border border-white/8
        hover:border-[#D946EF]/50
        hover:bg-[#D946EF]/5
        hover:shadow-[0_0_20px_rgba(217,70,239,0.3)]
        transition-all duration-300 min-w-0
      "
    >
      <div
        className="
          w-10 h-10 rounded-lg
          bg-gradient-to-br from-[#D946EF]/15 to-[#A855F7]/5
          border border-[#D946EF]/25
          flex items-center justify-center
          text-base text-[#F0ABFC]
          group-hover:bg-[#D946EF] group-hover:text-white
          group-hover:shadow-[0_0_15px_rgba(217,70,239,0.6)]
          transition-all
          shrink-0
        "
      >
        {icon}
      </div>
      <span className="text-sm font-mono text-white/80 group-hover:text-[#F0ABFC] transition truncate">
        {label}
      </span>
    </a>
  );
}
