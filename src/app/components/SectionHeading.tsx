import React from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
}

const SectionHeading = ({ eyebrow, title, description }: SectionHeadingProps) => {
  return (
    <div className="reveal mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-accent">{eyebrow}</p>
      <h2 className="font-zen-dots text-3xl md:text-5xl text-gradient pb-1">{title}</h2>
      {description && <p className="mt-4 text-muted md:text-lg">{description}</p>}
    </div>
  );
};

export default SectionHeading;
