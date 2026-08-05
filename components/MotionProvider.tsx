"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { ReactNode } from "react";
import { settle } from "@/lib/motion";

export default function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation}>
      {/*
        `reducedMotion="user"` drops transform-based animation for anyone with the
        OS setting on, while leaving opacity intact — reduced motion means a
        gentler equivalent, not the absence of feedback. It covers every `m.*`
        element at once, including the ambient loops in the hero and navbar.

        The default transition is the critically damped spring, so a component has
        to opt *in* to bounce rather than opt out of it.
      */}
      <MotionConfig reducedMotion="user" transition={settle}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
