"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

import HeroClient from "../hero/HeroClient";
import Services from "../sections/Services";
import About from "../sections/AboutClient";
import Stacks from "../sections/Stacks";
import ProjectsClient from "../projects/ProjectsClient";
import Contact from "../sections/Contact";
import Footer from "../sections/Footer";
import { Project } from "@/lib/getProjects";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  heroData: {
    projects: number;
    experience: number;
    cv: string | null;
  };
  projects: Project[];
};

export default function ScrollLayout({ heroData, projects }: Props) {
  const heroRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current || !sheetRef.current) return;

    gsap.to(heroRef.current, {
      scale: 0.92,
      y: -80,
      opacity: 0.4,
      scrollTrigger: {
        trigger: sheetRef.current,
        start: "top bottom",
        end: "top top",
        scrub: true,
      },
    });
  }, []);

  return (
    <>
      {/* HERO — sticky background */}
      <section
        ref={heroRef}
        className="sticky top-0 h-screen w-screen z-10"
        id="hero"
      >
        <HeroClient
          projects={heroData.projects}
          experience={heroData.experience}
          cv={heroData.cv}
        />
      </section>

      {/* CONTENT SHEET — floats over hero */}
      <section
        ref={sheetRef}
        className="
          relative z-20
          bg-[#08060F]
          rounded-t-[48px]
          -mt-16 pt-10
          shadow-[0_-12px_40px_rgba(217,70,239,0.25),0_-1px_0_rgba(217,70,239,0.4)]
          border-t border-[#D946EF]/20
        "
      >
        {/* subtle inner ambient */}
        <div className="pointer-events-none absolute inset-0 bg-noise opacity-30 -z-10" />

        <section id="services">
          <Services />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="stacks">
          <Stacks />
        </section>

        <section id="projects" className="py-20 md:py-28 text-white">
          <ProjectsClient projects={projects} />
        </section>

        <section id="contact">
          <Contact />
        </section>

        <section id="footer">
          <Footer />
        </section>
      </section>
    </>
  );
}
