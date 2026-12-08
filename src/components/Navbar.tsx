"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { moreLinks, navLinks } from "@/data/content";
import { useCart } from "./CartProvider";
import ThemeToggle from "./ThemeToggle";
import UserMenu from "./UserMenu";
import "./navbar.css";

const allLinks = [...navLinks, ...moreLinks];

/** The link for the page, or for the home page section currently being read. */
function currentHref() {
  const { pathname } = window.location;
  if (pathname !== "/") return allLinks.find((l) => l.href !== "/" && pathname.startsWith(l.href))?.href ?? "";
  let current = "/";
  let top = -Infinity;
  for (const { href } of allLinks) {
    const section = href.startsWith("/#") ? document.getElementById(href.slice(2)) : null;
    const y = section?.getBoundingClientRect().top;
    if (y !== undefined && y <= window.innerHeight / 3 && y > top) [current, top] = [href, y];
  }
  return current;
}

export default function Navbar() {
  const [more, setMore] = useState(false);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();
  const { count } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const progress = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      setScrolled(window.scrollY > 10);
      setActive(currentHref());
    };
    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("hashchange", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("hashchange", update);
    };
  }, []);

  return (
    <header className={`nav-drop sticky top-0 z-50 border-b border-line backdrop-blur-xl transition-shadow duration-300 ${scrolled ? "bg-base/85 shadow-card" : "bg-nav"}`}>
      <div className={`container-x flex items-center gap-4 transition-[height] duration-300 xl:gap-6 ${scrolled ? "h-14" : "h-16"}`}>
        <Link href="/" aria-label="Moonlit Wardrobe, home" className="group flex shrink-0 items-center gap-2 text-lg font-bold">
          <Image src="/ml_wardrobe_logo.svg" alt="" width={40} height={40} priority className="h-10 w-10 transition duration-700 group-hover:rotate-[360deg] group-hover:scale-110 group-hover:drop-shadow-[0_0_10px_#dce56c]" />
          <span className="nav-brand hidden min-[420px]:inline">Moonlit Wardrobe</span>
        </Link>
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            const q = query.trim();
            router.push(q ? `/explore?q=${encodeURIComponent(q)}` : "/explore");
          }}
          className="hidden h-9 w-56 min-w-0 items-center gap-2 rounded-full border border-line bg-surface px-3.5 text-xs text-subtle transition-all duration-300 hover:border-accent/60 focus-within:border-primary focus-within:bg-surface-strong focus-within:ring-4 focus-within:ring-primary-soft md:flex lg:w-48 xl:w-60 xl:focus-within:w-72"
        >
          <button type="submit" aria-label="Search" className="transition hover:scale-125 hover:text-fg">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </button>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search items"
            className="w-full min-w-0 text-ellipsis bg-transparent text-fg outline-none placeholder:text-subtle"
            placeholder="Search suits, kurtas…"
          />
        </form>
        <nav className="ml-auto hidden items-center gap-1 text-xs text-muted lg:flex">
          {navLinks.map((l, i) => (
            <Link
              key={l.label}
              href={l.href}
              aria-current={active === l.href ? "page" : undefined}
              style={{ animationDelay: `${150 + i * 80}ms` }}
              className={`nav-item group relative whitespace-nowrap rounded-full px-3 py-1.5 transition-colors duration-300 hover:bg-primary-soft hover:text-fg ${active === l.href ? "bg-primary-soft text-fg" : ""}`}
            >
              {l.label}
              <span aria-hidden className={`absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-primary to-accent transition-transform duration-300 group-hover:scale-x-100 ${active === l.href ? "scale-x-100" : "scale-x-0"}`} />
            </Link>
          ))}
          <div
            className="nav-item relative"
            style={{ animationDelay: `${150 + navLinks.length * 80}ms` }}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setMore(false); }}
            onKeyDown={(e) => { if (e.key === "Escape") setMore(false); }}
          >
            <button onClick={() => setMore(!more)} aria-expanded={more} className="flex items-center gap-1 rounded-full px-3 py-1.5 transition-colors duration-300 hover:bg-primary-soft hover:text-fg">
              More <span aria-hidden className={`inline-block transition-transform duration-300 ${more ? "rotate-180" : ""}`}>▾</span>
            </button>
            <ul className={`absolute right-0 top-10 w-40 origin-top-right rounded-xl border border-line bg-base p-1.5 shadow-card transition-all duration-200 ${more ? "visible scale-100 opacity-100" : "invisible -translate-y-2 scale-95 opacity-0"}`}>
              {moreLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} onClick={() => setMore(false)} className="block rounded-lg px-3 py-2 text-muted transition-all hover:bg-primary-soft hover:pl-4 hover:text-fg">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
        <div className="ml-auto flex items-center gap-3 lg:ml-0">
          <span className="flex transition-transform duration-500 hover:rotate-[20deg] hover:scale-110"><ThemeToggle /></span>
          <Link href="/bag" aria-label={`Bag, ${count} items`} className="group relative text-muted hover:text-fg">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="origin-top group-hover:[animation:nav-swing_0.6s_ease-in-out]">
              <path d="M6 7h12l1 14H5L6 7Z" />
              <path d="M9 7a3 3 0 0 1 6 0" />
            </svg>
            {count > 0 && (
              // Keyed by count so the badge pops each time it changes.
              <span key={count} className="nav-pop absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-semibold text-primary-fg">{count}</span>
            )}
          </Link>
          <UserMenu />
          <button className="relative h-5 w-5 lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            {[open ? "top-[9px] rotate-45" : "top-1", open ? "top-[9px] opacity-0" : "top-[9px]", open ? "top-[9px] -rotate-45" : "top-[14px]"].map((state, i) => (
              <span key={i} aria-hidden className={`absolute left-0 h-0.5 w-5 rounded-full bg-fg transition-all duration-300 ${state}`} />
            ))}
          </button>
        </div>
      </div>
      <div inert={!open} className={`grid transition-all duration-300 lg:hidden ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden">
          <nav className="container-x flex flex-col gap-1 pb-4 text-sm text-muted">
            {allLinks.map((l) => (
              <Link key={l.label} href={l.href} onClick={() => setOpen(false)} className={`rounded-lg px-3 py-2 transition-all hover:bg-primary-soft hover:pl-5 hover:text-fg ${active === l.href ? "bg-primary-soft text-fg" : ""}`}>{l.label}</Link>
            ))}
          </nav>
        </div>
      </div>
      <span ref={progress} aria-hidden className="absolute -bottom-px left-0 h-0.5 w-full origin-left bg-gradient-to-r from-primary via-[#f0a6ca] to-[#dce56c]" style={{ transform: "scaleX(0)" }} />
    </header>
  );
}
