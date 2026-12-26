"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/** Rounded-rectangle path helper for canvas textures. */
function roundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** A tiny browser-window texture — a mini "website" panel in 3D space. */
function makeBrowserTexture(accent: string, headingWidth: number): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 360;
  const ctx = canvas.getContext("2d")!;

  // Window body
  roundedRect(ctx, 6, 6, 500, 348, 30);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = "rgba(11,18,32,0.12)";
  ctx.stroke();

  // Browser chrome bar
  roundedRect(ctx, 6, 6, 500, 56, 28);
  ctx.fillStyle = "#eef3f7";
  ctx.fill();
  ctx.fillRect(6, 34, 500, 28);

  const dotColors = ["#f87171", "#fbbf24", "#34d399"];
  dotColors.forEach((c, i) => {
    ctx.beginPath();
    ctx.arc(42 + i * 34, 34, 11, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });
  roundedRect(ctx, 150, 18, 290, 32, 16);
  ctx.fillStyle = "#ffffff";
  ctx.fill();

  // Page content: heading bars, text lines, button
  roundedRect(ctx, 38, 96, headingWidth, 34, 17);
  ctx.fillStyle = accent;
  ctx.fill();
  roundedRect(ctx, 38, headingWidth > 300 ? 150 : 152, 240, 26, 13);
  ctx.fillStyle = "rgba(11,18,32,0.75)";
  ctx.fill();
  [196, 228, 260].forEach((y, i) => {
    roundedRect(ctx, 38, y, i === 2 ? 300 : 436, 15, 8);
    ctx.fillStyle = "rgba(11,18,32,0.18)";
    ctx.fill();
  });
  roundedRect(ctx, 38, 292, 150, 40, 20);
  ctx.fillStyle = accent;
  ctx.fill();

  // Small image block, right side
  roundedRect(ctx, 330, 120, 144, 120, 18);
  ctx.fillStyle = accent;
  ctx.globalAlpha = 0.22;
  ctx.fill();
  ctx.globalAlpha = 1;

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/** Bold "W" emblem sprite — the WordPress mark at the heart of the globe. */
function makeWordmarkTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;

  ctx.beginPath();
  ctx.arc(128, 128, 118, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.lineWidth = 7;
  ctx.strokeStyle = "#21759b";
  ctx.stroke();

  ctx.fillStyle = "#21759b";
  ctx.font = "700 148px Georgia, 'Times New Roman', serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("W", 128, 138);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * WordPress-themed interactive 3D hero:
 * a blue globe with a "W" emblem, latitude rings, and orbiting
 * mini browser-window panels (tiny websites), following the mouse.
 * Lightweight on purpose: capped pixel ratio, paused off-screen,
 * fully disposed on unmount, static frame for reduced-motion users.
 */
export default function ThreeHero() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return; // No WebGL — the CSS gradient behind the canvas remains.
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 6.8);

    const group = new THREE.Group();
    scene.add(group);

    const WP_BLUE = 0x21759b;
    const WP_DARK = 0x135e96;

    // ── Globe ──
    const globeGroup = new THREE.Group();
    group.add(globeGroup);

    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.28, 48, 32),
      new THREE.MeshStandardMaterial({ color: WP_BLUE, roughness: 0.35, metalness: 0.1 })
    );
    globeGroup.add(sphere);

    // Geodesic overlay for a subtle digital feel
    const wire = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.29, 2)),
      new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.16 })
    );
    globeGroup.add(wire);

    // Latitude rings
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 });
    const latRings: THREE.Mesh[] = [];
    [-0.62, 0, 0.62].forEach((y) => {
      const r = Math.sqrt(Math.max(0.05, 1.29 * 1.29 - y * y));
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.012, 8, 90), ringMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = y;
      latRings.push(ring);
      globeGroup.add(ring);
    });

    // ── "W" emblem floating on the front of the globe ──
    const emblem = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: makeWordmarkTexture(), transparent: true, depthTest: false })
    );
    emblem.scale.set(0.85, 0.85, 1);
    emblem.position.set(0, 0, 1.55);
    group.add(emblem);

    // ── Orbiting mini website panels ──
    const panelSpecs = [
      { accent: "#21759b", heading: 300 },
      { accent: "#0f766e", heading: 210 },
      { accent: "#b45309", heading: 260 },
    ];
    const panels: THREE.Mesh[] = [];
    panelSpecs.forEach((spec) => {
      const panel = new THREE.Mesh(
        new THREE.PlaneGeometry(1.05, 0.74),
        new THREE.MeshBasicMaterial({
          map: makeBrowserTexture(spec.accent, spec.heading),
          transparent: true,
          side: THREE.DoubleSide,
        })
      );
      panels.push(panel);
      group.add(panel);
    });

    // Wide orbit ring behind the globe
    const orbitRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.014, 8, 140),
      new THREE.MeshBasicMaterial({ color: WP_BLUE, transparent: true, opacity: 0.45 })
    );
    orbitRing.rotation.x = Math.PI / 2.55;
    group.add(orbitRing);

    // Particle field
    const particleCount = 300;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.6 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      particleGeo,
      new THREE.PointsMaterial({ color: WP_DARK, size: 0.035, transparent: true, opacity: 0.5 })
    );
    group.add(particles);

    scene.add(new THREE.AmbientLight(0xffffff, 1.5));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(3, 4, 5);
    scene.add(keyLight);
    const fillLight = new THREE.PointLight(0x38bdf8, 10);
    fillLight.position.set(-4, -2, 3);
    scene.add(fillLight);

    // Mouse parallax (lerped)
    let targetX = 0;
    let targetY = 0;
    const onMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    if (!reducedMotion) window.addEventListener("mousemove", onMouseMove, { passive: true });

    // Pause rendering when the hero is off-screen
    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(mount);

    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const placePanels = (t: number) => {
      panels.forEach((panel, i) => {
        const angle = t * (0.32 + i * 0.05) + (i * Math.PI * 2) / panels.length;
        const radius = 2.15;
        panel.position.set(Math.cos(angle) * radius, Math.sin(angle * 1.4 + i) * 0.42, Math.sin(angle) * radius);
        panel.lookAt(camera.position);
      });
    };
    placePanels(0);

    let raf = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      raf = requestAnimationFrame(animate);
      if (!isVisible) return;
      const t = clock.getElapsedTime();

      if (!reducedMotion) {
        globeGroup.rotation.y = t * 0.22;
        particles.rotation.y = t * 0.04;
        placePanels(t);
        emblem.position.y = Math.sin(t * 0.9) * 0.07;
        group.rotation.y += (targetX * 0.32 - group.rotation.y) * 0.04;
        group.rotation.x += (targetY * 0.22 - group.rotation.x) * 0.04;
      }
      group.position.y = Math.sin(reducedMotion ? 0 : t * 0.7) * 0.07;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      if (!reducedMotion) window.removeEventListener("mousemove", onMouseMove);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          const mat = obj.material as THREE.Material | THREE.Material[];
          const disposeMat = (m: THREE.Material) => {
            const withMap = m as THREE.MeshBasicMaterial | THREE.SpriteMaterial;
            withMap.map?.dispose();
            m.dispose();
          };
          if (Array.isArray(mat)) mat.forEach(disposeMat);
          else disposeMat(mat);
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0" aria-hidden="true" />;
}
