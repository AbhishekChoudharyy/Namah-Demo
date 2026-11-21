"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { vertexShader, fragmentShader } from "@/components/carousel/shaders";
import "@/components/carousel/carousel.css";

const IMAGE_NAMES = [
  "marnie006",
  "marnie007",
  "marnie008",
  "marnie009",
  "marnie010",
  "marnie011",
  "marnie012",
] as const;

export default function CarouselSection() {
  const containerRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;
    let isMobile = width <= 768;
    let isTablet = width <= 1024;
    const pixelRatio = isMobile ? Math.min(window.devicePixelRatio || 1, 1.5) : Math.min(window.devicePixelRatio || 1, 2);

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#F0E7D2");

    // Lights
    const ambientLight = new THREE.AmbientLight("#ffffff", 0.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight("#ffffff", 3);
    directionalLight.position.set(3.5, 2, -1.25);
    scene.add(directionalLight);

    // Camera
    const getCameraZ = () => (isMobile ? 3.0 : isTablet ? 1.0 : 0.4);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, getCameraZ());
    scene.add(camera);

    // Renderer (Safe WebGL initialization)
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile, alpha: true, powerPreference: "high-performance" });
      renderer.setSize(width, height);
      renderer.setPixelRatio(pixelRatio);
    } catch (e) {
      console.warn("[Namah 3D Carousel] WebGL not supported or context limit reached:", e);
      return;
    }

    // Context lost safe-guard
    let isContextLost = false;
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      isContextLost = true;
      cancelAnimationFrame(animationFrameId);
    };
    canvas.addEventListener("webglcontextlost", handleContextLost, false);

    // Group
    const group = new THREE.Group();
    group.position.z = isMobile ? 0 : 0.0;
    group.position.y = isMobile ? -0.16 : 0;
    if (!isMobile) {
      // Offset by half-step so 2 cards sit side-by-side symmetrically
      group.rotation.y = Math.PI / IMAGE_NAMES.length;
    }
    scene.add(group);

    // Textures & Images
    const textureLoader = new THREE.TextureLoader();
    const count = IMAGE_NAMES.length;
    const meshes: THREE.Mesh[] = [];
    const loadedTextures: THREE.Texture[] = [];

    const mouse = new THREE.Vector2(0.5, 0.5);
    let velocity = 0;
    const friction = isMobile ? 0.90 : 0.85;
    const scrollSensitivity = 0.00008;
    let lastTouchX = 0;
    let lastTouchY = 0;
    let lastWindowScrollY = typeof window !== "undefined" ? window.scrollY : 0;

    // Mobile Card-wise tracking
    let targetProgress = 0;
    let mobileProgress = 0;
    let isUserInteracting = false;

    IMAGE_NAMES.forEach((name, i) => {
      const texture = textureLoader.load(`/textures/${name}.jpg`, (tex) => {
        const img = tex.image as HTMLImageElement;
        const aspect = img && img.width && img.height ? img.width / img.height : 1.777;
        const planeHeight = isMobile ? 0.64 : 1.0;
        const geometry = new THREE.PlaneGeometry(planeHeight * aspect, planeHeight, 32, 32);

        const material = new THREE.ShaderMaterial({
          vertexShader,
          fragmentShader,
          uniforms: {
            uFrequency: { value: new THREE.Vector2(3.5, 0) },
            uTime: { value: 0 },
            uTexture: { value: tex },
            uVignetteOffset: { value: 1.0 },
            uVignetteDarkness: { value: 1.0 },
            uMouse: { value: new THREE.Vector2(0.5, 0.5) },
            uResolution: {
              value: new THREE.Vector2(width * pixelRatio, height * pixelRatio),
            },
            uStereoRadius: { value: 0.2 },
            uStereoStrength: { value: 0.04 },
            uOpacity: { value: 1.0 },
          },
          side: THREE.DoubleSide,
          transparent: true,
          wireframe: false,
        });

        const mesh = new THREE.Mesh(geometry, material);

        if (isMobile) {
          // Card-wise horizontal alignment on mobile
          const cardSpacing = 1.18;
          mesh.position.set(i * cardSpacing, 0, 0);
          mesh.rotation.set(0, 0, 0);
        } else {
          // 3D Cylinder on Desktop (tight gap, 2 cards prominent at a time)
          const radius = 2.15;
          const angle = (i / count) * Math.PI * 2;
          mesh.position.x = Math.sin(angle) * radius;
          mesh.position.z = Math.cos(angle) * radius;
          mesh.lookAt(0, 0, 0);
        }

        group.add(mesh);
        meshes.push(mesh);
      });
      texture.colorSpace = THREE.NoColorSpace;
      loadedTextures.push(texture);
    });

    // Input Events
    const handleWheel = (e: WheelEvent) => {
      if (isMobile) {
        targetProgress += e.deltaY * 0.0006;
        targetProgress = THREE.MathUtils.clamp(targetProgress, 0, count - 1);
      } else {
        velocity += e.deltaY * scrollSensitivity;
      }
    };

    const handleWindowScroll = () => {
      const currentScrollY = window.scrollY;
      const deltaScroll = currentScrollY - lastWindowScrollY;
      lastWindowScrollY = currentScrollY;

      if (isMobile) {
        targetProgress += deltaScroll * 0.0022;
        targetProgress = THREE.MathUtils.clamp(targetProgress, 0, count - 1);
      } else {
        velocity += deltaScroll * 0.0004;
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (!e.touches[0]) return;
      isUserInteracting = true;
      lastTouchX = e.touches[0].clientX;
      lastTouchY = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!e.touches[0]) return;
      const x = e.touches[0].clientX;
      const y = e.touches[0].clientY;
      const deltaX = lastTouchX - x;
      const deltaY = lastTouchY - y;

      if (isMobile) {
        // Gentle, tactile horizontal swipe
        if (Math.abs(deltaX) > Math.abs(deltaY) * 0.5) {
          targetProgress += deltaX * 0.0016;
        } else {
          // Gentle vertical swipe
          targetProgress += deltaY * 0.0008;
        }
        targetProgress = THREE.MathUtils.clamp(targetProgress, 0, count - 1);
      } else {
        if (Math.abs(deltaX) > Math.abs(deltaY) * 0.7) {
          velocity += deltaX * 0.0006;
        }
      }
      lastTouchX = x;
      lastTouchY = y;
    };

    const handleTouchEnd = () => {
      isUserInteracting = false;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const clientX = e.clientX - rect.left;
      const clientY = e.clientY - rect.top;
      mouse.x = clientX / width;
      mouse.y = 1.0 - clientY / height;
    };

    container.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("scroll", handleWindowScroll, { passive: true });
    container.addEventListener("touchstart", handleTouchStart, { passive: true });
    container.addEventListener("touchmove", handleTouchMove, { passive: true });
    container.addEventListener("touchend", handleTouchEnd, { passive: true });
    container.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Resize
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      isMobile = width <= 768;
      isTablet = width <= 1024;

      group.position.z = isMobile ? 0 : 0.0;
      group.position.y = isMobile ? -0.16 : 0;

      camera.aspect = width / height;
      camera.position.set(0, 0, getCameraZ());
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      meshes.forEach((mesh, i) => {
        if (!isMobile) {
          const r = 2.15;
          const angle = (i / count) * Math.PI * 2;
          mesh.position.x = Math.sin(angle) * r;
          mesh.position.z = Math.cos(angle) * r;
          mesh.lookAt(0, 0, 0);
        }
        const mat = mesh.material as THREE.ShaderMaterial;
        mat.uniforms.uResolution.value.set(width * pixelRatio, height * pixelRatio);
      });
    };

    window.addEventListener("resize", handleResize);

    // Animation Loop
    let animationFrameId: number;
    const startTime = performance.now();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = (performance.now() - startTime) / 1000;

      if (isMobile) {
        // Mobile: Card-wise smooth interpolation & snap
        if (!isUserInteracting) {
          const targetSnap = Math.round(targetProgress);
          targetProgress += (targetSnap - targetProgress) * 0.05;
        }

        mobileProgress += (targetProgress - mobileProgress) * 0.08;
        group.rotation.set(0, 0, 0);

        const cardSpacing = 1.18;
        meshes.forEach((mesh, i) => {
          const diff = i - mobileProgress;
          mesh.position.x = diff * cardSpacing;
          mesh.position.y = 0;
          mesh.position.z = -Math.abs(diff) * 0.22;
          mesh.rotation.y = -diff * 0.08;
          mesh.rotation.x = 0;
          mesh.rotation.z = 0;

          const dist = Math.abs(diff);
          const scale = THREE.MathUtils.clamp(1.0 - dist * 0.12, 0.85, 1.0);
          mesh.scale.set(scale, scale, 1);

          const mat = mesh.material as THREE.ShaderMaterial;
          mat.uniforms.uOpacity.value = THREE.MathUtils.clamp(1.0 - dist * 0.65, 0.0, 1.0);
          mat.uniforms.uTime.value = elapsed;
          mat.uniforms.uMouse.value.set(mouse.x, mouse.y);
        });
      } else {
        // Desktop: full 3D cylinder
        if (Math.abs(velocity) < 0.0005) {
          group.rotation.y += 0.0005;
        }

        group.rotation.y += velocity;
        velocity *= friction;

        for (const mesh of meshes) {
          const mat = mesh.material as THREE.ShaderMaterial;
          mat.uniforms.uOpacity.value = 1.0;
          mat.uniforms.uTime.value = elapsed;
          mat.uniforms.uMouse.value.set(mouse.x, mouse.y);
        }
      }

      if (!isContextLost) {
        try {
          renderer.render(scene, camera);
        } catch (err) {
          console.warn("[Namah Carousel] Frame render skipped:", err);
        }
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleWindowScroll);
      container.removeEventListener("wheel", handleWheel);
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchmove", handleTouchMove);
      container.removeEventListener("touchend", handleTouchEnd);
      container.removeEventListener("mousemove", handleMouseMove);

      meshes.forEach((mesh) => {
        mesh.geometry.dispose();
        (mesh.material as THREE.Material).dispose();
      });

      loadedTextures.forEach((tex) => tex.dispose());
      renderer?.dispose();
    };
  }, []);

  return (
    <section ref={containerRef} className="carousel-section" id="carousel">
      <div className="overlay">
        <h2 className="title">Seven in the evening.</h2>
        <p className="description">Aarti, and nothing else on your mind.</p>
        <span className="link text-amber-700/80 font-normal">
          Namah: A gesture of respect, humility and devotion
        </span>
      </div>

      <p className="cta">Drag or scroll to explore sacred moments</p>

      <canvas ref={canvasRef} className="webgl"></canvas>
    </section>
  );
}
