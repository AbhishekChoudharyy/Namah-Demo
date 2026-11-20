"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "01", name: "Canopy Rewilding", desc: "WebGL 2 Ink Bleed", href: "#seam-hero" },
  { id: "02", name: "Atmospheric Depth", desc: "3D Spatial Camera", href: "#depth-gallery" },
  { id: "03", name: "Philosophy", desc: "Focus Pull & Shader Vignette", href: "#destinations" },
  { id: "04", name: "Destinations Gallery", desc: "CatmullRom 3D Curve", href: "#destinations" },
  { id: "05", name: "Sticky Grid", desc: "Progressive Scroll Layout", href: "#journey" },
  { id: "06", name: "3D Curved Carousel", desc: "Interactive Stereo Cylinder", href: "#journey" },
  { id: "07", name: "Epilogue", desc: "Attributions & System Specs", href: "footer" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);

    if (href === "footer") {
      const footer = document.querySelector("footer");
      if (footer) {
        footer.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Global Fixed Floating Bar */}
      <nav className="fixed top-0 left-0 w-full z-50 pointer-events-none p-5 sm:p-7 flex items-center justify-between select-none">
        {/* Top-Left: Brand Logo */}
        <a
          href="#seam-hero"
          onClick={handleLogoClick}
          className="pointer-events-auto group flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/85 hover:bg-white backdrop-blur-md border border-zinc-200/90 shadow-sm transition-all text-zinc-900 cursor-pointer"
          title="Namah Demo - Return to top"
        >
          <span className="font-sans font-bold tracking-tight text-sm text-zinc-900">
            NAMAH
          </span>
          <span className="w-1 h-1 rounded-full bg-zinc-300 group-hover:bg-zinc-900 transition-colors" />
          <span className="font-mono text-[10px] text-zinc-400 tracking-wider uppercase font-medium">
            STUDIO
          </span>
        </a>

        {/* Top-Right: Minimal Tactile Hamburger Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          className="pointer-events-auto flex items-center gap-3 px-4 sm:px-5 py-2 rounded-full bg-white/85 hover:bg-white backdrop-blur-md border border-zinc-200/90 shadow-sm transition-all text-zinc-900 cursor-pointer group"
        >
          <span className="font-mono text-[11px] uppercase tracking-wider font-medium text-zinc-700">
            {isOpen ? "Close" : "Menu"}
          </span>
          <div className="w-4 h-3 flex flex-col justify-between items-end">
            <span
              className={`h-[1.5px] bg-zinc-900 transition-all duration-300 ${
                isOpen ? "w-4 rotate-45 translate-y-[5px]" : "w-4"
              }`}
            />
            <span
              className={`h-[1.5px] bg-zinc-900 transition-all duration-300 ${
                isOpen ? "opacity-0" : "w-2.5 group-hover:w-4"
              }`}
            />
            <span
              className={`h-[1.5px] bg-zinc-900 transition-all duration-300 ${
                isOpen ? "w-4 -rotate-45 -translate-y-[5.5px]" : "w-4"
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Side Menu Drawer & Overlay */}
      {/* 1. Backdrop */}
      <div
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 bg-black/25 backdrop-blur-sm z-50 transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* 2. Slide-Over Panel */}
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white/95 backdrop-blur-2xl border-l border-zinc-200 shadow-2xl z-50 flex flex-col justify-between p-8 sm:p-12 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between pb-8 border-b border-zinc-100">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400 block">
              [ NAVIGATION INDEX ]
            </span>
            <span className="font-sans text-xs text-zinc-600 mt-0.5 block">
              7 Curated Experiences
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="w-9 h-9 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-500 hover:text-zinc-950 hover:border-zinc-400 transition-colors cursor-pointer text-sm font-mono"
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        {/* Section Links */}
        <div className="py-8 overflow-y-auto">
          <ul className="space-y-4">
            {SECTIONS.map((sec) => (
              <li key={sec.id}>
                <a
                  href={sec.href}
                  onClick={(e) => handleNavClick(e, sec.href)}
                  className="group flex items-baseline justify-between py-2 text-zinc-800 hover:text-zinc-950 transition-colors"
                >
                  <div className="flex items-baseline gap-3.5">
                    <span className="font-mono text-xs text-zinc-400 group-hover:text-zinc-900 font-medium transition-colors">
                      {sec.id}
                    </span>
                    <div>
                      <span className="text-base sm:text-lg font-medium tracking-tight block">
                        {sec.name}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 block">
                        {sec.desc}
                      </span>
                    </div>
                  </div>

                  <span className="font-mono text-xs text-zinc-400 opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Drawer Footer */}
        <div className="pt-6 border-t border-zinc-100 flex items-center justify-between text-xs font-mono text-zinc-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="uppercase text-[11px]">System Active</span>
          </div>
          <span>NAMAH · 2026</span>
        </div>
      </aside>
    </>
  );
}
