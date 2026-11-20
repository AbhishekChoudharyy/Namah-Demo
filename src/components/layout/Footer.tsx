"use client";

import { useEffect, useState } from "react";

const CHAPTERS = [
  { id: "01", name: "Canopy Rewilding", tech: "WebGL 2 Ink Bleed", href: "#seam-hero" },
  { id: "02", name: "Atmospheric Depth", tech: "3D Spatial Camera", href: "#depth-gallery" },
  { id: "03", name: "Philosophy", tech: "Focus Pull & Shader Vignette", href: "#destinations" },
  { id: "04", name: "Destinations Gallery", tech: "CatmullRom 3D Curve", href: "#destinations" },
  { id: "05", name: "The Journey", tech: "Sticky Grid & 3D Carousel", href: "#journey" },
];

const STACK = [
  { label: "Runtime", value: "Next.js 16 (Turbopack)" },
  { label: "View Engine", value: "React 19" },
  { label: "3D Core", value: "Three.js & Custom GLSL" },
  { label: "Choreography", value: "GSAP ScrollTrigger" },
  { label: "Styling", value: "Tailwind CSS v4" },
];

const CREDITS = [
  { name: "Codrops", role: "Creative Web Experiments", href: "https://tympanus.net/codrops/" },
  { name: "Houmahani Kane", role: "Atmospheric Depth Gallery", href: "https://houmahani.com" },
  { name: "Marnie T.", role: "3D Carousel & Textures", href: "https://tympanus.net" },
  { name: "Mosaic & Landberg", role: "Seam Transition Concept", href: "https://mosaic.flabbergast.agency/" },
];

export default function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative w-full z-40 bg-white text-zinc-900 border-t border-zinc-200 select-none">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 pt-20 pb-12">
        {/* Top Header Tag & Statement */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-14 border-b border-zinc-100">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-zinc-400 block mb-3">
              [ 06 // EPILOGUE ]
            </span>
            <h2 className="text-xl sm:text-2xl font-light tracking-tight text-zinc-800 max-w-xl leading-snug">
              A curated laboratory exploring depth, spatial motion, and procedural WebGL narratives.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 font-medium">
              System Operational
            </span>
            {time && (
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 ml-2 pl-3 border-l border-zinc-200">
                {time} Local
              </span>
            )}
          </div>
        </div>

        {/* 4-Column Minimal Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-10 py-16">
          {/* Column 1: Index / Chapters */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400 mb-6">
              01 // CHAPTERS
            </h3>
            <ul className="space-y-3.5">
              {CHAPTERS.map((ch) => (
                <li key={ch.id}>
                  <a
                    href={ch.href}
                    onClick={(e) => scrollToSection(e, ch.href)}
                    className="group flex items-baseline justify-between text-sm text-zinc-700 hover:text-zinc-950 transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <span className="font-mono text-[10px] text-zinc-400 group-hover:text-zinc-900 transition-colors">
                        {ch.id}
                      </span>
                      <span className="font-normal">{ch.name}</span>
                    </span>
                    <span className="font-mono text-[10px] text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Stack & Technology */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400 mb-6">
              02 // ARCHITECTURE
            </h3>
            <ul className="space-y-3.5">
              {STACK.map((item, idx) => (
                <li key={idx} className="flex flex-col text-sm">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    {item.label}
                  </span>
                  <span className="text-zinc-800 font-normal">{item.value}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Sources & Attributions */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400 mb-6">
              03 // ATTRIBUTIONS
            </h3>
            <ul className="space-y-3.5">
              {CREDITS.map((item, idx) => (
                <li key={idx}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group block text-sm text-zinc-700 hover:text-zinc-950 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-normal">{item.name}</span>
                      <span className="font-mono text-[10px] text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity">
                        ↗
                      </span>
                    </div>
                    <span className="block font-mono text-[10px] text-zinc-400">
                      {item.role}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Studio Note / Philosophy */}
          <div className="flex flex-col justify-between">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400 mb-6">
                04 // STATEMENT
              </h3>
              <p className="text-xs font-light text-zinc-500 leading-relaxed uppercase tracking-wider font-mono">
                Every frame rendered natively in code. No static video captures. Pure WebGL shaders, math curves, and hardware-accelerated motion choreography.
              </p>
            </div>

            <div className="pt-8">
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-400 block mb-1">
                Release Edition
              </span>
              <span className="font-mono text-xs font-semibold text-zinc-800">
                NAMAH-STUDIO / 2026.01
              </span>
            </div>
          </div>
        </div>

        {/* Large Aesthetic Brand Display */}
        <div className="pt-8 pb-14 border-t border-zinc-100 flex items-center justify-between overflow-hidden">
          <h1 className="text-[14vw] font-bold tracking-[-0.05em] leading-[0.8] text-zinc-900 select-none">
            NAMAH
          </h1>

          <button
            type="button"
            onClick={scrollToTop}
            className="group flex flex-col items-center justify-center w-24 h-24 rounded-full border border-zinc-200/90 hover:border-zinc-900 bg-white hover:bg-zinc-900 text-zinc-600 hover:text-white transition-all duration-300 shadow-sm cursor-pointer shrink-0 ml-4"
            title="Scroll to top of page"
          >
            <span className="text-xl transform group-hover:-translate-y-1 transition-transform duration-300">
              ↑
            </span>
            <span className="font-mono text-[9px] uppercase tracking-widest mt-1">
              Top
            </span>
          </button>
        </div>

        {/* Bottom Bar: Copyright & Meta */}
        <div className="pt-8 border-t border-zinc-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-400">
          <p>© 2026 NAMAH DEMO. ALL EXPERIMENTS BELONG TO THEIR RESPECTIVE AUTHORS.</p>
          <div className="flex items-center gap-6">
            <span>60 FPS HARDWARE ACCELERATED</span>
            <span className="hidden sm:inline">·</span>
            <span>PURE WHITE MINIMAL EDITION</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
