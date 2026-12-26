"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Interactive Three.js hero — a faceted crystal with orbiting
 * ring + particles that gently follows the mouse.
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
    camera.position.set(0, 0, 6.5);

    const group = new THREE.Group();
    scene.add(group);

    // Faceted crystal core
    const coreGeo = new THREE.IcosahedronGeometry(1.25, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x2545ff,
      flatShading: true,
      transparent: true,
      opacity: 0.22,
      roughness: 0.25,
      metalness: 0.15,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    group.add(core);

    const wireGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.25, 1));
    const wire = new THREE.LineSegments(
      wireGeo,
      new THREE.LineBasicMaterial({ color: 0x1e3cff, transparent: true, opacity: 0.5 })
    );
    group.add(wire);

    // Orbit ring
    const ringGeo = new THREE.TorusGeometry(2.05, 0.015, 8, 120);
    const ring = new THREE.Mesh(
      ringGeo,
      new THREE.MeshBasicMaterial({ color: 0x7c5cff, transparent: true, opacity: 0.75 })
    );
    ring.rotation.x = Math.PI / 2.6;
    group.add(ring);

    // Small orbiting satellites
    const satellites: THREE.Mesh[] = [];
    const satColors = [0x2545ff, 0x7c5cff, 0x00b8a9];
    for (let i = 0; i < 3; i++) {
      const sat = new THREE.Mesh(
        new THREE.SphereGeometry(0.09, 16, 16),
        new THREE.MeshStandardMaterial({ color: satColors[i], roughness: 0.3, metalness: 0.2 })
      );
      satellites.push(sat);
      group.add(sat);
    }

    // Particle field
    const particleCount = 320;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.4 + Math.random() * 2.2;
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
      new THREE.PointsMaterial({ color: 0x2545ff, size: 0.035, transparent: true, opacity: 0.55 })
    );
    group.add(particles);

    scene.add(new THREE.AmbientLight(0xffffff, 1.4));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(3, 4, 5);
    scene.add(keyLight);
    const fillLight = new THREE.PointLight(0x7c5cff, 12);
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

    let raf = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      raf = requestAnimationFrame(animate);
      if (!isVisible) return;
      const t = clock.getElapsedTime();

      if (!reducedMotion) {
        core.rotation.y = t * 0.22;
        core.rotation.x = t * 0.12;
        wire.rotation.copy(core.rotation);
        particles.rotation.y = t * 0.04;
        satellites.forEach((sat, i) => {
          const angle = t * (0.5 + i * 0.14) + (i * Math.PI * 2) / 3;
          sat.position.set(Math.cos(angle) * 2.05, Math.sin(angle * 1.3) * 0.55, Math.sin(angle) * 2.05);
        });
        group.rotation.y += (targetX * 0.35 - group.rotation.y) * 0.04;
        group.rotation.x += (targetY * 0.25 - group.rotation.x) * 0.04;
      }
      group.position.y = Math.sin(reducedMotion ? 0 : t * 0.7) * 0.08;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      if (!reducedMotion) window.removeEventListener("mousemove", onMouseMove);
      [coreGeo, wireGeo, ringGeo, particleGeo].forEach((g) => g.dispose());
      satellites.forEach((s) => s.geometry.dispose());
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments || obj instanceof THREE.Points) {
          const mat = obj.material as THREE.Material | THREE.Material[];
          if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
          else mat.dispose();
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0" aria-hidden="true" />;
}
