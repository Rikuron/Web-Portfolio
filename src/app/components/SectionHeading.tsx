"use client";

import React from "react";
import { motion } from "motion/react";
import ScrambleText from "./ScrambleText";

export const SHEET_COUNT = 4;
export const sheetNo = (n: number) => String(n).padStart(2, "0");

type SectionHeadingProps = {
  sheet: number;
  label: string;
  title: string;
  description?: string;
}

const ease = [0.22, 1, 0.36, 1] as const;

// Numbered tag, a gradient rule that draws itself across, then a title that decodes from ASCII
const SectionHeading = ({ sheet, label, title, description }: SectionHeadingProps) => {
  return (
    <div className="reveal mb-12">
      <div className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
        <span className="text-accent">[{sheetNo(sheet)}/{sheetNo(SHEET_COUNT)}]</span>
        <motion.span
          aria-hidden
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 1 }}
          transition={{ duration: 1.1, ease }}
          className="h-px flex-1 origin-left bg-gradient-to-r from-accent via-accent-3 to-accent-2 opacity-60"
        />
        <span className="text-accent-2">{label}</span>
      </div>
      <h2 className="font-zen-dots text-3xl md:text-5xl pb-1"><ScrambleText text={title} /></h2>
      {description && <p className="mt-4 max-w-2xl text-muted md:text-lg">{description}</p>}
    </div>
  );
};

export default SectionHeading;
