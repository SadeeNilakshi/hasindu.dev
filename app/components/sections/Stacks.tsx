"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import SkillCircle from "./SkillCircle";
import StackIconMarquee from "../StackIconMarquee";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase";

interface StackItem {
  name: string;
  icon: string;
  percentage: number;
  order: number;
}

export default function Stacks() {
  const [stacks, setStacks] = useState<StackItem[]>([]);
  const [animate, setAnimate] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    async function fetchStacks() {
      const q = query(collection(db, "stacks"), orderBy("order"));
      const snapshot = await getDocs(q);
      setStacks(snapshot.docs.map((doc) => doc.data() as StackItem));
    }
    fetchStacks();
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setAnimate(true);
          else setAnimate(false);
        });
      },
      { threshold: 0.35 }
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="stacks"
      className="relative w-full py-20 md:py-28 flex flex-col items-center gap-16 overflow-hidden"
    >
      {/* Ambient */}
      <div className="absolute top-1/2 left-0 w-[420px] h-[420px] bg-[#D946EF]/10 blur-[140px] rounded-full -z-10" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: false, amount: 0.3 }}
        className="text-center flex flex-col items-center gap-3"
      >
        <span className="font-mono text-xs text-[#D946EF] tracking-[0.3em] uppercase">
          // tech arsenal
        </span>
        <h2 className="text-3xl md:text-5xl font-bold text-white">
          My Dev <span className="text-shimmer">Stack</span>
        </h2>
        <p className="text-white/60 max-w-xl">
          The tools and technologies I use to bring ideas to life.
        </p>
      </motion.div>

      <div
        className="
          grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5
          gap-x-12 gap-y-8
          sm:gap-x-10 sm:gap-y-10
          md:gap-x-16 md:gap-y-14
          lg:gap-x-[120px] lg:gap-y-[80px]
          max-w-[1400px] mx-auto justify-items-center
        "
      >
        {stacks.map((skill) => (
          <SkillCircle key={skill.name} skill={skill} animate={animate} />
        ))}
      </div>

      {/* Marquee block (animation untouched) */}
      <div className="w-full flex flex-col items-center gap-6 mt-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#D946EF]/60" />
          <span className="font-mono text-xs text-white/40 tracking-widest uppercase">
            tools i live in
          </span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#D946EF]/60" />
        </div>

        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#D946EF]/40 to-transparent" />

        <StackIconMarquee />

        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#D946EF]/40 to-transparent" />
      </div>
    </section>
  );
}
