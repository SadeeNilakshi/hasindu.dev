import { useEffect, useRef } from "react";

interface Skill {
  name: string;
  icon: string;
  percentage: number;
}

export default function SkillCircle({
  skill,
  animate,
}: {
  skill: Skill;
  animate: boolean;
}) {
  const circleRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    if (!circleRef.current) return;
    if (animate) {
      circleRef.current.classList.remove("animate-ring-enter");
      circleRef.current.getBoundingClientRect();
      circleRef.current.classList.add("animate-ring-enter");
    } else {
      circleRef.current.classList.remove("animate-ring-enter");
    }
  }, [animate]);

  return (
    <div className="group flex flex-col justify-center gap-4 text-center">
      {/* ICON + ENERGY RING */}
      <div className="relative w-[95px] h-[95px] mx-auto">
        {/* Outer glow halo */}
        <div className="absolute inset-0 rounded-full bg-[#D946EF]/25 blur-2xl animate-pulseGlow" />

        {/* Inner glow halo */}
        <div className="absolute inset-2 rounded-full bg-[#A855F7]/15 blur-md" />

        {/* Ring */}
        <svg width="95" height="95" className="relative z-10">
          <defs>
            <linearGradient
              id={`grad-${skill.name}`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#D946EF" />
              <stop offset="50%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#F0ABFC" />
            </linearGradient>
            <filter id={`glow-${skill.name}`}>
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Base Ring */}
          <circle
            cx="47.5"
            cy="47.5"
            r="42"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="5"
            fill="none"
          />

          {/* Energy Ring */}
          <circle
            ref={circleRef}
            cx="47.5"
            cy="47.5"
            r="42"
            stroke={`url(#grad-${skill.name})`}
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
            filter={`url(#glow-${skill.name})`}
          />
        </svg>

        {/* Floating Icon */}
        <div
          className="
            absolute inset-4 rounded-full
            bg-gradient-to-br from-[#13101F] to-[#0c0818]
            flex items-center justify-center
            shadow-[inset_0_2px_8px_rgba(217,70,239,0.25)]
            border border-[#D946EF]/30
            animate-float
            group-hover:scale-110 transition-transform duration-300
          "
        >
          <img
            src={skill.icon}
            alt={skill.name}
            className="w-9 h-9 drop-shadow-[0_0_6px_rgba(217,70,239,0.5)]"
          />
        </div>
      </div>

      {/* Skill Name */}
      <p className="text-white/85 font-mono text-sm text-center group-hover:text-[#F0ABFC] transition">
        {skill.name}
      </p>
    </div>
  );
}
