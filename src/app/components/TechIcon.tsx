"use client";

import React from "react";
import { useTheme } from "./ThemeProvider";
import { TechItem } from "../utils/projectData";
import { iconContrastClass } from "../utils/techStack";

type TechIconProps = {
  tech: TechItem;
  size?: "1x" | "2x" | "3x";
  showLabel?: boolean;
}

// Renders a coloured-icons glyph, or a text chip for tools without an icon
const TechIcon = ({ tech, size = "2x", showLabel = false }: TechIconProps) => {
  const { theme } = useTheme();

  if (!tech.name) {
    return (
      <span className="rounded-full border border-line bg-card px-2.5 py-1 font-mono text-[11px] text-muted">
        {tech.title}
      </span>
    );
  }

  const icon = <i className={`ci ci-${tech.name}${theme === 'dark' ? '-light' : ''} ci-${size} ${iconContrastClass(tech.name)}`} aria-hidden />;

  if (!showLabel) {
    return <span title={tech.title} className="inline-flex">{icon}<span className="sr-only">{tech.title}</span></span>;
  }

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card py-1 pl-1.5 pr-3 text-xs text-muted">
      {icon}
      {tech.title}
    </span>
  );
};

export default TechIcon;
