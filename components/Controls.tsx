"use client";

import { useEffect, useState } from "react";

// Summary/Details and light/dark toggles. State lives on <html> data attributes (set before paint in layout).
export default function Controls() {
  const [depth, setDepth] = useState("skim");
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    setDepth(document.documentElement.dataset.depth || "skim");
    setTheme(document.documentElement.dataset.theme || "light");
  }, []);

  const pick = (d: string) => {
    document.documentElement.dataset.depth = d;
    localStorage.depth = d;
    setDepth(d);
  };
  const flip = () => {
    const t = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = t;
    localStorage.theme = t;
    setTheme(t);
  };

  return (
    <>
      <div className="seg-group" role="group" aria-label="Reading depth">
        <button className="seg" aria-pressed={depth !== "deep"} onClick={() => pick("skim")}>Summary</button>
        <button className="seg" aria-pressed={depth === "deep"} onClick={() => pick("deep")}>Details</button>
      </div>
      <button className="seg icon" onClick={flip} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="8" cy="8" r="6" />
          <path d="M8 2a6 6 0 0 0 0 12z" fill="currentColor" />
        </svg>
      </button>
    </>
  );
}
