"use client";

import { useEffect, useState, useRef } from "react";

const SECTIONS = [
  { id: "01", name: "Sacred Horizons", desc: "When the divine calls", href: "#seam-hero" },
  { id: "02", name: "The Path of Devotion", desc: "Devotion, not logistics", href: "#depth-gallery" },
  { id: "03", name: "Every Step, Considered", desc: "The Namah Promise", href: "#philosophy" },
  { id: "04", name: "Care, In Every Detail", desc: "A garlanded welcome · Senior travel", href: "#journey" },
  { id: "05", name: "Seven in the Evening", desc: "Aarti, and nothing else on your mind", href: "#journey" },
  { id: "06", name: "Concierge & Epilogue", desc: "Speak to a journey concierge", href: "footer" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDarkBg, setIsDarkBg] = useState(true);
  const [isCarouselActive, setIsCarouselActive] = useState(false);
  const [isFooterActive, setIsFooterActive] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio("/valley/audio/ge-ambient.mp3");
    audio.loop = true;
    audio.volume = 0.45;
    audioRef.current = audio;

    const cleanupListeners = () => {
      window.removeEventListener("pointerdown", startAudio);
      window.removeEventListener("touchstart", startAudio);
      window.removeEventListener("click", startAudio);
      window.removeEventListener("keydown", startAudio);
      window.removeEventListener("scroll", startAudio);
    };

    const startAudio = () => {
      if (audioRef.current && audioRef.current.paused) {
        audioRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch(() => {});
      }
      cleanupListeners();
    };

    // 1. Direct autoplay attempt on start
    audio.play().then(() => {
      setIsPlaying(true);
    }).catch(() => {
      // 2. Fallback: activate instantly on first touch / click / scroll / key
      window.addEventListener("pointerdown", startAudio, { once: true });
      window.addEventListener("touchstart", startAudio, { once: true });
      window.addEventListener("click", startAudio, { once: true });
      window.addEventListener("keydown", startAudio, { once: true });
      window.addEventListener("scroll", startAudio, { once: true });
    });

    return () => {
      cleanupListeners();
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.warn("Audio play prevented:", err);
      });
    }
  };

  useEffect(() => {
    let ticking = false;
    let currentDarkBg = true;
    let currentFooterActive = false;

    const handleCarouselEvent = (e: Event) => {
      const customEvent = e as CustomEvent<{ active: boolean }>;
      const nextActive = Boolean(customEvent.detail?.active);
      setIsCarouselActive((prev) => (prev !== nextActive ? nextActive : prev));
    };

    window.addEventListener("namah-carousel-active", handleCarouselEvent);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    const updateScrollMetrics = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;

      // Check if over intro photo (/hero.jpg)
      const introBlock = document.querySelector(".block--intro");
      let isOverIntroImage = false;
      if (introBlock) {
        const r = introBlock.getBoundingClientRect();
        isOverIntroImage = r.top <= 60 && r.bottom >= 60;
      }

      // Hero & intro photo are dark background; others are warm light cream
      const isDark = scrollY <= vh * 0.85 || isOverIntroImage;
      if (isDark !== currentDarkBg) {
        currentDarkBg = isDark;
        setIsDarkBg(isDark);
      }

      // Check footer visibility (only active when scrolled deep into page)
      const footer = document.querySelector("footer") || document.getElementById("footer");
      if (footer) {
        const rect = footer.getBoundingClientRect();
        const inFooter = scrollY > 1500 && rect.top <= vh && rect.bottom >= 0;
        if (inFooter !== currentFooterActive) {
          currentFooterActive = inFooter;
          setIsFooterActive(inFooter);
        }
      } else if (currentFooterActive) {
        currentFooterActive = false;
        setIsFooterActive(false);
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateScrollMetrics);
        ticking = true;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleScroll, { passive: true });
    updateScrollMetrics();

    return () => {
      window.removeEventListener("namah-carousel-active", handleCarouselEvent);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const hideLogo = isCarouselActive || isFooterActive;

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);

    if (href === "footer" || href === "#footer") {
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

  const handlePlanClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsOpen(false);
    const footer = document.querySelector("footer");
    if (footer) {
      footer.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Main Sticky Fixed Bar (NO backdrop filter, tactile floating capsules) */}
      <nav className="fixed top-0 left-0 right-0 z-50 pointer-events-none p-4 sm:p-7 flex items-center justify-between select-none">
        {/* Left: Official Namah Logo (Pure transparent, hides smoothly in Section 6 & Footer) */}
        <a
          href="#"
          onClick={handleLogoClick}
          className={`pointer-events-auto flex items-center p-0 bg-transparent border-0 shadow-none cursor-pointer transition-all duration-500 ease-in-out hover:scale-105 ${
            hideLogo
              ? "opacity-0 pointer-events-none -translate-y-2"
              : "opacity-100 pointer-events-auto translate-y-0"
          }`}
          title="Namah · Bespoke Divine Experience"
        >
          <img
            src={isDarkBg ? "/img/logo/namah-light.png" : "/img/logo/namah-dark.png"}
            alt="Namah · Bespoke Divine Experience"
            className="h-6 sm:h-8 w-auto object-contain transition-all duration-300 drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]"
          />
        </a>

        {/* Right: Sound Toggle + Plan My Journey CTA + Hamburger Button */}
        <div className="pointer-events-auto flex items-center gap-2 sm:gap-3">
          {/* Ambient Sound Toggle Button */}
          <button
            type="button"
            onClick={toggleSound}
            aria-label={isPlaying ? "Mute Ambient Sound" : "Play Ambient Sound"}
            title={isPlaying ? "Mute Ambient Sound" : "Play Ambient Sound"}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#151510] text-[#f5efe2] hover:bg-black border border-white/10 flex items-center justify-center shadow-lg transition-all duration-200 cursor-pointer group hover:scale-105"
          >
            {isPlaying ? (
              <div className="flex items-center gap-[2.5px] h-3.5">
                <span className="w-[2px] bg-[#f5efe2] rounded-full animate-pulse h-2.5" />
                <span className="w-[2px] bg-[#C5A059] rounded-full animate-pulse h-3.5" />
                <span className="w-[2px] bg-[#f5efe2] rounded-full animate-pulse h-2" />
              </div>
            ) : (
              <svg className="w-4 h-4 text-[#f5efe2]/70 group-hover:text-[#f5efe2] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
            )}
          </button>

          {/* Plan My Journey Button */}
          <button
            type="button"
            onClick={handlePlanClick}
            className="inline-flex items-center justify-center h-9 sm:h-10 px-4 sm:px-6 rounded-full bg-[#f5efe2] text-[#151510] hover:bg-white text-[11px] sm:text-xs font-semibold tracking-[0.05em] uppercase transition-all duration-200 shadow-lg hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            Plan My Journey
          </button>

          {/* Minimal Tactile Hamburger Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#151510] text-[#f5efe2] hover:bg-black border border-white/10 flex flex-col items-center justify-center gap-1.5 shadow-lg transition-all duration-200 cursor-pointer group hover:scale-105"
          >
            <span
              className={`w-4 h-[1.5px] bg-[#f5efe2] transition-transform duration-300 ${
                isOpen ? "rotate-45 translate-y-[4.5px]" : ""
              }`}
            />
            <span
              className={`w-4 h-[1.5px] bg-[#f5efe2] transition-transform duration-300 ${
                isOpen ? "-rotate-45 -translate-y-[3px]" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Side Menu Drawer & Overlay (NO backdrop-blur, clean solid layout) */}
      {/* 1. Backdrop */}
      <div
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 bg-black/60 z-50 transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* 2. Slide-Over Panel */}
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-[#F8F3E6] border-l border-[#E7DBC0] shadow-2xl z-50 flex flex-col justify-between p-8 sm:p-12 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between pb-8 border-b border-[#E7DBC0]">
          <div>
            <div className="mb-1">
              <img
                src="/img/logo/namah-dark.png"
                alt="Namah · Bespoke Divine Experience"
                className="h-8 w-auto object-contain"
              />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C5A059] block mt-1.5">
              Bespoke Divine Experience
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
        <div className="py-6 flex-1 flex flex-col justify-center">
          <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-zinc-400 mb-6 block font-medium">
            INDEX // SACRED JOURNEYS
          </span>

          <nav className="flex flex-col gap-5">
            {SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={sec.href}
                onClick={(e) => handleNavClick(e, sec.href)}
                className="group flex items-baseline justify-between py-2 border-b border-zinc-100 hover:border-zinc-300 transition-colors"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-[#C5A059] group-hover:text-zinc-900 transition-colors">
                    {sec.id}
                  </span>
                  <div>
                    <span className="font-sans text-xl font-medium text-zinc-800 group-hover:text-zinc-950 transition-colors block leading-snug">
                      {sec.name}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-600 block mt-0.5">
                      {sec.desc}
                    </span>
                  </div>
                </div>
                <span className="text-zinc-300 group-hover:text-zinc-900 group-hover:translate-x-1 transition-all text-sm">
                  →
                </span>
              </a>
            ))}
          </nav>
        </div>

        {/* Drawer Footer */}
        <div className="pt-6 border-t border-[#E7DBC0] flex items-center justify-between text-xs text-zinc-500 font-mono">
          <span>PILGRIMAGE DESIGN</span>
          <span className="text-[#C5A059]">NAMAH · 2026</span>
        </div>
      </aside>
    </>
  );
}
