"use client";

import Link from "next/link";
import { m } from "framer-motion";
import { CSSProperties, ReactNode } from "react";
import { press, settle } from "@/lib/motion";

const MotionLink = m.create(Link);

type Variant = "primary" | "secondary";
type Size = "sm" | "md" | "lg";

interface SketchButtonProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  /** Background the button drifts to on hover. Defaults to the notebook yellow. */
  hoverColor?: string;
  /** Which way it tips on hover — alternate it between neighbours so a row of
   *  buttons doesn't look machine-stamped. */
  tilt?: number;
  /** Open in a new tab. Also the escape hatch for same-origin *files* like the
   *  resume PDF, which the router can't navigate to. */
  newTab?: boolean;
  className?: string;
  style?: CSSProperties;
  "aria-label"?: string;
}

const sizes: Record<Size, { padding: string; fontSize: string; rest: number }> =
  {
    sm: { padding: "0.625rem 1.25rem", fontSize: "1.1rem", rest: 3 },
    md: { padding: "0.875rem 1.75rem", fontSize: "1.2rem", rest: 4 },
    lg: { padding: "1rem 2rem", fontSize: "1.3rem", rest: 4 },
  };

/**
 * The press-and-release behaviour every button on the page shares.
 *
 * Three things matter here, and they are the reason this is a component rather
 * than a pile of inline handlers:
 *
 * 1. It answers on pointer-*down*. `whileTap` fires the moment the pointer
 *    lands, so the button is already pressed before a click event exists. The
 *    handlers this replaces listened for `onMouseDown`/`onMouseUp`, which meant
 *    touch and pen got no press feedback at all — and `onMouseUp` restored the
 *    *hover* state, leaving a phone showing a hovered button after every tap.
 *
 * 2. It springs rather than transitions. Moving the pointer away mid-lift
 *    retargets from wherever the button currently sits instead of restarting
 *    from the resting value, so a quick in-and-out reads as one continuous
 *    motion instead of a snap back to the start.
 *
 * 3. Hover and press travel the same path. The lift on hover is the inverse of
 *    the push on press, and the press always returns rotation to zero — the
 *    paper flattens under a finger and springs back when released.
 */
export default function SketchButton({
  href,
  children,
  variant = "secondary",
  size = "md",
  hoverColor,
  tilt = -0.5,
  newTab = false,
  className = "",
  style,
  "aria-label": ariaLabel,
}: SketchButtonProps) {
  const { padding, fontSize, rest } = sizes[size];
  const isPrimary = variant === "primary";

  const restBackground = isPrimary ? "#1a1a1a" : "#fdfcf8";
  const hoverBackground = hoverColor ?? (isPrimary ? "#2a2a2a" : "#fff9c4");

  const baseStyle: CSSProperties = {
    fontFamily: '"Patrick Hand", cursive',
    fontSize,
    padding,
    backgroundColor: restBackground,
    color: isPrimary ? "#fdfcf8" : "#1a1a1a",
    border: "2.5px solid #1a1a1a",
    borderRadius: "6px",
    WebkitTapHighlightColor: "transparent",
    touchAction: "manipulation",
    ...style,
  };

  const motionProps = {
    className: `relative inline-flex items-center gap-2 cursor-pointer select-none no-underline group ${className}`,
    style: baseStyle,
    initial: false,
    animate: {
      boxShadow: `${rest}px ${rest}px 0px #1a1a1a`,
      y: 0,
      x: 0,
      rotate: 0,
      backgroundColor: restBackground,
    },
    whileHover: {
      boxShadow: `${rest + 2}px ${rest + 2}px 0px #1a1a1a`,
      y: -3,
      rotate: tilt,
      backgroundColor: hoverBackground,
      transition: settle,
    },
    whileTap: {
      boxShadow: "1px 1px 0px #1a1a1a",
      y: 2,
      x: 2,
      rotate: 0,
      transition: press,
    },
    transition: settle,
    "aria-label": ariaLabel,
  };

  // mailto: and off-site links leave the app; everything else stays inside it
  // and gets the router's prefetching.
  const isExternal = /^(https?:|mailto:)/.test(href);
  const opensNewTab = newTab || (isExternal && !href.startsWith("mailto:"));

  if (isExternal || newTab) {
    return (
      <m.a
        {...motionProps}
        href={href}
        target={opensNewTab ? "_blank" : undefined}
        rel={opensNewTab ? "noopener noreferrer" : undefined}
      >
        {children}
      </m.a>
    );
  }

  return (
    <MotionLink {...motionProps} href={href}>
      {children}
    </MotionLink>
  );
}
