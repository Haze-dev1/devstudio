"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { m, AnimatePresence } from "framer-motion";
import { press, settle, sheet } from "@/lib/motion";
import { DoodleStar, DoodleSparkle } from "./Doodles";

const navLinks = [
  { label: "Projects", href: "#projects", doodle: "📂" },
  { label: "Journey", href: "#mainquest", doodle: "📖" },
  { label: "About", href: "#about", doodle: "📝" },
  { label: "Quests", href: "#achievements", doodle: "🏆" },
  { label: "Collab", href: "#collab", doodle: "🤝" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  /*
    One listener answers both questions the header needs to know: has the page
    moved off the top (so the material appears), and which section am I in (so
    the nav can say where you are). Reading them together in a single
    rAF-throttled pass keeps the work off the scroll thread.
  */
  useEffect(() => {
    const ids = navLinks.map((link) => link.href.slice(1));
    let frame = 0;

    const measure = () => {
      frame = 0;
      setScrolled(window.scrollY > 20);

      // The section crossing an imaginary reading line a third of the way down
      // the viewport is the one you're actually looking at. Sections mount
      // lazily, so this re-queries rather than caching nodes at startup.
      const readingLine = window.innerHeight * 0.33;
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const { top, bottom } = el.getBoundingClientRect();
        if (top <= readingLine && bottom > readingLine) {
          current = id;
          break;
        }
      }
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <m.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={sheet}
      /*
        The header is a material the page slides under, not an opaque strip that
        eats a band of layout — the ruled lines and margin keep reading through
        it. It only materialises once you've actually left the top of the page;
        at rest there's nothing to separate from.
      */
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,backdrop-filter,border-color,box-shadow] duration-300 ease-sketch-out ${
        scrolled ? "paper-chrome scroll-edge" : "bg-transparent"
      }`}
      style={{
        borderBottom: scrolled
          ? "2.5px solid #1a1a1a"
          : "2.5px solid transparent",
        boxShadow: scrolled ? "0 3px 0px #1a1a1a" : "none",
      }}
    >
      <nav className="max-w-5xl mx-auto px-6 py-3.5 flex items-center justify-between">
        {/* ─── Logo / Brand ─── */}
        <Link href="/" className="group relative">
          <m.div
            className="flex items-center gap-1.5"
            whileHover={{
              rotate: [-1, 1, -1, 0],
              transition: { duration: 0.4 },
            }}
            whileTap={{ scale: 0.95 }}
          >
            <span
              className="text-2xl md:text-[1.7rem] text-ink leading-none"
              style={{
                fontFamily: '"Caveat", cursive',
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              Devansh Palsapure
            </span>
            <m.span
              className="text-lg"
              animate={{ rotate: [0, 8, -5, 0] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                repeatDelay: 4,
                ease: "easeInOut",
              }}
            >
              ✏️
            </m.span>

            {/* Scribble underline on hover */}
            <span
              className="absolute -bottom-1 left-0 right-0 h-[6px] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 8'%3E%3Cpath d='M0 4 Q10 0 20 4 Q30 8 40 4 Q50 0 60 4 Q70 8 80 4 Q90 0 100 4 Q110 8 120 4' fill='none' stroke='%231a1a1a' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E")`,
                backgroundRepeat: "repeat-x",
                backgroundSize: "60px 6px",
              }}
            />
          </m.div>
        </Link>

        {/* ─── Desktop Nav Links ─── */}
        {/*
          The underline does double duty: it answers "where can I go?" on hover
          and "where am I?" while you read. The section you're in stays
          underlined — same mark, same place, so there's nothing new to learn.
        */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link, i) => {
            const isActive = active === link.href.slice(1);

            return (
              <li key={link.label}>
                <Link
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`group relative px-4 py-2 rounded-md transition-colors duration-200 ease-sketch-out hover:bg-sticky-yellow/60 ${
                    isActive ? "bg-sticky-yellow/40" : ""
                  }`}
                >
                  <span
                    className={`text-lg transition-colors duration-200 group-hover:text-ink ${
                      isActive ? "text-ink" : "text-ink-light"
                    }`}
                    style={{
                      fontFamily: '"Patrick Hand", cursive',
                    }}
                  >
                    {link.label}
                  </span>

                  {/* Doodle underline — drawn in while active, and on hover */}
                  <span
                    className={`absolute bottom-0.5 left-3 right-3 h-[5px] transition-opacity duration-200 ease-sketch-out group-hover:opacity-100 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 8'%3E%3Cpath d='M0 4 Q10 1 20 4 Q30 7 40 4 Q50 1 60 4 Q70 7 80 4 Q90 1 100 4 Q110 7 120 4' fill='none' stroke='%231a1a1a' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E")`,
                      backgroundRepeat: "repeat-x",
                      backgroundSize: "50px 5px",
                    }}
                  />

                  {/* Tiny decoration that appears on hover */}
                  <span className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    {i % 2 === 0 && (
                      <DoodleSparkle size={10} color="#ccc" delay={0} />
                    )}
                    {i % 2 === 1 && (
                      <DoodleStar size={10} color="#ccc" delay={0} />
                    )}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* ─── Mobile Menu Button (sketch-style hamburger) ─── */}
        {/*
          The bars spring between hamburger and cross rather than playing a fixed
          animation, so double-tapping mid-flip reverses from wherever the bars
          currently sit instead of snapping back to the start of the next one.
        */}
        <m.button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden relative w-11 h-11 flex items-center justify-center rounded-md transition-colors duration-200 hover:bg-sticky-yellow/40"
          style={{
            border: "2px solid #1a1a1a",
            borderRadius: "6px",
            WebkitTapHighlightColor: "transparent",
            touchAction: "manipulation",
          }}
          animate={{
            boxShadow: mobileOpen
              ? "1px 1px 0px #1a1a1a"
              : "2px 2px 0px #1a1a1a",
            x: mobileOpen ? 1 : 0,
            y: mobileOpen ? 1 : 0,
          }}
          whileTap={{
            boxShadow: "1px 1px 0px #1a1a1a",
            x: 1,
            y: 1,
            transition: press,
          }}
          transition={settle}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          <div className="flex flex-col gap-[5px] items-center w-5">
            <m.span
              animate={{ rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 7 : 0 }}
              transition={settle}
              className="block w-full h-[2.5px] bg-ink rounded-full origin-center"
            />
            <m.span
              animate={{
                opacity: mobileOpen ? 0 : 1,
                scaleX: mobileOpen ? 0 : 1,
              }}
              transition={settle}
              className="block w-full h-[2.5px] bg-ink rounded-full"
            />
            <m.span
              animate={{
                rotate: mobileOpen ? -45 : 0,
                y: mobileOpen ? -7 : 0,
                width: mobileOpen ? "100%" : "80%",
              }}
              transition={settle}
              className="block h-[2.5px] bg-ink rounded-full origin-center self-start"
            />
          </div>
        </m.button>
      </nav>

      {/* ─── Mobile Menu (notebook page style) ───
          The sheet unrolls from the header that opened it and rolls back up the
          same way — it leaves along the path it arrived on, anchored to its
          trigger rather than appearing from nowhere. */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={settle}
            className="md:hidden overflow-hidden paper-chrome-thick"
            style={{
              transformOrigin: "top center",
              borderBottom: "2.5px solid #1a1a1a",
              boxShadow: "0 3px 0px #1a1a1a",
            }}
          >
            {/* Faint ruled lines in mobile menu */}
            <div
              className="absolute inset-0 pointer-events-none opacity-20"
              aria-hidden="true"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(transparent, transparent 31px, #c8d8e8 31px, #c8d8e8 32px)",
                backgroundSize: "100% 32px",
              }}
            />

            <ul className="relative flex flex-col items-start gap-1 px-8 py-6">
              {navLinks.map((link, index) => (
                <m.li
                  key={link.label}
                  initial={{ opacity: 0, x: -20, rotate: -2 }}
                  animate={{ opacity: 1, x: 0, rotate: 0 }}
                  exit={{ opacity: 0, x: -20, rotate: -2 }}
                  // Each line lands just after the one above it, the way you'd
                  // write them down. Short enough that the last item isn't
                  // waiting on the first.
                  transition={{ ...settle, delay: index * 0.045 }}
                  className="w-full"
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={
                      active === link.href.slice(1) ? "true" : undefined
                    }
                    className={`group flex items-center gap-3 px-4 py-3 rounded-md transition-colors duration-200 ease-sketch-out hover:bg-sticky-yellow/50 w-full ${
                      active === link.href.slice(1) ? "bg-sticky-yellow/50" : ""
                    }`}
                  >
                    <span className="text-xl">{link.doodle}</span>
                    <span
                      className="text-xl text-ink"
                      style={{
                        fontFamily: '"Patrick Hand", cursive',
                      }}
                    >
                      {link.label}
                    </span>

                    {/* Little doodle arrow that appears on hover */}
                    <svg
                      width="20"
                      height="10"
                      viewBox="0 0 28 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="opacity-0 group-hover:opacity-60 -translate-x-1 group-hover:translate-x-0 transition-[opacity,transform] duration-200 ease-sketch-out"
                      aria-hidden="true"
                    >
                      <path
                        d="M1 6 C5 5, 10 7, 16 6 C18 5.5, 20 6, 22 6"
                        stroke="#1a1a1a"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M19 2 L23 6 L19 10"
                        stroke="#1a1a1a"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </m.li>
              ))}

              {/* Little sketched separator */}
              <m.li
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                transition={{ delay: 0.3, duration: 0.3 }}
                className="w-full my-2"
              >
                <div
                  className="h-[2px] mx-4"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 4'%3E%3Cpath d='M0 2 C20 0, 30 4, 50 2 C70 0, 80 4, 100 2 C120 0, 130 4, 150 2 C170 0, 180 4, 200 2' fill='none' stroke='%23b8b8b8' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E")`,
                    backgroundRepeat: "repeat-x",
                    backgroundSize: "100px 4px",
                  }}
                />
              </m.li>

              {/* Doodled "made with ♥" note at bottom of mobile menu */}
              <m.li
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.3 }}
                className="w-full"
              >
                <p
                  className="px-4 py-2 text-sm text-ink-faded"
                  style={{ fontFamily: '"Caveat", cursive', fontSize: "1rem" }}
                >
                  ✨ a developer&apos;s sketchbook ✨
                </p>
              </m.li>
            </ul>
          </m.div>
        )}
      </AnimatePresence>
    </m.header>
  );
}
