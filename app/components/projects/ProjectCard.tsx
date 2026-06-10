"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Project } from "@/lib/getProjects";
import { Maximize2, X, ExternalLink, FileText } from "lucide-react";
import { FaGithub, FaFigma } from "react-icons/fa";

export default function ProjectCard({ project }: { project: Project }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);
  const [showModal, setShowModal] = useState(false);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const openModal = () => {
    setShowModal(true);
    setTimeout(() => modalVideoRef.current?.play().catch(() => {}), 100);
  };

  const closeModal = () => {
    modalVideoRef.current?.pause();
    setShowModal(false);
  };

  const isUIUX = !!project.video;

  return (
    <>
      {/* ================= CARD ================= */}
      <div
        className="
          group relative
          w-[330px] md:w-[360px] h-[500px]
          rounded-2xl overflow-hidden
          bg-[#13101F]/70 backdrop-blur-xl
          border border-white/10
          transition-all duration-500
          hover:border-[#D946EF]/60
          hover:shadow-[0_0_45px_rgba(217,70,239,0.4)]
          shadow-[0_0_20px_rgba(217,70,239,0.1)]
          flex flex-col
        "
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Top gradient glow strip */}
        <div className="absolute top-0 left-0 right-0 h-[2px]
                        bg-gradient-to-r from-transparent via-[#D946EF] to-transparent
                        opacity-0 group-hover:opacity-100 transition-opacity duration-500
                        shadow-[0_0_15px_rgba(217,70,239,0.8)]" />

        {/* MEDIA */}
        <div className="relative w-full h-[225px] bg-[#08060F] overflow-hidden">
          {project.video ? (
            <>
              <video
                ref={videoRef}
                muted
                loop
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
              >
                <source src={project.video} type="video/mp4" />
              </video>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  openModal();
                }}
                className="absolute top-3 right-3 z-10 bg-[#0c0818]/80 backdrop-blur-md p-2 rounded-lg
                           text-white border border-[#D946EF]/30
                           hover:bg-[#D946EF] hover:border-[#D946EF]
                           hover:shadow-[0_0_15px_rgba(217,70,239,0.6)]
                           transition-all"
                aria-label="Expand video"
              >
                <Maximize2 size={14} />
              </button>
            </>
          ) : project.img ? (
            <Image
              src={project.img}
              alt={project.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-white/40 text-sm font-mono">
              // no preview
            </div>
          )}

          {/* Bottom gradient overlay */}
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#13101F] to-transparent" />
        </div>

        {/* CONTENT */}
        <div className="p-5 flex flex-col flex-1">
          <h3 className="text-lg font-semibold text-white group-hover:text-[#F0ABFC] transition">
            {project.name}
          </h3>

          <p className="text-white/65 text-sm mt-2 leading-relaxed line-clamp-3">
            {project.description}
          </p>

          {/* ACTION BUTTONS */}
          <div className="mt-auto flex justify-center gap-3 pt-5 flex-wrap">
            {(project.git_link || project.video) && (
              <a
                href={project.git_link || project.live_link}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  group/btn flex items-center gap-2 px-4 py-2 text-xs font-mono rounded-lg
                  bg-gradient-to-r from-[#D946EF]/15 to-[#A855F7]/10
                  border border-[#D946EF]/40 text-[#F0ABFC]
                  hover:from-[#D946EF] hover:to-[#A855F7] hover:text-white
                  hover:shadow-[0_0_20px_rgba(217,70,239,0.6)]
                  transition-all duration-300
                "
              >
                {isUIUX ? (
                  <FaFigma className="transition-transform group-hover/btn:scale-110" />
                ) : (
                  <FaGithub className="transition-transform group-hover/btn:scale-110" />
                )}
                {isUIUX ? "Figma" : "GitHub"}
              </a>
            )}

            {project.live_link && (
              <a
                href={project.live_link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-mono rounded-lg
                           border border-white/15 text-white/80
                           hover:border-[#F0ABFC]/50 hover:text-[#F0ABFC]
                           hover:bg-white/5 transition-all"
              >
                <ExternalLink size={12} />
                Live
              </a>
            )}

            {project.usecase_pdf && (
              <a
                href={project.usecase_pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-mono rounded-lg
                           border border-white/15 text-white/80
                           hover:border-[#F0ABFC]/50 hover:text-[#F0ABFC]
                           hover:bg-white/5 transition-all"
              >
                <FileText size={12} />
                Case
              </a>
            )}
          </div>
        </div>
      </div>

      {/* ================= MODAL ================= */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              className="absolute -top-12 right-0 text-white/80 hover:text-[#F0ABFC] transition"
              aria-label="Close"
            >
              <X size={28} />
            </button>

            <video
              ref={modalVideoRef}
              controls
              className="w-full rounded-xl border border-[#D946EF]/30 shadow-[0_0_40px_rgba(217,70,239,0.4)]"
            >
              <source src={project.video!} type="video/mp4" />
            </video>
          </div>
        </div>
      )}
    </>
  );
}
