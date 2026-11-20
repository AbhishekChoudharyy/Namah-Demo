"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Engine } from "@/Experience/Engine";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    let engine: Engine | null = null;
    let scrollTrigger: ScrollTrigger | null = null;

    try {
      engine = new Engine(canvas);
      engine
        .init()
        .then(() => {
          // Track-based Sticky Scroll: pins 100vh viewport while scrubbing camera to last scroll
          scrollTrigger = ScrollTrigger.create({
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            onUpdate: (self) => {
              if (!engine || !engine.scroll) return;
              const maxScroll = engine.scroll.scrollFromCameraZ(
                engine.scroll.minCameraZ
              );
              engine.scroll.scrollTarget = self.progress * maxScroll;
            },
          });
        })
        .catch((error) => {
          console.warn("Engine initialization failed", error);
        });
    } catch (err) {
      console.warn("WebGL Engine initialization skipped", err);
    }

    return () => {
      scrollTrigger?.kill();
      engine?.dispose();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="depth-gallery"
      className="relative w-full h-[220vh] sm:h-[380vh] bg-[#F8F3E6] z-10"
    >
      {/* Sticky Full-Viewport Container: stays pinned while camera travels through all flowers */}
      <div className="sticky top-0 w-full h-screen overflow-hidden bg-[#F8F3E6] select-none pointer-events-none">
        <div className="content absolute inset-0 w-full h-full pointer-events-none">
          <canvas ref={canvasRef} className="webgl pointer-events-none"></canvas>
        </div>
      </div>
    </section>
  );
}
