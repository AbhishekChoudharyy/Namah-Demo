"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "@/components/seam/seam.css";

gsap.registerPlugin(ScrollTrigger);

const CANOPY_PROJECTS = [
  {
    id: 1,
    img: "/img/seam/canopy-1.jpg",
    title: "Kedarnath Dham",
    year: "Himalayas",
    alt: "Sacred Jyotirlinga shrine resting serenely among Himalayan peaks",
  },
  {
    id: 2,
    img: "/img/seam/canopy-2.jpg",
    title: "Kashi Vishwanath",
    year: "Varanasi",
    alt: "The eternal holy city of light on the sacred banks of the Ganges",
  },
  {
    id: 3,
    img: "/img/seam/canopy-3.jpg",
    title: "Rameshwaram",
    year: "Tamil Nadu",
    alt: "Sacred island temple corridors and timeless spiritual waters",
  },
  {
    id: 4,
    img: "/img/seam/canopy-4.jpg",
    title: "Badrinath Temple",
    year: "Alaknanda",
    alt: "The sacred abode in the valley of faith against snow-clad peaks",
  },
  {
    id: 5,
    img: "/img/seam/canopy-5.jpg",
    title: "Mahakaleshwar",
    year: "Ujjain",
    alt: "Timeless sacred sanctum of Bhasma Aarti on the banks of Shipra",
  },
  {
    id: 6,
    img: "/img/seam/canopy-6.jpg",
    title: "Tirupati Balaji",
    year: "Tirumala",
    alt: "Sacred seven hills abode of grace, devotion and spiritual bliss",
  },
];

export default function SeamHero() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const nextRef = useRef<HTMLElement | null>(null);
  const projectsRef = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    const projects = projectsRef.current;

    // Marquee horizontal scroll animation on the projects row
    let marqueeTrigger: ScrollTrigger | null = null;
    if (projects) {
      const setX = gsap.quickSetter(projects, "x", "px");
      const DRIFT = 0.35;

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

    return () => {
      marqueeTrigger?.kill();
    };
  }, []);

  return (
    <div ref={containerRef} id="seam-hero" className="seam-container select-none">
      {/* Pinned 3D Flower Valley Hero Viewport */}
      <div className="seam-hero-pin w-full h-[150vh] sm:h-[220vh] relative">
        <div className="sticky top-0 w-full h-screen overflow-hidden bg-black">
          <iframe
            src="/valley.html"
            title="Namah — Sacred Night Flower Valley"
            className="w-full h-full border-0 absolute inset-0 z-10"
            allow="autoplay"
          />
        </div>
      </div>

      {/* The Next Section (Editorial Paragraph + Horizontal Marquee Image Slider) */}
      <section ref={nextRef} className="seam-next relative z-20 bg-[#F8F3E6]">
        <div className="seam-next__intro">
          <p className="seam-next__label font-mono text-xs uppercase tracking-widest text-[#C5A059] font-semibold">
            (01) Sacred Horizons
          </p>
          <p className="seam-next__text font-serif text-2xl sm:text-3xl lg:text-4xl text-zinc-900 leading-snug">
            When the divine calls, make the journey extraordinary. Some journeys are more than just travel: they are about faith, fulfillment and finding your way closer to the divine.
          </p>
        </div>

        {/* Marquee Image Slider with repeated pilgrimage photography */}
        <ul ref={projectsRef} className="seam-projects">
          {CANOPY_PROJECTS.concat(CANOPY_PROJECTS).map((item, idx) => (
            <li key={`${item.id}-${idx}`} className="group cursor-pointer">
              <div className="overflow-hidden rounded-xl bg-zinc-200 shadow-sm border border-black/5">
                <img
                  src={item.img}
                  width="896"
                  height="1200"
                  alt={idx < CANOPY_PROJECTS.length ? item.alt : ""}
                  aria-hidden={idx >= CANOPY_PROJECTS.length}
                  className="transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <p className="text-zinc-800 font-medium tracking-normal mt-2.5">
                {item.title} <span className="text-zinc-500 font-normal ml-1">({item.year})</span>
              </p>
            </li>
          ))}
        </ul>

        <footer className="seam-next__foot">
          <a
            href="mailto:concierge@namah.travel"
            className="text-zinc-600 hover:text-zinc-900 transition-colors lowercase"
          >
            concierge@namah.travel
          </a>
          <p className="seam-next__credits text-zinc-600 normal-case">
            Bespoke Divine Experience · India
          </p>
          <span className="font-mono text-xs uppercase tracking-wider text-amber-800">
            (02) Devotion
          </span>
        </footer>
      </section>
    </div>
  );
}
