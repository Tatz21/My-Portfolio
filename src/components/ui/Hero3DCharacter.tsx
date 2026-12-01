"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import * as THREE from "three";

export function Hero3DCharacter() {
  const mountRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const isDarkRef = useRef(true);

  useEffect(() => {
    isDarkRef.current = resolvedTheme !== "light";
  }, [resolvedTheme]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 6.2);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Studio 3-point lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0x7dd3fc, 2.2);
    keyLight.position.set(3.5, 4.5, 4.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x818cf8, 2.0);
    rimLight.position.set(-4, 2.5, -3);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0x34d399, 1.4, 12);
    fillLight.position.set(0, -2.5, 3.2);
    scene.add(fillLight);

    // Character Root
    const character = new THREE.Group();
    scene.add(character);

    // Materials
    const shellMat = new THREE.MeshPhysicalMaterial({
      color: 0xe2e8f0,
      roughness: 0.22,
      metalness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
    });

    const accentMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.45,
      roughness: 0.2,
      metalness: 0.35,
      clearcoat: 0.8,
    });

    const indigoMat = new THREE.MeshPhysicalMaterial({
      color: 0x6366f1,
      emissive: 0x3730a3,
      emissiveIntensity: 0.35,
      roughness: 0.25,
      metalness: 0.4,
    });

    const visorMat = new THREE.MeshPhysicalMaterial({
      color: 0x060b16,
      roughness: 0.08,
      metalness: 0.45,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    });

    const eyeMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 2.2,
      roughness: 0.1,
    });

    // Head Group (tracks cursor)
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.65, 0);
    character.add(headGroup);

    // Main rounded head
    const headGeo = new THREE.SphereGeometry(0.92, 48, 48);
    headGeo.scale(1.06, 0.96, 0.98);
    const headMesh = new THREE.Mesh(headGeo, shellMat);
    headGroup.add(headMesh);

    // Glossy Visor
    const visorGeo = new THREE.SphereGeometry(
      0.86,
      40,
      32,
      -Math.PI * 0.36,
      Math.PI * 0.72,
      Math.PI * 0.28,
      Math.PI * 0.42
    );
    visorGeo.rotateY(Math.PI * 0.5);
    const visorMesh = new THREE.Mesh(visorGeo, visorMat);
    visorMesh.position.set(0, 0.02, 0.14);
    headGroup.add(visorMesh);

    // Expressive Glowing Eyes
    const eyeGeo = new THREE.CapsuleGeometry(0.085, 0.14, 12, 16);
    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(-0.27, 0.04, 0.92);
    const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    rightEye.position.set(0.27, 0.04, 0.92);
    headGroup.add(leftEye, rightEye);

    // Designer Headphones
    const bandGeo = new THREE.TorusGeometry(0.99, 0.075, 20, 48, Math.PI * 1.06);
    const bandMesh = new THREE.Mesh(bandGeo, indigoMat);
    bandMesh.rotation.z = -Math.PI * 0.03;
    bandMesh.position.y = 0.08;
    headGroup.add(bandMesh);

    const cupGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.16, 32);
    cupGeo.rotateZ(Math.PI / 2);
    const leftCup = new THREE.Mesh(cupGeo, visorMat);
    leftCup.position.set(-1.01, -0.02, 0);
    const rightCup = new THREE.Mesh(cupGeo, visorMat);
    rightCup.position.set(1.01, -0.02, 0);
    headGroup.add(leftCup, rightCup);

    const ringGeo = new THREE.TorusGeometry(0.22, 0.028, 16, 36);
    ringGeo.rotateY(Math.PI / 2);
    const leftRing = new THREE.Mesh(ringGeo, accentMat);
    leftRing.position.set(-1.1, -0.02, 0);
    const rightRing = new THREE.Mesh(ringGeo, accentMat);
    rightRing.position.set(1.1, -0.02, 0);
    headGroup.add(leftRing, rightRing);

    // Antenna / Stylus Crest
    const stemGeo = new THREE.CylinderGeometry(0.025, 0.035, 0.28, 16);
    const stem = new THREE.Mesh(stemGeo, indigoMat);
    stem.position.set(0, 1.06, -0.08);
    const orbTip = new THREE.Mesh(new THREE.SphereGeometry(0.08, 20, 20), accentMat);
    orbTip.position.set(0, 1.24, -0.08);
    headGroup.add(stem, orbTip);

    // Rounded Torso
    const torsoGeo = new THREE.CapsuleGeometry(0.56, 0.52, 20, 32);
    const torsoMesh = new THREE.Mesh(torsoGeo, indigoMat);
    torsoMesh.position.set(0, -0.82, 0);
    character.add(torsoMesh);

    // Collar / Chest Core
    const coreGeo = new THREE.OctahedronGeometry(0.18, 0);
    const chestCore = new THREE.Mesh(coreGeo, accentMat);
    chestCore.position.set(0, -0.62, 0.56);
    character.add(chestCore);

    // Floating Hands
    const handGeo = new THREE.SphereGeometry(0.18, 24, 24);
    const leftHand = new THREE.Mesh(handGeo, shellMat);
    leftHand.position.set(-0.92, -0.78, 0.28);
    const rightHand = new THREE.Mesh(handGeo, shellMat);
    rightHand.position.set(0.95, -0.65, 0.42);
    character.add(leftHand, rightHand);

    // Orbiting Designer Primitives
    const orbitGroup = new THREE.Group();
    scene.add(orbitGroup);

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      roughness: 0.1,
      metalness: 0.1,
      transmission: 0.65,
      thickness: 0.6,
      transparent: true,
      opacity: 0.82,
    });

    const floatingCube = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.28, 0.28),
      glassMat
    );
    floatingCube.position.set(1.55, 0.55, 0.4);

    const floatingTorus = new THREE.Mesh(
      new THREE.TorusGeometry(0.2, 0.055, 16, 36),
      accentMat
    );
    floatingTorus.position.set(-1.55, 0.25, 0.35);

    const haloRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.65, 0.015, 12, 80),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.28,
      })
    );
    haloRing.rotation.x = Math.PI * 0.42;
    haloRing.rotation.y = -0.18;
    haloRing.position.y = -0.15;

    orbitGroup.add(floatingCube, floatingTorus, haloRing);

    // Pointer & Click State
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let spinBoost = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.tx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      pointer.ty = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
    };

    const handleClick = () => {
      spinBoost = Math.PI * 2;
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    container.addEventListener("click", handleClick);
    window.addEventListener("resize", handleResize);

    let rafId = 0;
    const start = performance.now();

    const animate = (now: number) => {
      const t = prefersReducedMotion ? 0 : (now - start) * 0.001;

      pointer.x += (pointer.tx - pointer.x) * 0.07;
      pointer.y += (pointer.ty - pointer.y) * 0.07;

      // Adapt shell contrast slightly between dark & light themes
      shellMat.color.setHex(isDarkRef.current ? 0xe2e8f0 : 0xffffff);

      // Levitation
      character.position.y = Math.sin(t * 1.8) * 0.1;

      // Spin boost decay on click
      if (spinBoost > 0.01) {
        const step = spinBoost * 0.12;
        character.rotation.y += step;
        spinBoost -= step;
      } else {
        character.rotation.y += (pointer.x * 0.22 - character.rotation.y) * 0.06;
      }

      // Head & eyes look at pointer
      headGroup.rotation.y = THREE.MathUtils.clamp(pointer.x * 0.42, -0.5, 0.5);
      headGroup.rotation.x = THREE.MathUtils.clamp(-pointer.y * 0.28, -0.35, 0.35);

      // Occasional blink
      const blinkCycle = t % 4.2;
      const eyeScaleY = blinkCycle > 4.05 ? 0.12 : 1;
      leftEye.scale.y += (eyeScaleY - leftEye.scale.y) * 0.35;
      rightEye.scale.y += (eyeScaleY - rightEye.scale.y) * 0.35;

      // Floating hands & chest core
      leftHand.position.y = -0.78 + Math.sin(t * 2.1 + 1.0) * 0.08;
      rightHand.position.y = -0.65 + Math.sin(t * 2.1 + 2.2) * 0.09;
      chestCore.rotation.y = t * 1.1;
      chestCore.rotation.x = t * 0.6;

      // Orbiting designer primitives
      floatingCube.rotation.x = t * 0.7;
      floatingCube.rotation.y = t * 0.9;
      floatingCube.position.y = 0.55 + Math.sin(t * 1.6) * 0.14;

      floatingTorus.rotation.x = t * 0.8;
      floatingTorus.rotation.z = t * 0.5;
      floatingTorus.position.y = 0.25 + Math.cos(t * 1.5) * 0.14;

      haloRing.rotation.z = t * 0.25;

      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(animate);
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("click", handleClick);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      title="Move cursor or click to interact"
      className="h-[340px] w-full cursor-pointer select-none sm:h-[420px]"
    />
  );
}
