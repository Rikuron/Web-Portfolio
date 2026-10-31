"use client";

import React from "react";
import { MotionConfig } from "motion/react";
import Header from "../sections/Header";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <body className="antialiased overflow-x-hidden">
      <MotionConfig reducedMotion="user">
        {/* Ambient background: static gradients only, so scrolling never repaints it */}
        <div aria-hidden className="ambient pointer-events-none fixed inset-0 -z-10">
          <div className="bg-grid absolute inset-0" />
        </div>

        <Header />
        <main>{children}</main>
      </MotionConfig>
    </body>
  )
}
