"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CarouselSection from "@/components/sections/05-Carousel";
import "@/components/sticky-grid/sticky-grid.css";

gsap.registerPlugin(ScrollTrigger);

const GALLERY_ITEMS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

export default function Journey() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const block = section.querySelector<HTMLElement>(".block--main");
      if (!block) return;

      const wrapper = block.querySelector<HTMLElement>(".block__wrapper");
      const content = block.querySelector<HTMLElement>(".content");
      const title = block.querySelector<HTMLElement>(".content__title");
      const description = block.querySelector<HTMLElement>(".content__description");
      const button = block.querySelector<HTMLElement>(".content__button");
      const grid = block.querySelector<HTMLElement>(".gallery__grid");
      const items = block.querySelectorAll<HTMLElement>(".gallery__item");

      if (!wrapper || !content || !title || !description || !button || !grid || items.length === 0) {
        return;
      }

      // 1. Initial content positioning
      gsap.set([description, button], { opacity: 0, pointerEvents: "none" });

      const dy = (content.offsetHeight - title.offsetHeight) / 2;
      const titleOffsetY = (dy / content.offsetHeight) * 100;
      gsap.set(title, { yPercent: titleOffsetY });

      // 2. Group items into 3 columns
      const numColumns = 3;
      const columns: HTMLElement[][] = Array.from({ length: numColumns }, () => []);
      items.forEach((item, index) => {
        columns[index % numColumns].push(item);
      });

      // 3. Parallax effect on the wrapper when entering view
      gsap.from(wrapper, {
        yPercent: -100,
        ease: "none",
        scrollTrigger: {
          trigger: block,
          start: "top bottom",
          end: "top top",
          scrub: true,
        },
      });

      // 4. Animate title opacity on enter
      gsap.from(title, {
        opacity: 0,
        duration: 0.7,
        ease: "power1.out",
        scrollTrigger: {
          trigger: block,
          start: "top 57%",
          toggleActions: "play none none reset",
        },
      });

      // 5. Grid reveal timeline
      const gridRevealTimeline = gsap.timeline();
      const wh = window.innerHeight;
      const gridDy = wh - (wh - grid.offsetHeight) / 2;

      columns.forEach((column, colIndex) => {
        const fromTop = colIndex % 2 === 0;
        gridRevealTimeline.from(
          column,
          {
            y: gridDy * (fromTop ? -1 : 1),
            stagger: {
              each: 0.06,
              from: fromTop ? "end" : "start",
            },
            ease: "power1.inOut",
          },
          "grid-reveal"
        );
      });

      // 6. Grid zoom timeline
      const gridZoomTimeline = gsap.timeline({
        defaults: { duration: 1, ease: "power3.inOut" },
      });

      gridZoomTimeline.to(grid, { scale: 2.05 });
      gridZoomTimeline.to(columns[0], { xPercent: -40 }, "<");
      gridZoomTimeline.to(columns[2], { xPercent: 40 }, "<");
      gridZoomTimeline.to(
        columns[1],
        {
          yPercent: (index) =>
            (index < Math.floor(columns[1].length / 2) ? -1 : 1) * 40,
          duration: 0.5,
          ease: "power1.inOut",
        },
        "-=0.5"
      );

      // 7. Toggle content visibility (title slide + desc fade)
      const toggleContent = (isVisible: boolean) => {
        gsap
          .timeline({ defaults: { overwrite: true } })
          .to(title, {
            yPercent: isVisible ? 0 : titleOffsetY,
            duration: 0.7,
            ease: "power2.inOut",
          })
          .to(
            [description, button],
            {
              opacity: isVisible ? 1 : 0,
              duration: 0.4,
              ease: `power1.${isVisible ? "inOut" : "out"}`,
              pointerEvents: isVisible ? "all" : "none",
            },
            isVisible ? "-=90%" : "<"
          );
      };

      const carouselEl = section.querySelector(".carousel-layer") as HTMLElement | null;
      let lastActiveState = false;

      // 8. Main scroll-driven timeline combining reveal, zoom & content toggle
      const mainTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: block,
          start: "top 25%",
          end: "bottom bottom",
          scrub: true,
          onUpdate: () => {
            if (carouselEl) {
              const op = parseFloat(window.getComputedStyle(carouselEl).opacity);
              const active = op > 0.35;
              if (active !== lastActiveState) {
                lastActiveState = active;
                window.dispatchEvent(
                  new CustomEvent("namah-carousel-active", { detail: { active } })
                );
              }
            }
          },
        },
      });

      mainTimeline
        .add(gridRevealTimeline)
        .add(gridZoomTimeline, "-=0.6")
        .add(() => {
          if (mainTimeline.scrollTrigger) {
            toggleContent(mainTimeline.scrollTrigger.direction === 1);
          }
        }, "-=0.32")
        .to({}, { duration: 0.3 })
        .to([content, grid], {
          opacity: 0,
          duration: 0.6,
          ease: "power2.inOut",
          pointerEvents: "none",
        })
        .to(
          ".carousel-layer",
          {
            opacity: 1,
            duration: 0.6,
            ease: "power2.inOut",
            pointerEvents: "auto",
          },
          "<"
        )
        // Fixed Viewport Hold for Section 6 (3D Carousel): stays locked and interactive until end of scroll
        .to({}, { duration: typeof window !== "undefined" && window.innerWidth <= 768 ? 1.6 : 1.5 });
    }, section);

    return () => {
      window.dispatchEvent(
        new CustomEvent("namah-carousel-active", { detail: { active: false } })
      );
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="sticky-grid-section" id="journey">
      {/* Intro block */}
      <div className="block block--intro">
        <figure className="media">
          <img
            className="media__image"
            src="/hero.jpg"
            alt="Moments from a Namah journey"
          />
          <figcaption className="media__caption">
            Moments from a Namah journey, from the first welcome to the last goodbye.
          </figcaption>
        </figure>
      </div>

      {/* Main sticky block */}
      <div className="block block--main">
        <div className="block__wrapper relative">
          <div className="content">
            <h2 className="content__title">Care, in every detail.</h2>
            <p className="content__description">
              A garlanded welcome · Greeted by name · Your chauffeur, waiting · Dedicated concierge and assisted travel for seniors, ensuring comfort, accessibility and dignity.
            </p>
            <a
              className="content__button"
              href="#seam-hero"
            >
              Plan your journey
            </a>
          </div>

          <div className="gallery">
            <ul className="gallery__grid">
              {GALLERY_ITEMS.map((item) => (
                <li key={item} className="gallery__item">
                  <img
                    className="gallery__image"
                    src={`/img/sticky/${item}.webp`}
                    alt={`Gallery ${item}`}
                  />
                </li>
              ))}
            </ul>
          </div>

          {/* In-place Crossfade Destination: Section 6 (3D Carousel) */}
          <div className="carousel-layer absolute inset-0 w-full h-full pointer-events-none opacity-0 z-30">
            <CarouselSection />
          </div>
        </div>
      </div>
    </section>
  );
}
