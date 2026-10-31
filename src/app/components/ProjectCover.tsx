import React from "react";
import { Project } from "../utils/projectData";

// Generated artwork for projects without screenshots: an animated trend line over a grid
const ProjectCover = ({ project }: { project: Project }) => {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[radial-gradient(120%_120%_at_0%_0%,var(--accent)_0%,var(--accent-3)_45%,#05060b_100%)]">
      <div className="bg-grid absolute inset-0 opacity-60 [mask-image:none]" />
      <svg viewBox="0 0 400 225" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id={`fill-${project.slug}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#fde047" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 170 C40 160 60 120 100 130 S160 90 200 100 S260 60 300 70 S360 30 400 40 L400 225 L0 225 Z"
          fill={`url(#fill-${project.slug})`}
        />
        <path
          d="M0 170 C40 160 60 120 100 130 S160 90 200 100 S260 60 300 70 S360 30 400 40"
          fill="none"
          stroke="#fde047"
          strokeWidth="2.5"
          pathLength={1}
          className="[stroke-dasharray:1] [animation:draw-line_3s_ease-out_infinite_alternate]"
        />
        <path
          d="M300 70 S360 30 400 40"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeDasharray="6 6"
          opacity="0.7"
        />
      </svg>
      <div className="absolute bottom-4 left-5 font-mono text-[11px] uppercase tracking-[0.2em] text-white/80">
        {project.name}
      </div>
    </div>
  );
};

export default ProjectCover;
