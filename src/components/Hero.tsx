"use client";

import { useEffect, useRef, useState } from "react";
import { exploreTabs } from "@/data/content";
import { useItems } from "./ItemsProvider";
import { ButtonLink } from "./ui";
import "./hero.css";

// Background clips, played one after the other.
const clips = ["/videos/video1.mp4", "/videos/video%202.mp4", "/videos/video%203.mp4"];

// Fixed positions, so the server and browser render the same sparkles.
const sparkles = [
  [5, 14], [13, 82], [22, 8], [31, 90], [42, 12], [47, 70], [52, 30], [58, 88], [71, 6], [86, 92], [94, 40],
];

const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

/** Counts up to the number: from zero at first, then from wherever it got to if the number changes. */
function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = performance.now();
    const from = shown.current;
    let frame = requestAnimationFrame(function tick(now) {
      const t = Math.min(Math.max(now - start, 0) / 1600, 1);
      shown.current = Math.round(from + (to - from) * (1 - (1 - t) ** 3));
      if (ref.current) ref.current.textContent = String(shown.current);
      if (t < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [to]);

  return <span ref={ref}>{to}</span>;
}

export default function Hero() {
  const { items } = useItems();
  const [clip, setClip] = useState(0);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const v = videos.current[clip];
    // Visitors who prefer reduced motion get a still frame.
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Browsers only autoplay muted video.
    v.muted = true;
    v.currentTime = 0;
    v.play().catch(() => {});
  }, [clip]);

  const stats = [
    { value: <><CountUp to={items.length} />+</>, label: "Designs" },
    { value: <CountUp to={exploreTabs.length} />, label: "Collections" },
    { value: "3–5 days", label: "Delivery" },
  ];
  return (
    // The colour overrides keep the text light over the video in both themes.
    <section className="relative isolate overflow-hidden text-fg [--accent:#c4b5fd] [--fg-muted:#e5e3f2] [--fg-subtle:#c9c6de] [--fg:#fff]">
      {clips.map((src, i) => (
        <video
          key={src}
          ref={(el) => { videos.current[i] = el; }}
          src={src}
          muted
          playsInline
          preload={i === clip ? "auto" : "metadata"}
          onEnded={() => setClip((i + 1) % clips.length)}
          aria-hidden
          className={`absolute inset-0 -z-20 h-full w-full object-cover object-[50%_25%] transition-opacity duration-1000 ${i === clip ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0f0c2e]/90 via-[#0f0c2e]/45 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-drift absolute -left-24 top-0 h-96 w-96 rounded-full bg-[radial-gradient(closest-side,rgb(124_58_237/0.45),transparent)]" />
        <div className="hero-drift absolute -bottom-24 right-0 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(236_72_153/0.3),transparent)]" style={delay(-7000)} />
        {sparkles.map(([left, top], i) => (
          <span key={i} className="hero-twinkle absolute h-1 w-1 rounded-full bg-white shadow-[0_0_8px_2px_rgb(196_181_253/0.8)]" style={{ left: `${left}%`, top: `${top}%`, ...delay((i % 5) * 600) }} />
        ))}
      </div>
      <div className="container-x flex items-center py-12 lg:min-h-[calc(100svh-12rem)] lg:py-16">
        <div>
          <p className="hero-rise flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.25em] text-accent">
            <span aria-hidden className="hero-line h-px w-10 bg-accent" />
            New season collection
          </p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight md:text-5xl">
            {/* Each line slides up from behind its own mask. */}
            <span className="block overflow-hidden pb-1">
              <span className="hero-reveal block" style={delay(150)}>Dress in the</span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span className="hero-reveal block" style={delay(320)}>
                <span className="hero-shimmer">Spirit of Fashion</span>
              </span>
            </span>
          </h1>
          <p className="hero-rise mt-3 max-w-sm text-xs leading-6 text-muted" style={delay(550)}>
            Unstitched suits, everyday casuals and statement formals. Find the outfit that suits your moment.
          </p>
          <div className="hero-rise mt-6 flex gap-3" style={delay(700)}>
            <ButtonLink href="/explore" className="hero-shine group gap-2 !transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/50">
              Shop Now
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </ButtonLink>
            <ButtonLink href="/#sale" variant="outline" className="!transition-all duration-300 hover:-translate-y-1 hover:!bg-primary hover:!text-white">View Sale</ButtonLink>
          </div>
          <dl className="mt-10 flex gap-8">
            {stats.map((s, i) => (
              <div key={s.label} className="hero-rise" style={delay(850 + i * 150)}>
                <div className="group transition-transform duration-300 hover:-translate-y-1">
                  <dt className="text-lg font-semibold tabular-nums">{s.value}</dt>
                  <dd className="text-[10px] text-subtle">{s.label}</dd>
                  <span aria-hidden className="mt-1 block h-0.5 origin-left scale-x-0 rounded-full bg-accent transition-transform duration-300 group-hover:scale-x-100" />
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div aria-hidden className="overflow-hidden border-y border-white/10 bg-black/25 py-3 backdrop-blur">
        <div className="hero-marquee flex w-max">
          {[0, 1].map((half) => (
            <div key={half} className="flex">
              {[...exploreTabs, ...exploreTabs].map((t, i) => (
                <span key={i} className="flex items-center gap-8 pr-8 text-[11px] uppercase tracking-[0.25em] text-muted">
                  {t}<span className="text-accent">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
