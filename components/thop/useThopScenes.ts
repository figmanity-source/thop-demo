"use client";

import { useEffect, useState, type RefObject } from "react";
import * as THREE from "three";

export type SceneRefs = {
  scene: RefObject<HTMLCanvasElement | null>;
  journey: RefObject<HTMLCanvasElement | null>;
  testOne: RefObject<HTMLCanvasElement | null>;
  testTwo: RefObject<HTMLCanvasElement | null>;
  testThree: RefObject<HTMLCanvasElement | null>;
  twin: RefObject<HTMLCanvasElement | null>;
  cell: RefObject<HTMLCanvasElement | null>;
  continuum: RefObject<HTMLCanvasElement | null>;
  centre: RefObject<HTMLCanvasElement | null>;
};

type SceneEnv = {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  mat: THREE.MeshPhysicalMaterial;
  group: THREE.Group;
  resize: () => void;
  dispose: () => void;
};

type ExtraKind = "testOne" | "testTwo" | "testThree" | "twin" | "cell" | "continuum" | "centre";

function disposeTree(root: THREE.Object3D) {
  const seen = new Set<THREE.BufferGeometry | THREE.Material>();
  root.traverse((object) => {
    const mesh = object as THREE.Mesh;
    if (mesh.geometry && !seen.has(mesh.geometry)) {
      seen.add(mesh.geometry);
      mesh.geometry.dispose();
    }
    const material = mesh.material;
    const materials = Array.isArray(material) ? material : material ? [material] : [];
    materials.forEach((item) => {
      if (seen.has(item)) return;
      seen.add(item);
      item.dispose();
    });
  });
}

function makeScene(canvas: HTMLCanvasElement, compact = false): SceneEnv {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: !compact,
    powerPreference: compact ? "default" : "high-performance",
    failIfMajorPerformanceCaveat: false,
  });
  canvas.addEventListener("webglcontextlost", (event) => event.preventDefault());
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, compact ? 1.25 : 1.75));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.65;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  camera.position.set(0, 0, 9);
  scene.add(new THREE.AmbientLight(0xffffff, 1.3));

  const key = new THREE.PointLight(0xffffff, 110);
  key.position.set(-4, 5, 5);
  scene.add(key);
  const warm = new THREE.PointLight(0xf3dcc0, 85);
  warm.position.set(5, -2, 4);
  scene.add(warm);
  const cool = new THREE.PointLight(0x8f9db2, 75);
  cool.position.set(0, 1, -4);
  scene.add(cool);

  const mat = new THREE.MeshPhysicalMaterial({
    color: 0xb6b8bc,
    metalness: 1,
    roughness: 0.16,
    clearcoat: 1,
    clearcoatRoughness: 0.12,
    side: THREE.DoubleSide,
  });
  const group = new THREE.Group();
  scene.add(group);

  let drawnWidth = 0;
  let drawnHeight = 0;
  let drawnRatio = 0;
  const resize = () => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, compact ? 1.25 : 1.75);
    if (width === 0 || height === 0 || (width === drawnWidth && height === drawnHeight && ratio === drawnRatio)) return;
    drawnWidth = width;
    drawnHeight = height;
    drawnRatio = ratio;
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);

  return {
    renderer,
    scene,
    camera,
    mat,
    group,
    resize,
    dispose() {
      observer.disconnect();
      disposeTree(scene);
      renderer.dispose();
    },
  };
}

export function useThopScenes(refs: SceneRefs) {
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState<"exit" | "enter">("enter");
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const environments: SceneEnv[] = [];
    let frame = 0;
    let copyTimer = 0;
    let current = -1;
    let progress = 0;
    let visualProgress = 0;
    let mouseX = 0;
    let mouseY = 0;

    const heroCanvas = refs.scene.current;
    const journeyCanvas = refs.journey.current;
    let hero: SceneEnv | null = null;
    let journey: SceneEnv | null = null;

    const compact = window.innerWidth < 900;
    try {
      if (heroCanvas) {
        hero = makeScene(heroCanvas, compact);
        const knot = new THREE.Mesh(
          new THREE.TorusKnotGeometry(1.58, 0.44, compact ? 96 : 240, compact ? 12 : 28, 2, 3),
          hero.mat,
        );
        const ring = new THREE.Mesh(new THREE.TorusGeometry(2.38, 0.017, 8, compact ? 80 : 160), hero.mat);
        ring.rotation.set(0.5, 0.5, 0.2);
        hero.group.add(knot, ring);
        environments.push(hero);
      }
      if (journeyCanvas) {
        journey = makeScene(journeyCanvas, compact);
        environments.push(journey);
      }
    } catch (error) {
      console.error(error);
      setStatus("3D unavailable. Text content still works.");
    }

    const stageGroups: Array<{ group: THREE.Group; material: THREE.MeshPhysicalMaterial }> = [];
    if (journey) {
      for (let stage = 0; stage < 5; stage += 1) {
        const group = new THREE.Group();
        const material = journey.mat.clone();
        material.transparent = true;
        material.opacity = 0;
        material.depthWrite = false;
        const add = (geometry: THREE.BufferGeometry, x = 0, y = 0, z = 0) => {
          const mesh = new THREE.Mesh(geometry, material);
          mesh.position.set(x, y, z);
          group.add(mesh);
          return mesh;
        };
        if (stage === 0) add(new THREE.IcosahedronGeometry(1.65, 5));
        else if (stage === 1) {
          add(new THREE.IcosahedronGeometry(1.3, 4));
          for (let i = 0; i < 3; i += 1) {
            const orbit = add(new THREE.TorusGeometry(2.05 + i * 0.2, 0.025, 8, 128));
            orbit.rotation.set(i * 0.9, 0.4 + i * 0.7, i * 0.35);
          }
        } else if (stage === 2) add(new THREE.TorusKnotGeometry(1.38, 0.32, 240, 28, 3, 5));
        else if (stage === 3) {
          for (let i = 0; i < 9; i += 1) {
            const angle = i * 2.399;
            const radius = Math.sqrt(i) * 0.75;
            add(new THREE.IcosahedronGeometry(0.45 + (i % 3) * 0.08, 3), Math.cos(angle) * radius, Math.sin(angle) * radius, Math.sin(i) * 0.55);
          }
        } else {
          for (let i = 0; i < 5; i += 1) {
            const orbit = add(new THREE.TorusGeometry(0.75 + i * 0.35, 0.06, 12, 144));
            orbit.rotation.set(0.55 + i * 0.19, 0.2 + i * 0.22, 0.2);
          }
        }
        journey.group.add(group);
        stageGroups.push({ group, material });
      }
    }

    const extras: Array<{ env: SceneEnv; kind: ExtraKind; canvas: HTMLCanvasElement }> = [];
    const visible = new Set<HTMLCanvasElement>();

    const addExtra = (canvas: HTMLCanvasElement | null, kind: ExtraKind) => {
      if (!canvas) return;
      try {
        const env = makeScene(canvas, window.innerWidth < 900);
        environments.push(env);
        const chrome = env.mat;
        const darkMetal = new THREE.MeshPhysicalMaterial({ color: 0x777a80, metalness: 1, roughness: 0.23, clearcoat: 1 });
        const glass = new THREE.MeshPhysicalMaterial({
          color: 0xc3c6ca,
          metalness: 0.65,
          roughness: 0.11,
          transmission: 0.13,
          transparent: true,
          opacity: 0.86,
        });
        const mesh = (geometry: THREE.BufferGeometry, material: THREE.Material = chrome, x = 0, y = 0, z = 0) => {
          const object = new THREE.Mesh(geometry, material);
          object.position.set(x, y, z);
          env.group.add(object);
          return object;
        };
        const orbit = (radius = 0.9, tube = 0.018, rx = 0.5, ry = 0.3) => {
          const object = mesh(new THREE.TorusGeometry(radius, tube, 12, 160));
          object.rotation.set(rx, ry, 0.3);
          return object;
        };

        if (kind === "testOne") {
          mesh(new THREE.IcosahedronGeometry(1.28, 5), glass);
          for (let i = 0; i < 3; i += 1) orbit(1.7 + i * 0.2, 0.016, i * 0.6, i * 0.7);
        } else if (kind === "testTwo") {
          for (let i = 0; i < 10; i += 1) {
            const angle = i * 2.399;
            const radius = Math.sqrt(i) * 0.55;
            mesh(
              new THREE.IcosahedronGeometry(0.29 + (i % 3) * 0.08, 3),
              i % 3 ? chrome : darkMetal,
              Math.cos(angle) * radius,
              Math.sin(angle) * radius,
              Math.cos(i) * 0.4,
            );
          }
          for (let i = 0; i < 3; i += 1) orbit(1.6 + i * 0.15, 0.012, i * 0.8, i * 0.2);
        } else if (kind === "testThree") {
          for (let i = 0; i < 35; i += 1) {
            const angle = i * 0.43;
            const y = (i - 17) * 0.12;
            mesh(new THREE.SphereGeometry(0.09, 12, 12), chrome, Math.sin(angle) * 0.8, y, Math.cos(angle) * 0.8);
            mesh(new THREE.SphereGeometry(0.09, 12, 12), glass, -Math.sin(angle) * 0.8, y, -Math.cos(angle) * 0.8);
            if (i % 3 === 0) {
              const rod = mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.6, 8), darkMetal, 0, y, 0);
              rod.rotation.y = angle;
              rod.rotation.z = Math.PI / 2;
            }
          }
        } else if (kind === "twin") {
          const core = mesh(new THREE.IcosahedronGeometry(0.98, 5), glass);
          core.rotation.set(0.4, 0.2, 0.3);
          const wire = new THREE.LineSegments(
            new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.01, 2)),
            new THREE.LineBasicMaterial({ color: 0xc5c8cc, transparent: true, opacity: 0.48 }),
          );
          env.group.add(wire);
          for (let i = 0; i < 6; i += 1) {
            const hoop = mesh(new THREE.TorusGeometry(1.36 + i * 0.17, 0.019 + (i % 2) * 0.009, 12, 200), i % 2 ? chrome : darkMetal);
            hoop.rotation.set(0.22 + i * 0.46, 0.5 + i * 0.35, 0.12 + i * 0.27);
          }
          for (let i = 0; i < 24; i += 1) {
            const angle = i * 2.39996;
            const y = 1 - (i + 0.5) / 12;
            const radius = Math.sqrt(Math.max(0, 1 - y * y));
            mesh(new THREE.IcosahedronGeometry(i % 5 === 0 ? 0.105 : 0.047, 2), i % 5 === 0 ? chrome : glass, Math.cos(angle) * radius * 2.25, y * 2.25, Math.sin(angle) * radius * 2.25);
          }
          const equator = mesh(new THREE.TorusGeometry(2.02, 0.012, 8, 180), chrome);
          equator.rotation.x = Math.PI * 0.5;
        } else if (kind === "cell") {
          for (let i = 0; i < 14; i += 1) {
            const angle = i * 2.399;
            const radius = Math.sqrt(i) * 0.58;
            mesh(new THREE.IcosahedronGeometry(0.3 + (i % 4) * 0.08, 4), i % 3 ? chrome : glass, Math.cos(angle) * radius, Math.sin(angle) * radius, Math.sin(i * 2) * 0.5);
          }
          for (let i = 0; i < 4; i += 1) orbit(1.65 + i * 0.16, 0.015, i * 0.5, i * 0.6);
        } else if (kind === "continuum") {
          for (let i = 0; i < 5; i += 1) {
            const object = orbit(0.7 + i * 0.31, 0.07, 0.35 + i * 0.24, 0.15 + i * 0.28);
            object.position.x = Math.sin(i) * 0.12;
          }
        } else if (kind === "centre") {
          for (let i = 0; i < 8; i += 1) {
            const object = mesh(new THREE.TorusGeometry(1.05 + i * 0.21, 0.055, 16, 128), i % 2 ? darkMetal : chrome);
            object.rotation.set(0.18 + i * 0.1, 0.6 + i * 0.16, 0.4);
            object.position.z = -i * 0.18;
          }
          mesh(new THREE.IcosahedronGeometry(0.75, 3), glass);
        }
        extras.push({ env, kind, canvas });
      } catch (error) {
        console.warn("Section 3D fallback:", kind, error);
      }
    };

    const queued = new Map<HTMLCanvasElement, ExtraKind>();
    const mounted = new Set<HTMLCanvasElement>();
    const releaseExtra = (canvas: HTMLCanvasElement) => {
      const index = extras.findIndex((item) => item.canvas === canvas);
      if (index < 0) return;
      const [item] = extras.splice(index, 1);
      const envIndex = environments.indexOf(item.env);
      if (envIndex >= 0) environments.splice(envIndex, 1);
      item.env.dispose();
      mounted.delete(canvas);
    };
    const ensureExtra = (canvas: HTMLCanvasElement) => {
      if (mounted.has(canvas)) return;
      const kind = queued.get(canvas);
      if (!kind) return;
      while (mounted.size >= 2) {
        const victim = extras.find((item) => item.canvas !== canvas && !visible.has(item.canvas));
        if (!victim) break;
        releaseExtra(victim.canvas);
      }
      if (mounted.size >= 2) return;
      const before = extras.length;
      addExtra(canvas, kind);
      if (extras.length > before) mounted.add(canvas);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const canvas = entry.target as HTMLCanvasElement;
          if (entry.isIntersecting) {
            visible.add(canvas);
            ensureExtra(canvas);
          } else visible.delete(canvas);
        });
      },
      { rootMargin: "240px" },
    );
    (
      [
        [refs.testOne.current, "testOne"],
        [refs.testTwo.current, "testTwo"],
        [refs.testThree.current, "testThree"],
        [refs.twin.current, "twin"],
        [refs.cell.current, "cell"],
        [refs.continuum.current, "continuum"],
        [refs.centre.current, "centre"],
      ] as const
    ).forEach(([canvas, kind]) => {
      if (!canvas) return;
      queued.set(canvas, kind);
      observer.observe(canvas);
    });

    const updateJourney = () => {
      const element = document.getElementById("scrollJourney");
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const range = Math.max(1, element.offsetHeight - window.innerHeight);
      progress = Math.max(0, Math.min(1, -rect.top / range));
      const index = Math.min(4, Math.floor(progress * 5));
      if (index === current) return;
      const first = current < 0;
      current = index;
      window.clearTimeout(copyTimer);
      if (first || reduced) {
        setStep(index);
        setPhase("enter");
        return;
      }
      setPhase("exit");
      copyTimer = window.setTimeout(() => {
        setStep(index);
        setPhase("enter");
      }, 170);
    };

    const onPointer = (event: PointerEvent) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 0.3;
      mouseY = (event.clientY / window.innerHeight - 0.5) * 0.3;
    };

    const render = (time: number) => {
      const t = time * 0.001;
      const mobile = window.innerWidth < 900;
      if (hero && !hero.renderer.getContext().isContextLost()) {
        if (mobile) {
          const aspect = window.innerWidth / Math.max(1, window.innerHeight);
          const visibleWidth = 2 * Math.tan((36 * Math.PI) / 360) * 9 * aspect;
          const scale = Math.min(0.9, Math.max(0.4, (visibleWidth * 0.72) / 4.76));
          hero.group.position.set(0, 0.08, 0);
          hero.group.scale.setScalar(scale);
        } else {
          hero.group.position.set(2.5, 0, 0);
          hero.group.scale.setScalar(1.1);
        }
        hero.group.rotation.y = reduced ? 0.25 : t * 0.12 + mouseX * 0.4;
        hero.group.rotation.x = reduced ? 0.1 : Math.sin(t * 0.15) * 0.12 - mouseY * 0.4;
        hero.resize();
        hero.renderer.render(hero.scene, hero.camera);
      }
      if (journey && !journey.renderer.getContext().isContextLost()) {
        const narrow = window.innerWidth < 700;
        journey.group.position.x = narrow ? 1.7 : window.innerWidth < 900 ? 2.1 : 2.45;
        journey.group.position.y = narrow ? -0.55 : 0;
        journey.group.scale.setScalar(narrow ? 0.58 : window.innerWidth < 900 ? 0.82 : 1);
        visualProgress += (progress - visualProgress) * (reduced ? 1 : 0.085);
        journey.group.rotation.y = reduced ? 0.2 : visualProgress * Math.PI * 2 + t * 0.14;
        journey.group.rotation.x = reduced ? 0.2 : 0.25 + visualProgress * 0.6;
        const phaseValue = Math.min(4, visualProgress * 5);
        stageGroups.forEach((item, index) => {
          const distance = Math.abs(phaseValue - (index + 0.5));
          const weight = Math.max(0, Math.min(1, (0.72 - distance) / 0.23));
          item.material.opacity += (weight - item.material.opacity) * (reduced ? 1 : 0.12);
          const targetScale = 0.87 + 0.13 * weight;
          const nextScale = item.group.scale.x + (targetScale - item.group.scale.x) * 0.1;
          item.group.scale.setScalar(nextScale);
          item.group.rotation.y += reduced ? 0 : 0.0015 * (index % 2 ? 1 : -1);
          item.group.visible = item.material.opacity > 0.004;
        });
        journey.resize();
        journey.renderer.render(journey.scene, journey.camera);
      }
      extras.forEach((item) => {
        if (!visible.has(item.canvas) || item.env.renderer.getContext().isContextLost()) return;
        const env = item.env;
        const rect = item.canvas.getBoundingClientRect();
        const scrollPhase = (window.innerHeight / 2 - (rect.top + rect.height / 2)) / Math.max(1, window.innerHeight);
        env.group.rotation.y = reduced ? 0.25 : t * 0.13 + scrollPhase * 0.9 + mouseX * 0.4;
        env.group.rotation.x = reduced ? 0.15 : Math.sin(t * 0.17) * 0.17 + scrollPhase * 0.25;
        env.group.position.y = Math.sin(t * 0.35) * 0.12;
        const narrow = window.innerWidth < 700;
        if (item.kind === "centre") env.group.scale.setScalar(narrow ? 0.7 : 1.15);
        else if (item.kind.startsWith("test")) env.group.scale.setScalar(narrow ? 0.6 : 0.77);
        else env.group.scale.setScalar(narrow ? 0.76 : 1.08);
        env.resize();
        env.renderer.render(env.scene, env.camera);
      });
      frame = window.requestAnimationFrame(render);
    };

    updateJourney();
    window.addEventListener("scroll", updateJourney, { passive: true });
    window.addEventListener("resize", updateJourney, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    frame = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(copyTimer);
      window.removeEventListener("scroll", updateJourney);
      window.removeEventListener("resize", updateJourney);
      window.removeEventListener("pointermove", onPointer);
      observer.disconnect();
      environments.forEach((env) => env.dispose());
    };
  }, [refs]);

  return { step, phase, status };
}
