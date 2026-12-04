"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import * as THREE from "three";

export function Hero3DDeveloper() {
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

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 6.4);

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

    // Studio Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.95);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.1);
    keyLight.position.set(3.5, 4.5, 5);
    scene.add(keyLight);

    const rimCyan = new THREE.DirectionalLight(0x38bdf8, 2.2);
    rimCyan.position.set(-4, 2.5, -2.5);
    scene.add(rimCyan);

    const rimIndigo = new THREE.PointLight(0x818cf8, 1.8, 12);
    rimIndigo.position.set(3, -1.5, 2);
    scene.add(rimIndigo);

    const laptopGlow = new THREE.PointLight(0x38bdf8, 1.4, 5);
    laptopGlow.position.set(0, -0.45, 1.5);
    scene.add(laptopGlow);

    // Character Root
    const developer = new THREE.Group();
    scene.add(developer);

    // Materials
    const skinMat = new THREE.MeshPhysicalMaterial({
      color: 0xd99b72,
      roughness: 0.45,
      metalness: 0.02,
      clearcoat: 0.15,
    });

    const hairMat = new THREE.MeshStandardMaterial({
      color: 0x161821,
      roughness: 0.65,
      metalness: 0.1,
    });

    const hoodieMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.72,
      metalness: 0.08,
    });

    const accentMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.4,
      roughness: 0.2,
      metalness: 0.35,
    });

    const glassesFrameMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.25,
      metalness: 0.6,
    });

    const lensMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      roughness: 0.05,
      metalness: 0.1,
      transparent: true,
      opacity: 0.28,
      clearcoat: 1.0,
    });

    const eyeWhiteMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.2,
    });

    const pupilMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.1,
    });

    // Head Group (tracks cursor + nods)
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.78, 0);
    developer.add(headGroup);

    // Head
    const headGeo = new THREE.SphereGeometry(0.76, 40, 40);
    headGeo.scale(0.95, 1.06, 0.96);
    const head = new THREE.Mesh(headGeo, skinMat);
    headGroup.add(head);

    // Stylish Hair Cap + Front Tuft
    const hairCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.79, 36, 36, 0, Math.PI * 2, 0, Math.PI * 0.56),
      hairMat
    );
    hairCap.rotation.x = -0.22;
    hairCap.position.y = 0.06;
    headGroup.add(hairCap);

    const hairFront = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.24, 0.45, 12, 18),
      hairMat
    );
    hairFront.rotation.z = Math.PI * 0.44;
    hairFront.rotation.y = 0.25;
    hairFront.position.set(0.08, 0.62, 0.46);
    headGroup.add(hairFront);

    // Ears
    const earGeo = new THREE.SphereGeometry(0.15, 18, 18);
    earGeo.scale(0.55, 0.9, 0.7);
    const leftEar = new THREE.Mesh(earGeo, skinMat);
    leftEar.position.set(-0.74, -0.02, 0);
    const rightEar = new THREE.Mesh(earGeo, skinMat);
    rightEar.position.set(0.74, -0.02, 0);
    headGroup.add(leftEar, rightEar);

    // Eyes
    const eyeGroupL = new THREE.Group();
    eyeGroupL.position.set(-0.24, 0.06, 0.68);
    const eyeGroupR = new THREE.Group();
    eyeGroupR.position.set(0.24, 0.06, 0.68);

    const scleraGeo = new THREE.SphereGeometry(0.11, 20, 20);
    scleraGeo.scale(1, 1.1, 0.6);
    const pupilGeo = new THREE.SphereGeometry(0.058, 16, 16);

    const eyeL = new THREE.Mesh(scleraGeo, eyeWhiteMat);
    const pupilL = new THREE.Mesh(pupilGeo, pupilMat);
    pupilL.position.z = 0.055;
    eyeGroupL.add(eyeL, pupilL);

    const eyeR = new THREE.Mesh(scleraGeo, eyeWhiteMat);
    const pupilR = new THREE.Mesh(pupilGeo, pupilMat);
    pupilR.position.z = 0.055;
    eyeGroupR.add(eyeR, pupilR);
    headGroup.add(eyeGroupL, eyeGroupR);

    // Eyebrows
    const browGeo = new THREE.CapsuleGeometry(0.032, 0.16, 8, 12);
    browGeo.rotateZ(Math.PI / 2);
    const browL = new THREE.Mesh(browGeo, hairMat);
    browL.position.set(-0.24, 0.24, 0.7);
    browL.rotation.z = 0.08;
    const browR = new THREE.Mesh(browGeo, hairMat);
    browR.position.set(0.24, 0.24, 0.7);
    browR.rotation.z = -0.08;
    headGroup.add(browL, browR);

    // Nose & Friendly Smile
    const nose = new THREE.Mesh(
      new THREE.ConeGeometry(0.07, 0.16, 16),
      skinMat
    );
    nose.rotation.x = Math.PI * 0.4;
    nose.position.set(0, -0.06, 0.76);
    headGroup.add(nose);

    const smile = new THREE.Mesh(
      new THREE.TorusGeometry(0.14, 0.025, 12, 24, Math.PI * 0.75),
      new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.4 })
    );
    smile.rotation.z = Math.PI * 1.125;
    smile.position.set(0, -0.22, 0.69);
    headGroup.add(smile);

    // Modern Glasses
    const rimGeo = new THREE.TorusGeometry(0.18, 0.024, 14, 32);
    const glassRimL = new THREE.Mesh(rimGeo, glassesFrameMat);
    glassRimL.position.set(-0.25, 0.06, 0.77);
    const glassRimR = new THREE.Mesh(rimGeo, glassesFrameMat);
    glassRimR.position.set(0.25, 0.06, 0.77);

    const lensGeo = new THREE.CircleGeometry(0.17, 28);
    const lensL = new THREE.Mesh(lensGeo, lensMat);
    lensL.position.set(-0.25, 0.06, 0.77);
    const lensR = new THREE.Mesh(lensGeo, lensMat);
    lensR.position.set(0.25, 0.06, 0.77);

    const bridge = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 0.16, 12),
      glassesFrameMat
    );
    bridge.rotation.z = Math.PI / 2;
    bridge.position.set(0, 0.08, 0.78);
    headGroup.add(glassRimL, glassRimR, lensL, lensR, bridge);

    // Over-Ear Studio Headphones
    const band = new THREE.Mesh(
      new THREE.TorusGeometry(0.84, 0.055, 16, 44, Math.PI * 1.04),
      glassesFrameMat
    );
    band.position.y = 0.08;
    headGroup.add(band);

    const cupGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.13, 28);
    cupGeo.rotateZ(Math.PI / 2);
    const cupL = new THREE.Mesh(cupGeo, glassesFrameMat);
    cupL.position.set(-0.84, 0, 0);
    const cupR = new THREE.Mesh(cupGeo, glassesFrameMat);
    cupR.position.set(0.84, 0, 0);

    const cupRingGeo = new THREE.TorusGeometry(0.16, 0.022, 12, 28);
    cupRingGeo.rotateY(Math.PI / 2);
    const cupRingL = new THREE.Mesh(cupRingGeo, accentMat);
    cupRingL.position.set(-0.91, 0, 0);
    const cupRingR = new THREE.Mesh(cupRingGeo, accentMat);
    cupRingR.position.set(0.91, 0, 0);
    headGroup.add(cupL, cupR, cupRingL, cupRingR);

    // Neck & Hoodie Torso
    const neck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.22, 0.28, 20),
      skinMat
    );
    neck.position.set(0, 0.04, 0);
    developer.add(neck);

    const torso = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.58, 0.56, 20, 32),
      hoodieMat
    );
    torso.scale.set(1.12, 1, 0.78);
    torso.position.set(0, -0.68, -0.05);
    developer.add(torso);

    // Animated Left Arm (typing) & Right Arm (typing + wave gesture on click!)
    const leftArmGroup = new THREE.Group();
    leftArmGroup.position.set(-0.74, -0.35, 0.05);
    const armGeo = new THREE.CapsuleGeometry(0.14, 0.52, 14, 20);
    const leftArmMesh = new THREE.Mesh(armGeo, hoodieMat);
    leftArmMesh.position.set(0, -0.25, 0.18);
    leftArmMesh.rotation.x = -0.75;
    leftArmMesh.rotation.z = 0.22;
    const leftHand = new THREE.Mesh(new THREE.SphereGeometry(0.14, 20, 20), skinMat);
    leftHand.position.set(0.12, -0.45, 0.52);
    leftArmGroup.add(leftArmMesh, leftHand);
    developer.add(leftArmGroup);

    const rightArmGroup = new THREE.Group();
    rightArmGroup.position.set(0.74, -0.35, 0.05);
    const rightArmMesh = new THREE.Mesh(armGeo, hoodieMat);
    rightArmMesh.position.set(0, -0.25, 0.18);
    rightArmMesh.rotation.x = -0.75;
    rightArmMesh.rotation.z = -0.22;
    const rightHand = new THREE.Mesh(new THREE.SphereGeometry(0.14, 20, 20), skinMat);
    rightHand.position.set(-0.12, -0.45, 0.52);
    rightArmGroup.add(rightArmMesh, rightHand);
    developer.add(rightArmGroup);

    // Sleek Glowing Laptop in front
    const laptopGroup = new THREE.Group();
    laptopGroup.position.set(0, -0.95, 0.85);
    developer.add(laptopGroup);

    const laptopBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.18, 0.05, 0.72),
      new THREE.MeshStandardMaterial({
        color: 0x334155,
        metalness: 0.75,
        roughness: 0.25,
      })
    );
    laptopGroup.add(laptopBase);

    const laptopScreen = new THREE.Mesh(
      new THREE.BoxGeometry(1.16, 0.74, 0.04),
      new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        metalness: 0.6,
        roughness: 0.2,
      })
    );
    laptopScreen.position.set(0, 0.36, 0.36);
    laptopScreen.rotation.x = -0.28;
    laptopGroup.add(laptopScreen);

    const screenDisplay = new THREE.Mesh(
      new THREE.PlaneGeometry(1.06, 0.64),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.35 })
    );
    screenDisplay.position.set(0, 0.36, 0.338);
    screenDisplay.rotation.x = -0.28;
    screenDisplay.rotation.y = Math.PI;
    laptopGroup.add(screenDisplay);

    // Orbiting Liquid Glass Code Cubes
    const glassCubeMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      roughness: 0.1,
      metalness: 0.1,
      transmission: 0.65,
      thickness: 0.5,
      transparent: true,
      opacity: 0.85,
    });
    const cube1 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.24), glassCubeMat);
    cube1.position.set(1.55, 0.72, 0.2);
    const cube2 = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), accentMat);
    cube2.position.set(-1.5, 0.45, 0.3);
    scene.add(cube1, cube2);

    // Pointer & Wave Gesture State
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let waveTimer = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.tx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      pointer.ty = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
    };

    const handleClick = () => {
      waveTimer = 1.6;
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 440;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    container.addEventListener("click", handleClick);
    window.addEventListener("resize", handleResize);

    let rafId = 0;
    let lastTime = performance.now();
    const start = lastTime;

    const animate = (now: number) => {
      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;
      const t = prefersReducedMotion ? 0 : (now - start) * 0.001;

      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;

      // Subtle breathing & body lean toward pointer
      developer.position.y = Math.sin(t * 2.0) * 0.05;
      developer.rotation.y += (pointer.x * 0.18 - developer.rotation.y) * 0.06;

      // Head & pupils track cursor + friendly nod during wave
      const nodOffset = waveTimer > 0 ? Math.sin(waveTimer * 8) * 0.08 : 0;
      headGroup.rotation.y = THREE.MathUtils.clamp(pointer.x * 0.38, -0.45, 0.45);
      headGroup.rotation.x =
        THREE.MathUtils.clamp(-pointer.y * 0.25, -0.3, 0.3) + nodOffset;

      // Natural blinking
      const blinkCycle = t % 4.1;
      const eyeScaleY = blinkCycle > 3.95 ? 0.1 : 1;
      eyeGroupL.scale.y += (eyeScaleY - eyeGroupL.scale.y) * 0.4;
      eyeGroupR.scale.y += (eyeScaleY - eyeGroupR.scale.y) * 0.4;

      // Typing & Wave Gesture
      leftArmGroup.rotation.x = Math.sin(t * 9.5) * 0.08;
      if (waveTimer > 0) {
        waveTimer = Math.max(0, waveTimer - dt);
        rightArmGroup.rotation.x = THREE.MathUtils.lerp(
          rightArmGroup.rotation.x,
          -1.4,
          0.18
        );
        rightArmGroup.rotation.z =
          -0.65 + Math.sin(t * 14) * 0.35;
      } else {
        rightArmGroup.rotation.x = THREE.MathUtils.lerp(
          rightArmGroup.rotation.x,
          Math.cos(t * 9.5) * 0.08,
          0.15
        );
        rightArmGroup.rotation.z = THREE.MathUtils.lerp(
          rightArmGroup.rotation.z,
          0,
          0.15
        );
      }

      // Orbiting elements
      cube1.rotation.x = t * 0.6;
      cube1.rotation.y = t * 0.85;
      cube1.position.y = 0.72 + Math.sin(t * 1.7) * 0.12;

      cube2.rotation.y = t * 0.9;
      cube2.rotation.z = t * 0.5;
      cube2.position.y = 0.45 + Math.cos(t * 1.5) * 0.12;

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
      title="Move cursor to look · Click for a wave gesture!"
      className="h-[340px] w-full cursor-pointer select-none sm:h-[420px]"
    />
  );
}
