"use client";

import type { CSSProperties, PointerEvent } from "react";
import { features } from "@/data/content";
import { useReveal } from "./useReveal";
import "./features.css";

const icons = {
  fabric: <path pathLength={1} d="M4 5c4-2 12 2 16 0v14c-4 2-12-2-16 0V5Z" />,
  truck: <path pathLength={1} d="M3 6h11v10H3V6Zm11 4h4l3 3v3h-7M7 19.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />,
  return: <path pathLength={1} d="M9 7 4 12l5 5M4 12h11a5 5 0 0 1 0 10h-3" />,
};

// One accent colour per card.
const tones = ["#8b5cf6", "#ec4899", "#f59e0b"];

function spotlight(e: PointerEvent<HTMLDivElement>) {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
}

export default function Features() {
  const grid = useReveal<HTMLDivElement>(0.25);

  return (
    <section className="container-x py-12">
      <div ref={grid} className="grid gap-5 sm:grid-cols-3">
        {features.map((f, i) => (
          <div key={f.title} className="feature-item" style={{ "--delay": `${i * 150}ms`, "--tone": tones[i % tones.length] } as CSSProperties}>
            <div onPointerMove={spotlight} className="feature-card group flex h-full flex-col items-center rounded-2xl px-6 py-9 text-center">
              <div className="feature-float relative">
                <span className="feature-badge flex h-16 w-16 items-center justify-center rounded-2xl text-white transition-transform duration-500 group-hover:rotate-[8deg] group-hover:scale-110">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden className="feature-icon">{icons[f.icon]}</svg>
                </span>
              </div>
              <h3 className="relative mt-5 text-sm font-semibold text-fg">{f.title}</h3>
              <span aria-hidden className="relative mt-2 block h-0.5 w-8 rounded-full bg-[var(--tone)] transition-all duration-500 group-hover:w-20" />
              <p className="relative mt-3 max-w-[16rem] text-xs leading-6 text-muted">{f.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
