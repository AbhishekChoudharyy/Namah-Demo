"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Philosophy from "@/components/sections/02-Philosophy";
import path1Data from "../../../public/paths/path1.json";

gsap.registerPlugin(ScrollTrigger);

const SCALE = 16;
const CAM_Z = 10;
const FOCUS_DIST = 6.2;
const MAX_SCALE = 16; // Generous scale for bold, prominent display
const Z_GATE = 15;
const TOTAL_AMBIENT = 360; // Floating dummy images along path for 3D atmospheric vibe

const PINPOINTS = [
  { id: "01", t: 0.0 },
  { id: "02", t: 0.25 },
  { id: "03", t: 0.5 },
  { id: "04", t: 0.75 },
];

const CIRCUITS = [
  { id: "01", name: "The Char Dham", desc: "Yamunotri · Gangotri · Kedarnath · Badrinath" },
  { id: "02", name: "The Jyotirlingas", desc: "The twelve sacred abodes of Shiva, woven into a single yatra" },
  { id: "03", name: "The Shakti Peethas", desc: "Sacred sanctuaries of divine feminine grace across India" },
  { id: "04", name: "Temples Beyond Time", desc: "Timeless architectural marvels of sacred southern India" },
];

// Clean 3-panel layout per pinpoint (Left - Center Best Pic - Right) with wide lateral spacing (Zero overlap!)
// Main center is large (0.70), side images are prominent & slightly smaller (0.56), placed with 3.2 unit separation
const PINPOINT_IMAGES = [
  // Pinpoint 1 (t = 0.0) — The Char Dham
  [
    { tex: 1, dt: 0.0, lat: -3.2, depth: 0.0, size: 0.56 }, // Left: Badrinath Temple (Large)
    { tex: 2, dt: 0.0, lat: 0.0, depth: 0.0, size: 0.70 },  // Center: Kedarnath Himalayan Shrine (Best Pic, Largest)
    { tex: 3, dt: 0.0, lat: 3.2, depth: 0.0, size: 0.56 },  // Right: Gangotri Temple (Large)
  ],
  // Pinpoint 2 (t = 0.25) — The Jyotirlingas
  [
    { tex: 4, dt: 0.0, lat: -3.2, depth: 0.0, size: 0.56 }, // Left: Mahakaleshwar Ujjain (Large)
    { tex: 5, dt: 0.0, lat: 0.0, depth: 0.0, size: 0.70 },  // Center: Somnath Jyotirlinga (Best Pic, Largest)
    { tex: 6, dt: 0.0, lat: 3.2, depth: 0.0, size: 0.56 },  // Right: Rameshwaram Corridor (Large)
  ],
  // Pinpoint 3 (t = 0.50) — The Shakti Peethas
  [
    { tex: 7, dt: 0.0, lat: -3.2, depth: 0.0, size: 0.56 }, // Left: Sri Meenakshi Amman (Large)
    { tex: 8, dt: 0.0, lat: 0.0, depth: 0.0, size: 0.70 },  // Center: Kamakhya Temple (Best Pic, Largest)
    { tex: 9, dt: 0.0, lat: 3.2, depth: 0.0, size: 0.56 },  // Right: Yamunotri Temple (Large)
  ],
  // Pinpoint 4 (t = 0.75) — Temples Beyond Time
  [
    { tex: 10, dt: 0.0, lat: -3.2, depth: 0.0, size: 0.56 }, // Left: Konark Sun Temple (Large)
    { tex: 11, dt: 0.0, lat: 0.0, depth: 0.0, size: 0.70 },  // Center: Brihadeeswarar Thanjavur (Best Pic, Largest)
    { tex: 12, dt: 0.0, lat: 3.2, depth: 0.0, size: 0.56 },  // Right: Hampi Virupaksha (Large)
  ],
];

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function toScaledVector3([x, y, z]: number[], scale: number) {
  return new THREE.Vector3(x * scale, y * scale, z * scale);
}

function buildCurve(raw: number[][]) {
  const points = raw.map((p) => toScaledVector3(p, SCALE));
  return new THREE.CatmullRomCurve3(points, true, "catmullrom", 0.5);
}

function getCurveFrame(curve: THREE.CatmullRomCurve3, t: number) {
  const normalizedT = ((t % 1) + 1) % 1;
  const pos = curve.getPoint(normalizedT);
  const tangent = curve.getTangent(normalizedT);
  return { pos, nx: -tangent.y, ny: tangent.x };
}

function computeFocusScale(
  distXY: number,
  maxDistance: number,
  maxScale: number
) {
  const f = Math.max(0, 1 - distXY / maxDistance);
  return 1 + Math.pow(f, 3) * (maxScale - 1);
}

export default function Destinations() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const philosophyLayerRef = useRef<HTMLDivElement | null>(null);
  const curveLayerRef = useRef<HTMLDivElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const isAnimatingRef = useRef(false);

  // Camera proxy for smooth button-driven transitions along the curve
  const camProxyRef = useRef({ t: 0 });

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  // Button-Only Navigation: Glides camera smoothly to target pinpoint
  const goToPinpoint = (targetIndex: number) => {
    if (isAnimatingRef.current) return;
    const currentIndex = activeIndexRef.current;
    if (targetIndex === currentIndex) return;

    if (targetIndex >= PINPOINTS.length) {
      // Advance to next section (Journey)
      const nextElem = document.getElementById("journey");
      if (nextElem) {
        nextElem.scrollIntoView({ behavior: "smooth" });
      } else if (sectionRef.current) {
        const top =
          window.scrollY +
          sectionRef.current.getBoundingClientRect().bottom +
          20;
        window.scrollTo({ top, behavior: "smooth" });
      }
      return;
    }

    const targetT = PINPOINTS[targetIndex].t;

    setActiveIndex(targetIndex);
    activeIndexRef.current = targetIndex;

    gsap.to(camProxyRef.current, {
      t: targetT,
      duration: 1.2,
      ease: "power3.inOut",
      onStart: () => {
        isAnimatingRef.current = true;
      },
      onComplete: () => {
        isAnimatingRef.current = false;
      },
    });
  };

  const handleNext = () => {
    if (activeIndexRef.current < PINPOINTS.length - 1) {
      goToPinpoint(activeIndexRef.current + 1);
    } else {
      // On 4th pinpoint, advance to next section
      goToPinpoint(PINPOINTS.length);
    }
  };

  const handlePrev = () => {
    if (activeIndexRef.current > 0) {
      goToPinpoint(activeIndexRef.current - 1);
    }
  };

  useEffect(() => {
    const section = sectionRef.current;
    const container = containerRef.current;
    if (!section || !container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // 1. Three.js Scene Setup
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xffffff);
    scene.fog = new THREE.Fog(0xffffff, 10, 48);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 200);

    const textureLoader = new THREE.TextureLoader();
    const textures = Array.from({ length: 19 }, (_, i) =>
      textureLoader.load(`/img/curve/${i + 1}.webp`)
    );

    const curve = buildCurve(path1Data as number[][]);
    const focusTGate = (FOCUS_DIST * 1.5) / curve.getLength();

    function createScaleAnimator(mesh: THREE.Mesh) {
      const proxy = { value: 1 };
      return gsap.quickTo(proxy, "value", {
        duration: 0.35,
        ease: "power2.out",
        onUpdate: () => mesh.scale.setScalar(proxy.value),
      });
    }

    const planes: THREE.Mesh[] = [];

    // 2. Add Ambient Dummy Images along the path (for rich 3D spatial tunnel vibe)
    for (let i = 0; i < TOTAL_AMBIENT; i++) {
      const t = i / TOTAL_AMBIENT;
      const { pos, nx, ny } = getCurveFrame(curve, t);

      const lateralOffset = randomBetween(-1.6, 1.6);
      const depthOffset = randomBetween(-0.9, 0.9);
      const size = randomBetween(0.18, 0.32);

      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(size, size),
        new THREE.MeshBasicMaterial({
          map: textures[Math.floor(Math.random() * textures.length)],
          side: THREE.DoubleSide,
        })
      );

      mesh.position.set(
        pos.x + nx * lateralOffset,
        pos.y + ny * lateralOffset,
        pos.z + depthOffset
      );

      mesh.userData.t = t;
      mesh.userData.isHero = false;
      mesh.userData.baseSize = size;
      mesh.userData.setScale = createScaleAnimator(mesh);

      planes.push(mesh);
      scene.add(mesh);
    }

    // 3. Add Curated Hero Images (Larger dimensions for bold presentation)
    PINPOINTS.forEach((pinpoint, pIdx) => {
      const configs = PINPOINT_IMAGES[pIdx];
      configs.forEach((cfg) => {
        const texIdx = (cfg.tex - 1) % textures.length;
        const planeT = ((pinpoint.t + cfg.dt) % 1 + 1) % 1;
        const { pos, nx, ny } = getCurveFrame(curve, planeT);

        const mesh = new THREE.Mesh(
          new THREE.PlaneGeometry(cfg.size, cfg.size),
          new THREE.MeshBasicMaterial({
            map: textures[texIdx],
            side: THREE.DoubleSide,
          })
        );

        mesh.position.set(
          pos.x + nx * cfg.lat,
          pos.y + ny * cfg.lat,
          pos.z + cfg.depth
        );

        mesh.userData.t = planeT;
        mesh.userData.isHero = true;
        mesh.userData.baseSize = cfg.size;
        mesh.userData.setScale = createScaleAnimator(mesh);

        planes.push(mesh);
        scene.add(mesh);
      });
    });

    // 4. ScrollTrigger exclusively for in-place crossfade from Philosophy to Curve Gallery
    const scrollTrigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5,
      onUpdate: (self) => {
        const progress = self.progress;

        // In-place crossfade: Philosophy fades out, Curve Gallery fades in
        if (philosophyLayerRef.current && curveLayerRef.current) {
          if (progress < 0.15) {
            philosophyLayerRef.current.style.opacity = "1";
            philosophyLayerRef.current.style.pointerEvents = "auto";
            curveLayerRef.current.style.opacity = "0";
            curveLayerRef.current.style.pointerEvents = "none";
          } else if (progress <= 0.35) {
            const tFade = (progress - 0.15) / 0.2;
            philosophyLayerRef.current.style.opacity = `${1 - tFade}`;
            philosophyLayerRef.current.style.pointerEvents = "none";
            curveLayerRef.current.style.opacity = `${tFade}`;
            curveLayerRef.current.style.pointerEvents =
              tFade > 0.5 ? "auto" : "none";
          } else {
            philosophyLayerRef.current.style.opacity = "0";
            philosophyLayerRef.current.style.pointerEvents = "none";
            curveLayerRef.current.style.opacity = "1";
            curveLayerRef.current.style.pointerEvents = "auto";
          }
        }
      },
    });

    // 5. Animation Loop: camera position driven purely by camProxyRef.current (Buttons)
    let animationFrameId: number;

    function animate() {
      animationFrameId = requestAnimationFrame(animate);

      // Camera position on curve driven by button navigation
      const t = ((camProxyRef.current.t % 1) + 1) % 1;
      const pathPos = curve.getPoint(t);

      camera.position.set(pathPos.x, pathPos.y, pathPos.z + CAM_Z);

      // Dynamic scale update
      for (const plane of planes) {
        const dx = camera.position.x - plane.position.x;
        const dy = camera.position.y - plane.position.y;
        const dz = Math.abs(camera.position.z - plane.position.z);
        const distXY = Math.sqrt(dx * dx + dy * dy);

        let dt = Math.abs(plane.userData.t - t);
        if (dt > 0.5) dt = 1 - dt;

        const inZone = dt < focusTGate && dz < Z_GATE && distXY < FOCUS_DIST;

        if (plane.userData.isHero) {
          // Hero images scale up prominently at pinpoint stops
          const heroScale = inZone
            ? computeFocusScale(distXY, FOCUS_DIST, MAX_SCALE)
            : 1;
          plane.userData.setScale(heroScale);
        } else {
          // Ambient dummy images stay subtle (gentle max 1.6x)
          const ambientScale = inZone
            ? computeFocusScale(distXY, FOCUS_DIST, 1.6)
            : 1;
          plane.userData.setScale(ambientScale);
        }
      }

      renderer.render(scene, camera);
    }

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      scrollTrigger.kill();

      planes.forEach((plane) => {
        plane.geometry.dispose();
        if (Array.isArray(plane.material)) {
          plane.material.forEach((m) => m.dispose());
        } else {
          plane.material.dispose();
        }
      });

      textures.forEach((tex) => tex.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="destinations"
      className="relative w-full h-[260vh] bg-white z-20"
    >
      {/* Sticky Full-Viewport Container: pinned through Philosophy & Curve Gallery */}
      <div className="sticky top-0 w-full h-screen overflow-hidden bg-white select-none">
        {/* Layer 1: Philosophy Section (crossfades out into Curve Gallery) */}
        <div
          ref={philosophyLayerRef}
          className="absolute inset-0 w-full h-full z-20 overflow-hidden flex items-center justify-center transition-opacity"
        >
          <Philosophy />
        </div>

        {/* Layer 2: Destinations Curve Gallery (Button-Only Navigation) */}
        <div
          ref={curveLayerRef}
          className="absolute inset-0 w-full h-full z-10 transition-opacity"
          style={{ opacity: 0, pointerEvents: "none" }}
        >
          {/* 3D WebGL Canvas */}
          <div
            ref={containerRef}
            className="absolute inset-0 w-full h-full pointer-events-none"
          />

          {/* Circuit Details Banner (Top Left) */}
          <div className="absolute top-8 left-8 z-30 flex flex-col gap-1 max-w-sm pointer-events-auto">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#E85D26] font-semibold">
                0{activeIndex + 1}
              </span>
              <span className="w-3.5 h-[1px] bg-zinc-300" />
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400">
                04 // JOURNEYS WE CURATE
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-medium tracking-tight text-zinc-900 mt-0.5">
              {CIRCUITS[activeIndex].name}
            </h3>
            <p className="text-xs text-zinc-500 font-normal hidden sm:block">
              {CIRCUITS[activeIndex].desc}
            </p>
          </div>

          {/* Bottom Navigation Controls (Prev / 4 Prominent Badges / Next) */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 sm:gap-4 bg-white/90 backdrop-blur-md px-4 sm:px-6 py-2.5 rounded-full border border-zinc-200/90 shadow-md">
            {/* Prev Button */}
            <button
              type="button"
              onClick={handlePrev}
              disabled={activeIndex === 0}
              className={`px-3 sm:px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${activeIndex === 0
                ? "text-zinc-300 cursor-not-allowed"
                : "text-zinc-700 hover:text-zinc-900 hover:bg-zinc-100 font-medium"
                }`}
              title="Previous Pinpoint"
            >
              <span>←</span>
              <span className="hidden sm:inline">Prev</span>
            </button>

            {/* 4 Prominent Pinpoint Number Badges */}
            <div className="flex items-center gap-2 sm:gap-2.5 px-1 sm:px-2">
              {PINPOINTS.map((pinpoint, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={pinpoint.id}
                    type="button"
                    onClick={() => goToPinpoint(idx)}
                    className={`transition-all duration-300 cursor-pointer rounded-full flex items-center justify-center font-mono text-xs font-semibold ${isActive
                      ? "w-9 h-9 sm:w-10 sm:h-10 bg-zinc-900 text-white shadow-md ring-2 ring-zinc-900/20 scale-105"
                      : "w-8 h-8 sm:w-9 sm:h-9 bg-zinc-100 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200 border border-zinc-200/80"
                      }`}
                    title={`Go to Pinpoint ${pinpoint.id}`}
                  >
                    {pinpoint.id}
                  </button>
                );
              })}
            </div>

            {/* Next Button */}
            <button
              type="button"
              onClick={handleNext}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 shadow-sm font-medium ${activeIndex === PINPOINTS.length - 1
                ? "bg-zinc-900 text-white hover:bg-zinc-800 ring-2 ring-zinc-900/20"
                : "bg-zinc-900 text-white hover:bg-zinc-800"
                }`}
              title={
                activeIndex === PINPOINTS.length - 1
                  ? "Continue to Next Section"
                  : "Next Pinpoint"
              }
            >
              <span>
                {activeIndex === PINPOINTS.length - 1
                  ? "Next Section"
                  : "Next"}
              </span>
              <span>→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
