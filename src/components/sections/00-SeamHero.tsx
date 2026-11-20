"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Strip from "@/components/seam/gl/Strip";
import { inkFragment } from "@/components/seam/gl/glsl";
import "@/components/seam/seam.css";

gsap.registerPlugin(ScrollTrigger);

const CANOPY_PROJECTS = [
  {
    id: 1,
    img: "/img/seam/canopy-1.jpg",
    title: "Birch Hollow",
    year: "2012",
    alt: "Young birch and pine regrowing on a misty hillside that was once bare moorland",
  },
  {
    id: 2,
    img: "/img/seam/canopy-2.jpg",
    title: "Upper Loch",
    year: "2014",
    alt: "Pine saplings in tree guards across a heather hillside above a grey loch",
  },
  {
    id: 3,
    img: "/img/seam/canopy-3.jpg",
    title: "Rowan Ridge",
    year: "2016",
    alt: "A rowan with red berries among young pines on a misty ridge",
  },
  {
    id: 4,
    img: "/img/seam/canopy-4.jpg",
    title: "Red Pine Glen",
    year: "2018",
    alt: "A young native pinewood with heather and blaeberry beneath the trees",
  },
  {
    id: 5,
    img: "/img/seam/canopy-5.jpg",
    title: "Seed Store",
    year: "2021",
    alt: "Rows of pine and birch seedlings in trays under a polytunnel",
  },
  {
    id: 6,
    img: "/img/seam/canopy-6.jpg",
    title: "Moss Burn",
    year: "2024",
    alt: "A stream winding through a newly planted valley, bare hills behind",
  },
];

export default function SeamHero() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const seamRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const nextRef = useRef<HTMLElement | null>(null);
  const projectsRef = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const img = imgRef.current;
    const seam = seamRef.current;
    const canvas = canvasRef.current;
    const next = nextRef.current;
    const projects = projectsRef.current;

    if (!hero || !img || !seam || !canvas || !next) return;

    let strip: Strip | null = null;

    try {
      strip = new Strip({
        canvas,
        img,
        heroEl: hero,
        seamEl: seam,
        above: () => {
          const texts = [
            ...hero.querySelectorAll(".seam-hero__content > *"),
          ] as HTMLElement[];
          const last = Math.max(
            ...texts.map((t) => t.offsetTop + t.offsetHeight),
            0
          );
          return Math.max(0, hero.offsetHeight - last - 32);
        },
        below: () => {
          const intro = next.querySelector(".seam-next__intro") as HTMLElement;
          return Math.max(0, (intro?.offsetTop || 350) - 32);
        },
        fragment: inkFragment,
        bleed: true,
      });
    } catch (err) {
      console.warn("Seam transition Strip failed to initialize:", err);
    }

    // Scroll fade for hero scroll indicator
    const scrollFadeAnim = gsap.to(".seam-hero__scroll", {
      autoAlpha: 0,
      ease: "none",
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "+=35",
        scrub: true,
      },
    });

    // Marquee effect on the projects row
    let marqueeTrigger: ScrollTrigger | null = null;
    if (projects) {
      const setX = gsap.quickSetter(projects, "x", "px");
      const DRIFT = 0.33;

      marqueeTrigger = ScrollTrigger.create({
        trigger: projects,
        start: "top bottom",
        end: "bottom top",
        onRefresh: (self) => {
          const firstChild = projects.children[0] as HTMLElement;
          const midChild = projects.children[CANOPY_PROJECTS.length] as HTMLElement;
          if (firstChild && midChild) {
            const loop = midChild.offsetLeft - firstChild.offsetLeft;
            setX(gsap.utils.wrap(-loop, 0, -self.progress * loop * DRIFT));
          }
        },
        onUpdate: (self) => {
          const firstChild = projects.children[0] as HTMLElement;
          const midChild = projects.children[CANOPY_PROJECTS.length] as HTMLElement;
          if (firstChild && midChild) {
            const loop = midChild.offsetLeft - firstChild.offsetLeft;
            setX(gsap.utils.wrap(-loop, 0, -self.progress * loop * DRIFT));
          }
        },
      });
    }

    // Render loop synced with scroll position & velocity
    let lastY = window.scrollY;
    let lastTime = performance.now() / 1000;
    let velocity = 0;

    const onTick = () => {
      if (!strip || !hero || !seam) return;

      const y = window.scrollY;
      const time = performance.now() / 1000;
      const dt = Math.max(time - lastTime, 1 / 120);
      const speed = (y - lastY) / dt;
      lastY = y;
      lastTime = time;

      velocity += (speed - velocity) * 0.3;
      if (Math.abs(velocity) < 2) velocity = 0;

      const heroH = hero.offsetHeight || window.innerHeight;
      const travel = y + window.innerHeight - heroH;
      const progress = gsap.utils.clamp(0, 1, travel / window.innerHeight);

      const seamRect = seam.getBoundingClientRect();
      const inView = seamRect.top < window.innerHeight && seamRect.bottom > 0;

      if (inView) {
        strip.render(travel, progress, velocity);
      }
    };

    gsap.ticker.add(onTick);

    const handleResize = () => {
      if (strip) {
        strip.resize();
        strip.render(0, 0, 0);
      }
    };
    window.addEventListener("resize", handleResize);

    return () => {
      gsap.ticker.remove(onTick);
      window.removeEventListener("resize", handleResize);
      scrollFadeAnim.kill();
      marqueeTrigger?.kill();
      strip?.dispose();
    };
  }, []);

  return (
    <div ref={containerRef} id="seam-hero" className="seam-container select-none">
      {/* Hero Section */}
      <section ref={heroRef} className="seam-hero">
        <img
          ref={imgRef}
          className="seam-hero__img"
          src="/img/seam/hero-ink.jpg"
          width="1376"
          height="768"
          alt="A misty mountain ridge, dark pines fading up into pale fog"
        />
        <div className="seam-hero__content">
          <h2 className="seam-hero__title">Canopy</h2>
          <p className="seam-hero__note">
            Native forest
            <br />
            Since 2011
          </p>
        </div>
        <p className="seam-hero__scroll" aria-hidden="true">
          Scroll
        </p>
      </section>

      {/* The Seam Box (WebGL 2 Ink Transition) */}
      <div ref={seamRef} className="seam" aria-hidden="true">
        <canvas ref={canvasRef} />
      </div>

      {/* The Next Section (White Page under the Hero) */}
      <section ref={nextRef} className="seam-next">
        <div className="seam-next__intro">
          <p className="seam-next__label">(01) Rewilding</p>
          <p className="seam-next__text">
            We bring native forest back to hills cleared long ago: seed gathered
            nearby, planted by volunteers, then left to grow wild.
          </p>
        </div>

        {/* Marquee with repeated photographs */}
        <ul ref={projectsRef} className="seam-projects">
          {CANOPY_PROJECTS.concat(CANOPY_PROJECTS).map((item, idx) => (
            <li key={`${item.id}-${idx}`}>
              <img
                src={item.img}
                width="896"
                height="1200"
                alt={idx < CANOPY_PROJECTS.length ? item.alt : ""}
                aria-hidden={idx >= CANOPY_PROJECTS.length}
              />
              <p>
                {item.title} <span>{item.year}</span>
              </p>
            </li>
          ))}
        </ul>

        <footer className="seam-next__foot">
          <a href="mailto:hello@canopy.example">hello@canopy.example</a>
          <p className="seam-next__credits">
            Inspired by{" "}
            <a
              href="https://mosaic.flabbergast.agency/"
              target="_blank"
              rel="noreferrer"
            >
              Mosaic
            </a>{" "}
            and Jesper Landberg’s{" "}
            <a
              href="https://tympanus.net/Demos/PaperDrops/"
              target="_blank"
              rel="noreferrer"
            >
              demo
            </a>{" "}
            on Codrops
          </p>
          <span>(02) Planting</span>
        </footer>
      </section>
    </div>
  );
}
