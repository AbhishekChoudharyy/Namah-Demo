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
  "marnie013",
  "marnie014",
  "marnie015",
  "marnie016",
  "marnie017",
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
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#F0E7D2');

    // Lights
    const ambientLight = new THREE.AmbientLight("#ffffff", 0.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight("#ffffff", 3);
    directionalLight.position.set(3.5, 2, -1.25);
    scene.add(directionalLight);

    // Camera
    const isMobile = width <= 768;
    const isTablet = width <= 1024;
    const getCameraZ = () => (isMobile ? 3.6 : isTablet ? 2 : 1);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, getCameraZ());
    scene.add(camera);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(pixelRatio);

    // Group
    const group = new THREE.Group();
    group.position.z = isMobile ? 0 : 3;
    group.position.y = isMobile ? -0.22 : 0;
    scene.add(group);

    // Textures & Images
    const textureLoader = new THREE.TextureLoader();
    const radius = isMobile ? 2.3 : 4.5;
    const count = IMAGE_NAMES.length;
    const meshes: THREE.Mesh[] = [];
    const loadedTextures: THREE.Texture[] = [];

    const mouse = new THREE.Vector2(0.5, 0.5);
    let velocity = 0;
    const friction = isMobile ? 0.92 : 0.7;
    const scrollSensitivity = 0.0002;
    let lastTouchX = 0;
    let lastTouchY = 0;
    let lastWindowScrollY = typeof window !== "undefined" ? window.scrollY : 0;

    IMAGE_NAMES.forEach((name, i) => {
      const texture = textureLoader.load(`/textures/${name}.jpg`, (tex) => {
        const img = tex.image as HTMLImageElement;
        const aspect = img && img.width && img.height ? img.width / img.height : 1.777;
        const planeHeight = isMobile ? 0.8 : 1.0;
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
          },
          side: THREE.DoubleSide,
          transparent: true,
          wireframe: false,
        });

        const mesh = new THREE.Mesh(geometry, material);
        const angle = (i / count) * Math.PI * 2;

        mesh.position.x = Math.sin(angle) * radius;
        mesh.position.z = Math.cos(angle) * radius;
        mesh.lookAt(0, 0, 0);

        group.add(mesh);
        meshes.push(mesh);
      });
      texture.colorSpace = THREE.NoColorSpace;
      loadedTextures.push(texture);
    });

    // Input Events
    const handleWheel = (e: WheelEvent) => {
      velocity += e.deltaY * scrollSensitivity;
    };

    const handleWindowScroll = () => {
      const currentScrollY = window.scrollY;
      const deltaScroll = currentScrollY - lastWindowScrollY;
      lastWindowScrollY = currentScrollY;
      velocity += deltaScroll * 0.0022;
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (!e.touches[0]) return;
      lastTouchX = e.touches[0].clientX;
      lastTouchY = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!e.touches[0]) return;
      const x = e.touches[0].clientX;
      const y = e.touches[0].clientY;
      const deltaX = lastTouchX - x;
      const deltaY = lastTouchY - y;

      // Horizontal swipe rotates cylinder directly
      if (Math.abs(deltaX) > Math.abs(deltaY) * 0.5) {
        velocity += deltaX * 0.003;
      } else {
        // Vertical thumb scroll also drives the cylinder smoothly
        velocity += deltaY * 0.0022;
      }
      lastTouchX = x;
      lastTouchY = y;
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
    container.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Resize
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      const isMob = width <= 768;
      const isTab = width <= 1024;
      const r = isMob ? 2.3 : 4.5;

      group.position.z = isMob ? 0 : 3;
      group.position.y = isMob ? -0.22 : 0;

      camera.aspect = width / height;
      camera.position.set(0, 0, isMob ? 3.6 : isTab ? 2 : 1);
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      meshes.forEach((mesh, i) => {
        const angle = (i / count) * Math.PI * 2;
        mesh.position.x = Math.sin(angle) * r;
        mesh.position.z = Math.cos(angle) * r;
        mesh.lookAt(0, 0, 0);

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

      if (Math.abs(velocity) < 0.0005) {
        group.rotation.y += 0.0005;
      }

      group.rotation.y += velocity;
      velocity *= friction;

      for (const mesh of meshes) {
        const mat = mesh.material as THREE.ShaderMaterial;
        mat.uniforms.uTime.value = elapsed;
        mat.uniforms.uMouse.value.set(mouse.x, mouse.y);
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleWindowScroll);
      container.removeEventListener("wheel", handleWheel);
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchmove", handleTouchMove);
      container.removeEventListener("mousemove", handleMouseMove);

      meshes.forEach((mesh) => {
        mesh.geometry.dispose();
        (mesh.material as THREE.Material).dispose();
      });

      loadedTextures.forEach((tex) => tex.dispose());
      renderer.dispose();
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
