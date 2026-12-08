import React from "react";
import { Project } from "../utils/projectData";

const ink = "rgb(255 255 255 / 0.85)";
const points: [number, number][] = [[0, 170], [100, 130], [200, 100], [300, 70], [400, 40]];

// Generated artwork for projects without screenshots: a cyanotype blueprint "figure" with a plotted trend line
const ProjectCover = ({ project }: { project: Project }) => {
  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#123a8a]"
      style={{
        backgroundImage: [
          "linear-gradient(rgb(255 255 255 / 0.14) 1px, transparent 1px)",
          "linear-gradient(90deg, rgb(255 255 255 / 0.14) 1px, transparent 1px)",
          "linear-gradient(rgb(255 255 255 / 0.06) 1px, transparent 1px)",
          "linear-gradient(90deg, rgb(255 255 255 / 0.06) 1px, transparent 1px)",
        ].join(","),
        backgroundSize: "100px 100px, 100px 100px, 20px 20px, 20px 20px",
      }}
    >
      <svg viewBox="0 0 400 225" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
        <path
          d="M0 170 C40 160 60 120 100 130 S160 90 200 100 S260 60 300 70 S360 30 400 40"
          fill="none"
          stroke={ink}
          strokeWidth="1.5"
          pathLength={1}
          className="[stroke-dasharray:1] [animation:draw-line_2s_ease-out_both]"
        />
        <path d="M300 70 S360 30 400 40" fill="none" stroke={ink} strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />
        {points.map(([x, y]) => (
          <g key={x} stroke={ink} strokeWidth="1" fill="none">
            <circle cx={x} cy={y} r="3" vectorEffect="non-scaling-stroke" />
            <line x1={x} y1={y + 6} x2={x} y2={225} strokeDasharray="2 4" opacity="0.35" />
          </g>
        ))}
      </svg>

      {/* Corner crop marks */}
      <span aria-hidden className="absolute top-3 left-3 h-3 w-3 border-t border-l border-white/60" />
      <span aria-hidden className="absolute top-3 right-3 h-3 w-3 border-t border-r border-white/60" />

      {/* Title block */}
      <div className="absolute bottom-3 left-3 border border-white/50 bg-[#123a8a] font-mono text-[10px] uppercase tracking-[0.15em] text-white/85">
        <div className="border-b border-white/30 px-2 py-1">Fig. — {project.name}</div>
        <div className="px-2 py-1 text-white/60">Not to scale</div>
      </div>
    </div>
  );
};

export default ProjectCover;
