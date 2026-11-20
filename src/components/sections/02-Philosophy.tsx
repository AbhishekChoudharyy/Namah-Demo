"use client";

import { useEffect, useRef } from "react";
import { setUpHoverCards } from "@/components/focus-pull/hoverCards";
import { focusPull } from "@/components/focus-pull/focusPull";
import "@/components/focus-pull/focus-pull.css";

export default function Philosophy() {
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const cleanup = setUpHoverCards({
      looks: {
        "focus-pull": focusPull,
      },
    });

    return () => {
      cleanup?.();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="focus-pull-section w-full h-full min-h-screen flex flex-col justify-center"
      id="philosophy"
    >
      <div
        className="variation"
        id="v16"
        data-variation="focus-pull"
        data-trigger="amber"
        aria-labelledby="v16-title"
      >
        <header className="variation__head">
          <span className="variation__num">03</span>
          <h2 className="variation__title" id="v16-title">
            Every step, considered.
          </h2>
        </header>

        <div className="block">
          <p className="label">Bespoke Pilgrimage · The Namah Promise</p>
          <p className="statement">
            You bring the devotion. We take care of everything around it. From{" "}
            <a className="term" href="#v16-lamps" aria-describedby="v16-lamps">
              bespoke darshan arrangements
            </a>{" "}
            and seamless transfers to{" "}
            <a
              className="term"
              href="#v16-cranes"
              aria-describedby="v16-cranes"
            >
              handpicked luxury stays
            </a>{" "}
            and dedicated on-ground assistance, we ensure every sacred step is held with{" "}
            <a className="term" href="#v16-tram" aria-describedby="v16-tram">
              reverence, comfort and peace
            </a>.
            Because the path to the divine should be filled with devotion, not logistics.
          </p>

          <div className="cards">
            <div
              className="card"
              id="v16-lamps"
              role="tooltip"
              data-picture="/img/focus/street-lamps.webp"
            >
              <span className="card__text">
                Private darshan and ritual coordination with quiet reverence and zero rush
              </span>
            </div>
            <div
              className="card"
              id="v16-cranes"
              role="tooltip"
              data-picture="/img/focus/cranes.webp"
            >
              <span className="card__text">
                Handpicked sacred accommodation with pure vegetarian dining and refined comfort
              </span>
            </div>
            <div
              className="card"
              id="v16-tram"
              role="tooltip"
              data-picture="/img/focus/tram.webp"
            >
              <span className="card__text">
                Dedicated journey concierge and assisted travel for seniors with absolute dignity
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
