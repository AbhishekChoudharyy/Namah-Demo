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
          <span className="variation__num">16</span>
          <h2 className="variation__title" id="v16-title">
            Focus Pull
          </h2>
        </header>

        <div className="block">
          <p className="label">06:30, signing off</p>
          <p className="statement">
            That was the last call. From the studio window the host can see{" "}
            <a className="term" href="#v16-lamps" aria-describedby="v16-lamps">
              the street lamps
            </a>{" "}
            still burning along the avenue, though the sky no longer needs them.
            Down at the harbour,{" "}
            <a
              className="term"
              href="#v16-cranes"
              aria-describedby="v16-cranes"
            >
              the cranes
            </a>{" "}
            have kept their lights on all night, and{" "}
            <a className="term" href="#v16-tram" aria-describedby="v16-tram">
              the first tram
            </a>{" "}
            is crossing the bridge with every window lit and nobody aboard yet.
            To everyone who called, and everyone who only listened: thank you for
            staying up. Small Hours is back at midnight.
          </p>

          <div className="cards">
            <div
              className="card"
              id="v16-lamps"
              role="tooltip"
              data-picture="/img/focus/street-lamps.webp"
            >
              <span className="card__text">
                An empty avenue before dawn, two rows of orange street lamps
                running to a pale sky
              </span>
            </div>
            <div
              className="card"
              id="v16-cranes"
              role="tooltip"
              data-picture="/img/focus/cranes.webp"
            >
              <span className="card__text">
                Harbour cranes at first light, their lamps mirrored in still
                water
              </span>
            </div>
            <div
              className="card"
              id="v16-tram"
              role="tooltip"
              data-picture="/img/focus/tram.webp"
            >
              <span className="card__text">
                A lit tram crossing an iron bridge over a river at dawn
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
