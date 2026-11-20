"use client";

import { useEffect, useState } from "react";

const CHAPTERS = [
  { id: "01", name: "Sacred Horizons", tech: "Himalayan Aviation", href: "#seam-hero" },
  { id: "02", name: "The Path of Devotion", tech: "Atmospheric Depth", href: "#depth-gallery" },
  { id: "03", name: "Every Step, Considered", tech: "Focus Pull & Rituals", href: "#philosophy" },
  { id: "04", name: "Care, In Every Detail", tech: "Assisted Pilgrimage", href: "#journey" },
  { id: "05", name: "Seven in the Evening", tech: "Aarti Cylinder", href: "#journey" },
];

const PROMISES = [
  { label: "Curation", value: "Bespoke Pilgrimage Design" },
  { label: "Comfort", value: "Privileged Travel & Luxury Stays" },
  { label: "Sacred", value: "VIP Temple & Ritual Coordination" },
  { label: "Concierge", value: "Dedicated On-Ground Assistance" },
  { label: "Family", value: "Complete Peace of Mind" },
];

const CONCIERGE_DETAILS = [
  { label: "Call Us", value: "+91 00000 00000", href: "tel:+910000000000" },
  { label: "Email", value: "concierge@namah.travel", href: "mailto:concierge@namah.travel" },
  { label: "Assistance", value: "WhatsApp a Concierge", href: "#" },
  { label: "Commitment", value: "24/7 Dedicated Care", href: "#" },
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
    <footer className="relative w-full z-40 bg-[#F8F3E6] text-[#191626] border-t border-[#E7DBC0] select-none">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 pt-20 pb-12">
        {/* Top Header Tag & Statement */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-14 border-b border-[#E7DBC0]">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#C5A059] block mb-3 font-medium">
              [ 06 // EPILOGUE ]
            </span>
            <h2 className="text-xl sm:text-2xl font-light tracking-tight text-zinc-800 max-w-xl leading-snug">
              Some journeys begin with a destination. Others begin with a realisation.
            </h2>
            <p className="font-mono text-xs text-[#E85D26] uppercase tracking-widest mt-2 font-medium">
              Your yatra. Our care.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E85D26] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E85D26]" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-600 font-medium">
              Concierge Desk Open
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
          {/* Column 1: Sacred Circuits */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C5A059] mb-6 font-medium">
              01 // SACRED CIRCUITS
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
                      <span className="font-mono text-[10px] text-[#C5A059] group-hover:text-[#E85D26] transition-colors">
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

          {/* Column 2: The Namah Promise */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C5A059] mb-6 font-medium">
              02 // THE NAMAH CARE
            </h3>
            <ul className="space-y-3.5">
              {PROMISES.map((item, idx) => (
                <li key={idx} className="flex flex-col text-sm">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    {item.label}
                  </span>
                  <span className="text-zinc-800 font-normal">{item.value}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Speak to a Concierge */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C5A059] mb-6 font-medium">
              03 // CONCIERGE & BOOKING
            </h3>
            <ul className="space-y-3.5">
              {CONCIERGE_DETAILS.map((item, idx) => (
                <li key={idx}>
                  <a
                    href={item.href}
                    className="group block text-sm text-zinc-700 hover:text-zinc-950 transition-colors"
                  >
                    <span className="block font-mono text-[10px] text-zinc-400 uppercase tracking-wider">
                      {item.label}
                    </span>
                    <div className="flex items-center justify-between">
                      <span className="font-normal text-zinc-900 group-hover:text-[#E85D26] transition-colors">
                        {item.value}
                      </span>
                      <span className="font-mono text-[10px] text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity">
                        ↗
                      </span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Philosophy Statement */}
          <div className="flex flex-col justify-between">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C5A059] mb-6 font-medium">
                04 // PHILOSOPHY
              </h3>
              <p className="text-xs font-light text-zinc-600 leading-relaxed uppercase tracking-wider font-mono">
                Namah: A gesture of respect, humility and acknowledgement of something greater than oneself. Because the path to the divine should be filled with devotion, not logistics.
              </p>
            </div>

            <div className="pt-8">
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#C5A059] block mb-1">
                Bespoke Pilgrimage
              </span>
              <span className="font-mono text-xs font-semibold text-zinc-800">
                NAMAH · BESPOKE DIVINE EXPERIENCE
              </span>
            </div>
          </div>
        </div>

        {/* Large Aesthetic Brand Display */}
        <div className="pt-8 sm:pt-10 pb-10 sm:pb-14 border-t border-[#E7DBC0] flex items-center justify-between overflow-hidden">
          <div className="flex items-center gap-3">
            <img
              src="/img/logo/namah-dark.png"
              alt="Namah · Bespoke Divine Experience"
              className="h-12 sm:h-20 md:h-28 w-auto object-contain select-none"
            />
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group flex flex-col items-center justify-center w-16 h-16 sm:w-24 sm:h-24 rounded-full border border-[#E7DBC0] hover:border-zinc-900 bg-white hover:bg-zinc-900 text-zinc-600 hover:text-white transition-all duration-300 shadow-sm cursor-pointer shrink-0 ml-3"
            title="Scroll to top of page"
          >
            <span className="text-lg sm:text-xl transform group-hover:-translate-y-1 transition-transform duration-300">
              ↑
            </span>
            <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-widest mt-0.5 sm:mt-1">
              Top
            </span>
          </button>
        </div>

        {/* Bottom Bar: Copyright & Meta */}
        <div className="pt-8 border-t border-[#E7DBC0] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <p>© 2026 NAMAH · BESPOKE PILGRIMAGE EXPERIENCES. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-6">
            <span>YOUR YATRA. OUR CARE.</span>
            <span className="hidden sm:inline">·</span>
            <span className="text-[#C5A059]">DEVOTION OVER LOGISTICS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
