"use client";

import React from "react";
import { MotionConfig } from "motion/react";
import Header from "../sections/Header";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <body className="antialiased overflow-x-hidden">
      <MotionConfig reducedMotion="user">
        <Header />
        <main>{children}</main>
      </MotionConfig>
    </body>
  )
}
