"use client";

import { useEffect, useState, type RefObject } from "react";
import * as THREE from "three";
import { makeChapterSculpture, type ChapterSculpture } from "./chapterSculptures";
import type { ChapterProgress } from "./useCinematicChapters";
import { createContinuumInfographic } from "./continuumInfographic";
import { createThopInfographic } from "./thopInfographicMotion";
import { createHealthspanCapsule } from "./healthspan/healthspanCapsule";
import { HERO_COPY_SWAP, type Variant } from "./types";

export type HeroSceneControl = {
  index: number;
  targetIndex: number;
  progress: number;
  rotation: number;
  storyVisible: boolean;
};

export type SceneRefs = {
  scene: RefObject<HTMLCanvasElement | null>;
  healthspanPill: RefObject<HTMLCanvasElement | null>;
  journey: RefObject<HTMLCanvasElement | null>;
  testOne: RefObject<HTMLCanvasElement | null>;
  testTwo: RefObject<HTMLCanvasElement | null>;
  testThree: RefObject<HTMLCanvasElement | null>;
  twin: RefObject<HTMLCanvasElement | null>;
  cell: RefObject<HTMLCanvasElement | null>;
  continuum: RefObject<HTMLCanvasElement | null>;
  centre: RefObject<HTMLCanvasElement | null>;
  opening: RefObject<HTMLCanvasElement | null>;
  assessment: RefObject<HTMLCanvasElement | null>;
  preparation: RefObject<HTMLCanvasElement | null>;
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

type ExtraKind = ChapterSculpture | "testOne" | "testTwo" | "testThree" | "twin" | "cell" | "continuum" | "healthspan";

const HUMAN_TILT = .035;
const HUMAN_FRONT_ANGLE = THREE.MathUtils.degToRad(36);
const FULL_TURN = 2 * Math.PI;
const CAMERA_FRAME_MARGIN = .94;

function studioEnvironment(renderer: THREE.WebGLRenderer, theme: Variant) {
  const light = theme === "light";
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new THREE.Scene();
  room.add(new THREE.AmbientLight(light ? 0xf7f7f5 : 0xe8e8ea, light ? 0.35 : 0.18));
  const shell = new THREE.Mesh(
    new THREE.BoxGeometry(18, 18, 18),
    new THREE.MeshStandardMaterial({ color: light ? 0xd5d7da : 0x141416, roughness: 0.72, metalness: 0.35, side: THREE.BackSide }),
  );
  room.add(shell);
  const panel = (color: number, position: [number, number, number], scale: [number, number, number], intensity: number) => {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: intensity,
        roughness: 0.45,
        metalness: 0.2,
        side: THREE.DoubleSide,
      }),
    );
    mesh.position.set(...position);
    mesh.scale.set(...scale);
    mesh.lookAt(0, 0, 0);
    room.add(mesh);
  };
  panel(light ? 0xf7f7f5 : 0xffffff, [-4.5, 4.2, 4], [8, 7, 1], light ? 0.55 : 6.4);
  panel(light ? 0x111214 : 0xd5d7da, [5.2, 0.6, 3.2], [4, 9, 1], light ? 0.05 : 2.4);
  panel(light ? 0x2a2c30 : 0xf5f5f5, [0.4, 2.4, -5.4], [10, 4, 1], light ? 0.08 : 3.2);
  const target = pmrem.fromScene(room, 0.04);
  room.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose();
      const material = obj.material;
      if (Array.isArray(material)) material.forEach((item) => item.dispose());
      else material.dispose();
    }
  });
  pmrem.dispose();
  return target;
}

function disposeTree(root: THREE.Object3D) {
  const seen = new Set<THREE.BufferGeometry | THREE.Material>();
  root.traverse((object) => {
    if (object instanceof THREE.InstancedMesh) object.dispose();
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

function makeScene(canvas: HTMLCanvasElement, compact = false, theme: Variant = "dark"): SceneEnv {
  const light = theme === "light";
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
  renderer.toneMappingExposure = light ? 0.98 : 1.28;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  camera.position.set(0, 0, 9);
  scene.add(new THREE.AmbientLight(light ? 0xf7f7f5 : 0xe8e8ea, light ? 0.7 : 0.42));

  const key = new THREE.PointLight(0xffffff, light ? 64 : 140);
  key.position.set(-4, 5, 5);
  scene.add(key);
  const fill = new THREE.PointLight(light ? 0xd5d7da : 0xc5c7ca, light ? 34 : 46);
  fill.position.set(5, -2, 4);
  scene.add(fill);
  const rim = new THREE.PointLight(light ? 0x2c2e32 : 0x92969b, light ? 22 : 18);
  rim.position.set(0, 1, -4);
  scene.add(rim);

  const mat = new THREE.MeshPhysicalMaterial({
    color: light ? 0x3e4248 : 0xe4e6e8,
    metalness: 1,
    roughness: light ? 0.22 : 0.08,
    clearcoat: 0.45,
    clearcoatRoughness: 0.08,
    envMapIntensity: light ? 0.42 : 1.65,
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

export function useThopScenes(
  refs: SceneRefs,
  theme: Variant,
  heroControl?: RefObject<HeroSceneControl>,
  humanStory = false,
  healthspanProgress?: RefObject<number>,
  chapterProgress?: RefObject<ChapterProgress>,
) {
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState<"exit" | "enter">("enter");
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reduced = motion.matches;
    const environments: SceneEnv[] = [];
    let frame = 0;
    let copyTimer = 0;
    let current = -1;
    let progress = 0;
    let visualProgress = 0;
    let mouseX = 0;
    let mouseY = 0;
    let heroEnv: THREE.WebGLRenderTarget | null = null;

    const heroCanvas = refs.scene.current;
    const mainHomepage = Boolean(healthspanProgress);
    const storyFigure = mainHomepage ? heroCanvas?.parentElement : undefined;
    let pointerYaw = 0;
    let storyYaw = 0;
    let drag: { id: number; x: number; y: number; yaw: number; width: number; horizontal: boolean } | undefined;
    const onStoryPointerDown = (event: PointerEvent) => {
      if (!storyFigure || !event.isPrimary || event.button !== 0 || motion.matches || turnProgress < 1) return;
      if (event.pointerType !== "mouse" && event.pointerType !== "touch") return;
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY, yaw: storyYaw, width: storyFigure.clientWidth, horizontal: false };
      storyFigure.setPointerCapture(event.pointerId);
    };
    const onStoryPointerMove = (event: PointerEvent) => {
      if (!drag || drag.id !== event.pointerId || !drag.width) return;
      const dx = event.clientX - drag.x;
      if (!drag.horizontal) {
        if (Math.abs(dx) < 6 || Math.abs(dx) <= Math.abs(event.clientY - drag.y)) return;
        drag.horizontal = true;
        storyFigure?.setAttribute("data-dragging", "");
      }
      pointerYaw = drag.yaw - dx / drag.width * FULL_TURN;
    };
    const endStoryDrag = (event?: PointerEvent) => {
      if (!drag || (event && drag.id !== event.pointerId)) return;
      const { id } = drag;
      drag = undefined;
      storyFigure?.removeAttribute("data-dragging");
      if (storyFigure?.hasPointerCapture(id)) storyFigure.releasePointerCapture(id);
    };
    const resetStoryPointer = () => {
      endStoryDrag();
      pointerYaw = 0;
      storyYaw = 0;
    };
    const pillCanvas = refs.healthspanPill.current;
    let pillEnvironment: THREE.WebGLRenderTarget | undefined;
    let pillEntrance = 0;
    let renderPill: ReturnType<typeof createHealthspanCapsule> | undefined;
    let stillFrameSize = "";
    const pillSection = pillCanvas?.closest("#healthspan");
    const pillGrid = pillSection?.querySelector<SVGGElement>(".healthspan-grid-rings");
    let pillPointerX = 0;
    let pillPointerY = 0;
    const onPillPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || window.innerWidth <= 980 || !pillSection) return;
      const rect = pillSection.getBoundingClientRect();
      pillPointerX = THREE.MathUtils.clamp((event.clientX - rect.left) / rect.width * 2 - 1, -1, 1);
      pillPointerY = THREE.MathUtils.clamp((event.clientY - rect.top) / rect.height * 2 - 1, -1, 1);
    };
    const onPillPointerLeave = () => { pillPointerX = pillPointerY = 0; };
    const infographicRoot = heroCanvas?.parentElement?.querySelector<HTMLElement>(".continuum-infographic");
    const thopInfographicRoot = storyFigure?.querySelector<SVGSVGElement>(".thop-infographic");
    let infographic: ReturnType<typeof createContinuumInfographic> | undefined;
    let thopInfographic: ReturnType<typeof createThopInfographic> | undefined;
    const journeyCanvas = refs.journey.current;
    let hero: SceneEnv | null = null;
    let journey: SceneEnv | null = null;
    const heroStages: Array<{ group: THREE.Group; material: THREE.MeshPhysicalMaterial }> = [];
    let disposed = false;
    const heroSpacer = heroCanvas?.closest<HTMLElement>(".hero-scroll");
    let previousFrame = 0;
    let wheelRotation = 0;
    let displayedStage = 0;
    let turningStage = 0;
    let turnProgress = 1;
    let turnStart = 0;
    let turnAngle = 0;
    let humanRadius = 1.86;
    let humanHalfHeight = 1.83;
    let humanVerticalSupport = 2.05;
    let heroFade = 1;
    let renderedOpacity = 1;
    let pendingDiscoverModel: THREE.Group | null = null;

    const applyDiscoverModel = () => {
      const scene = pendingDiscoverModel;
      if (!scene) return;
      pendingDiscoverModel = null;
      const discover = heroStages[1];
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.material.dispose();
          object.material = discover.material;
        }
      });
      for (const child of [...discover.group.children]) {
        if (child instanceof THREE.Mesh) child.geometry.dispose();
        discover.group.remove(child);
      }
      discover.material.roughness = 0.24;
      discover.material.metalness = 0.82;
      discover.group.add(scene);
      if (mainHomepage && hero) {
        // Bound the full turn using the original mesh, before applying the hero scale.
        const positions = scene.getObjectByProperty("isMesh", true);
        if (positions instanceof THREE.Mesh) {
          const vertices = positions.geometry.getAttribute("position");
          const normals = positions.geometry.getAttribute("normal");
          // The source GLB is a single mesh with its arms extended along the X axis.
          for (let i = 0; i < vertices.count; i++) {
            const x = vertices.getX(i);
            const y = vertices.getY(i);
            const weight = THREE.MathUtils.smoothstep(Math.abs(x), .29, .62) * THREE.MathUtils.smoothstep(y, .79, .92);
            if (!weight) continue;
            const side = Math.sign(x);
            const angle = -side * THREE.MathUtils.degToRad(48) * weight;
            const sin = Math.sin(angle);
            const cos = Math.cos(angle);
            const shoulderX = .34 * side;
            const shoulderY = 1.10;
            const dx = x - shoulderX;
            const dy = y - shoulderY;
            vertices.setXY(i, shoulderX + dx * cos - dy * sin, shoulderY + dx * sin + dy * cos);
            if (normals) {
              const nx = normals.getX(i);
              const ny = normals.getY(i);
              normals.setXY(i, nx * cos - ny * sin, nx * sin + ny * cos);
            }
          }
          vertices.needsUpdate = true;
          if (normals) normals.needsUpdate = true;
          positions.geometry.computeBoundingBox();
          positions.geometry.computeBoundingSphere();
          const slope = Math.tan(THREE.MathUtils.degToRad(hero.camera.fov / 2)) * CAMERA_FRAME_MARGIN;
          const sin = Math.sin(HUMAN_TILT);
          const cos = Math.cos(HUMAN_TILT);
          humanRadius = humanHalfHeight = humanVerticalSupport = 0;
          for (let i = 0; i < vertices.count; i++) {
            const y = vertices.getY(i);
            const radius = Math.hypot(vertices.getX(i), vertices.getZ(i));
            humanRadius = Math.max(humanRadius, radius);
            humanHalfHeight = Math.max(humanHalfHeight, Math.abs(y));
            humanVerticalSupport = Math.max(
              humanVerticalSupport,
              y * (cos + slope * sin) + radius * Math.abs(slope * cos - sin),
              y * (-cos + slope * sin) + radius * Math.abs(slope * cos + sin),
            );
          }
        }
      }
      if (infographicRoot && heroCanvas) infographic = createContinuumInfographic(infographicRoot, scene, heroCanvas);
      if (thopInfographicRoot && heroCanvas) thopInfographic = createThopInfographic(thopInfographicRoot, scene, heroCanvas);
    };

    const compact = window.innerWidth < 900;
    try {
      if (heroCanvas) {
        hero = makeScene(heroCanvas, compact, theme);
        heroEnv = studioEnvironment(hero.renderer, theme);
        hero.scene.environment = heroEnv.texture;
        hero.mat.color.set(theme === "light" ? 0x3e4248 : 0xe4e6e8);
        hero.mat.metalness = 1;
        hero.mat.roughness = theme === "light" ? 0.22 : 0.08;
        hero.mat.clearcoat = 0.45;
        hero.mat.clearcoatRoughness = 0.08;
        hero.mat.envMapIntensity = theme === "light" ? 0.42 : 1.65;
        hero.mat.transparent = false;
        hero.mat.opacity = 1;
        hero.mat.depthWrite = true;
        hero.renderer.toneMappingExposure = theme === "light" ? 0.98 : 1.32;
        const tube = compact ? 10 : 18;
        const loop = compact ? 72 : 140;
        let usingTemplate = true;
        const stageMaterial = () => {
          if (usingTemplate) {
            usingTemplate = false;
            return hero!.mat;
          }
          const material = hero!.mat.clone();
          return material;
        };
        const addStage = (build: (add: (geometry: THREE.BufferGeometry, x?: number, y?: number, z?: number) => THREE.Mesh) => void) => {
          const group = new THREE.Group();
          const material = stageMaterial();
          const add = (geometry: THREE.BufferGeometry, x = 0, y = 0, z = 0) => {
            const mesh = new THREE.Mesh(geometry, material);
            mesh.position.set(x, y, z);
            group.add(mesh);
            return mesh;
          };
          build(add);
          group.visible = heroStages.length === 0;
          hero!.group.add(group);
          heroStages.push({ group, material });
        };
        addStage((add) => {
          add(new THREE.TorusKnotGeometry(1.58, 0.44, compact ? 96 : 220, compact ? 12 : 24, 2, 3));
          const ring = add(new THREE.TorusGeometry(1.72, 0.016, 8, compact ? 80 : 150));
          ring.rotation.set(0.5, 0.5, 0.2);
        });
        addStage((add) => {
          add(new THREE.SphereGeometry(1.28, compact ? 32 : 64, compact ? 24 : 48));
          const halo = add(new THREE.TorusGeometry(1.78, 0.02, 8, loop));
          halo.rotation.x = Math.PI / 2.35;
        });
        addStage((add) => {
          add(new THREE.IcosahedronGeometry(1.05, compact ? 2 : 3));
          for (let i = 0; i < 3; i += 1) {
            const orbit = add(new THREE.TorusGeometry(1.55 + i * 0.28, 0.02, 8, loop));
            orbit.rotation.set(i * 0.85, 0.35 + i * 0.55, i * 0.28);
          }
        });
        addStage((add) => {
          const nutrition = add(new THREE.TorusGeometry(1.28, 0.26, tube, loop));
          nutrition.rotation.x = Math.PI / 2;
          const liver = add(new THREE.TorusGeometry(1.28, 0.26, tube, loop));
          liver.rotation.y = Math.PI / 2;
        });
        addStage((add) => {
          for (let i = 0; i < 9; i += 1) {
            const angle = i * 2.399;
            const radius = Math.sqrt(i) * 0.62;
            add(
              new THREE.IcosahedronGeometry(0.36 + (i % 3) * 0.07, compact ? 1 : 2),
              Math.cos(angle) * radius,
              Math.sin(angle) * radius,
              Math.sin(i) * 0.42,
            );
          }
        });
        addStage((add) => {
          for (let i = 0; i < 5; i += 1) {
            const orbit = add(new THREE.TorusGeometry(0.58 + i * 0.32, 0.05, compact ? 8 : 12, loop));
            orbit.rotation.set(0.48 + i * 0.18, 0.16 + i * 0.2, 0.12);
          }
        });
        environments.push(hero);

        if (heroControl && theme === "dark") {
          void import("three/addons/loaders/GLTFLoader.js")
            .then(({ GLTFLoader }) => new GLTFLoader().loadAsync("/models/tesla-bot.glb"))
            .then(({ scene }) => {
              if (disposed) {
                disposeTree(scene);
                return;
              }

              pendingDiscoverModel = scene;
              if (humanStory || displayedStage !== 1 || heroFade === 0) applyDiscoverModel();
            })
            .catch((error: unknown) => {
              if (!disposed) console.warn("Discover model could not load; using the original sculpture.", error);
            });
        }
      }
      if (journeyCanvas) {
        journey = makeScene(journeyCanvas, compact, theme);
        if (heroEnv) journey.scene.environment = heroEnv.texture;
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

    const extras: Array<{
      env: SceneEnv; kind: ExtraKind; canvas: HTMLCanvasElement;
      lighting?: THREE.WebGLRenderTarget; animate?: ReturnType<typeof makeChapterSculpture>;
      chapter?: string; stillSize?: string;
    }> = [];
    const visible = new Set<HTMLCanvasElement>();

    const addExtra = (canvas: HTMLCanvasElement | null, kind: ExtraKind) => {
      if (!canvas) return;
      let pending: SceneEnv | undefined;
      let lighting: THREE.WebGLRenderTarget | undefined;
      const chapter = kind === "opening" ? "why" : canvas.closest("section")?.id;
      try {
        const env = makeScene(canvas, window.innerWidth < 900, theme);
        pending = env;
        if (kind === "healthspan") {
          pillEnvironment = studioEnvironment(env.renderer, theme);
          env.scene.environment = pillEnvironment.texture;
          renderPill = createHealthspanCapsule(env.group, env.mat, pillGrid);
          environments.push(env);
          extras.push({ env, kind, canvas });
          return;
        }
        if (chapterProgress) {
          lighting = studioEnvironment(env.renderer, theme);
          env.scene.environment = lighting.texture;
          if (kind === "opening" || kind === "assessment" || kind === "preparation" || kind === "centre") {
            const animate = makeChapterSculpture(kind, env.group, env.mat);
            if (kind === "opening") env.renderer.toneMappingExposure = 1.07;
            extras.push({ env, kind, canvas, lighting, animate, chapter });
            environments.push(env);
            return;
          }
        } else if (heroEnv) env.scene.environment = heroEnv.texture;
        const chrome = env.mat;
        const darkMetal = new THREE.MeshPhysicalMaterial({
          color: theme === "light" ? 0x2c2e32 : 0x3a3c40,
          metalness: 1,
          roughness: 0.22,
          clearcoat: 0.28,
          clearcoatRoughness: 0.16,
        });
        const glass = new THREE.MeshPhysicalMaterial({
          color: theme === "light" ? 0x6e7278 : 0xb7bcc2,
          metalness: 1,
          roughness: 0.18,
          clearcoat: 0.4,
          clearcoatRoughness: 0.12,
          envMapIntensity: theme === "light" ? 0.8 : 1.05,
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
            new THREE.LineBasicMaterial({ color: theme === "light" ? 0x3a3d42 : 0xe5e6e8, transparent: true, opacity: 0.45 }),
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
        extras.push({ env, kind, canvas, lighting, chapter });
        environments.push(env);
      } catch (error) {
        pending?.dispose();
        lighting?.dispose();
        if (kind === "opening" || kind === "assessment" || kind === "preparation") canvas.hidden = true;
        console.warn("Section 3D fallback:", kind, error);
      }
    };

    const queued = new Map<HTMLCanvasElement, ExtraKind>();
    const mounted = new Set<HTMLCanvasElement>();
    const onScreen = new Set<HTMLCanvasElement>();
    const releaseExtra = (canvas: HTMLCanvasElement) => {
      const index = extras.findIndex((item) => item.canvas === canvas);
      if (index < 0) return;
      const [item] = extras.splice(index, 1);
      const envIndex = environments.indexOf(item.env);
      if (envIndex >= 0) environments.splice(envIndex, 1);
      item.lighting?.dispose();
      if (item.kind === "healthspan") {
        pillEnvironment?.dispose();
        pillEnvironment = undefined;
        pillEntrance = 0;
        renderPill = undefined;
        stillFrameSize = "";
        pillGrid?.style.removeProperty("translate");
        canvas.style.removeProperty("opacity");
      }
      item.env.dispose();
      mounted.delete(canvas);
    };
    const ensureExtra = (canvas: HTMLCanvasElement, capacity: number) => {
      if (mounted.has(canvas)) return;
      const kind = queued.get(canvas);
      if (!kind) return;
      while (mounted.size >= capacity) {
        const protectedCanvases = chapterProgress && onScreen.has(canvas) ? onScreen : visible;
        const victim = extras.find((item) => item.canvas !== canvas && !protectedCanvases.has(item.canvas));
        if (!victim) break;
        releaseExtra(victim.canvas);
      }
      if (mounted.size >= capacity) return;
      const before = extras.length;
      addExtra(canvas, kind);
      if (extras.length > before) mounted.add(canvas);
    };

    const reconcileChapterScenes = () => {
      // Visible artwork takes precedence over canvases merely inside the preload margin.
      const capacity = Math.max(2, Math.min(4, onScreen.size));
      onScreen.forEach((canvas) => ensureExtra(canvas, capacity));
      visible.forEach((canvas) => {
        if (mounted.size < capacity) ensureExtra(canvas, capacity);
      });
    };
    const viewportObserver = chapterProgress ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const canvas = entry.target as HTMLCanvasElement;
        if (entry.isIntersecting) onScreen.add(canvas);
        else onScreen.delete(canvas);
      });
      reconcileChapterScenes();
    }) : undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const canvas = entry.target as HTMLCanvasElement;
          if (entry.isIntersecting) visible.add(canvas);
          else visible.delete(canvas);
        });
        if (chapterProgress) {
          reconcileChapterScenes();
          return;
        }
        // The three BIOBLUEPRINT canvases can enter the viewport together.
        const visibleTests = [...visible].filter((canvas) => queued.get(canvas)?.startsWith("test")).length;
        const capacity = Math.max(2, visibleTests);
        visible.forEach((canvas) => ensureExtra(canvas, capacity));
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
        [refs.opening.current, "opening"],
        [refs.assessment.current, "assessment"],
        [refs.preparation.current, "preparation"],
        [pillCanvas, "healthspan"],
      ] as const
    ).forEach(([canvas, kind]) => {
      if (!canvas) return;
      queued.set(canvas, kind);
      observer.observe(canvas);
      viewportObserver?.observe(canvas);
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
      const delta = previousFrame ? Math.min(t - previousFrame, 0.05) : 0;
      previousFrame = t;
      const mobile = window.innerWidth < 900;
      const showInfographic = heroControl?.current.storyVisible && heroControl.current.index === 5;
      if (!showInfographic) infographic?.hide();
      if (hero && (!humanStory || heroControl?.current.storyVisible) && !hero.renderer.getContext().isContextLost()) {
        const aspect = window.innerWidth / Math.max(1, window.innerHeight);
        const visibleWidth = 2 * Math.tan((36 * Math.PI) / 360) * 9 * aspect;
        const fit = Math.max(0.32, (visibleWidth * (mobile ? 0.46 : 0.24)) / 4.9);
        const control = heroControl?.current;
        const reduceHeroMotion = control ? motion.matches : reduced;
        let heroProgress = control?.progress ?? 0;
        if (!control && heroSpacer) {
          const distance = heroSpacer.offsetHeight - window.innerHeight;
          heroProgress = Math.min(1, Math.max(0, -heroSpacer.getBoundingClientRect().top / Math.max(distance, 1)));
        }
        const count = Math.max(heroStages.length, 1);
        const scaled = heroProgress * count;
        const active = Math.min(count - 1, Math.floor(Math.min(scaled, count - 0.0001)));
        const storyTarget = Math.min(count - 1, active + Number(!reduceHeroMotion && scaled - active >= HERO_COPY_SWAP));
        const target = control?.targetIndex ?? storyTarget;
        const committed = control?.index ?? target;

        if (humanStory) {
          if (control?.storyVisible && committed !== turningStage) {
            turningStage = committed;
            if (mainHomepage) {
              // Rapid changes share the current turn so the model never jumps or drifts.
              if (turnProgress === 1) {
                turnProgress = 0;
                endStoryDrag();
                pointerYaw = 0;
                // Start the next turn from the closest equivalent of the manually selected view.
                storyYaw = Math.atan2(Math.sin(storyYaw), Math.cos(storyYaw));
              }
            } else {
              turnStart = turnAngle % FULL_TURN;
              turnProgress = 0;
            }
          }
          turnProgress = reduceHeroMotion ? 1 : Math.min(1, turnProgress + delta / .82);
          const ease = turnProgress ** 2 * (3 - 2 * turnProgress);
          turnAngle = (mainHomepage ? HUMAN_FRONT_ANGLE : turnStart) + ease * FULL_TURN;
          hero.group.position.set(0, 0, 0);
          const baseScale = mobile ? .91 : 1.21;
          if (mainHomepage) {
            hero.resize();
            const vertical = Math.tan(THREE.MathUtils.degToRad(hero.camera.fov / 2)) * CAMERA_FRAME_MARGIN;
            const horizontal = vertical * hero.camera.aspect;
            const distance = hero.camera.position.z;
            const horizontalSupport = humanRadius * Math.hypot(1, horizontal * Math.cos(HUMAN_TILT))
              + humanHalfHeight * horizontal * Math.sin(HUMAN_TILT);
            hero.group.scale.setScalar(Math.min(baseScale * 1.57, distance * vertical / humanVerticalSupport, distance * horizontal / horizontalSupport));
          } else hero.group.scale.setScalar(baseScale);
          if (reduceHeroMotion) {
            endStoryDrag();
            pointerYaw = 0;
            storyYaw = 0;
          } else {
            storyYaw = THREE.MathUtils.damp(storyYaw, pointerYaw, turnProgress < 1 ? 16 : 18, delta);
            if (Math.abs(storyYaw - pointerYaw) < .0001) storyYaw = pointerYaw;
          }
          hero.group.rotation.set(HUMAN_TILT, reduceHeroMotion ? (mainHomepage ? HUMAN_FRONT_ANGLE : 0) : turnAngle + storyYaw, 0);
          heroStages.forEach(({ group }, index) => { group.visible = index === 1; });
        } else {
          // Keep one opaque sculpture in the depth buffer, and fade the composited canvas.
          if (reduceHeroMotion) {
            displayedStage = target;
            heroFade = 1;
            applyDiscoverModel();
          } else if (target !== displayedStage || pendingDiscoverModel) {
            heroFade = Math.max(0, heroFade - delta / 0.16);
            if (heroFade === 0 && target === committed) {
              applyDiscoverModel();
              displayedStage = target;
            }
          } else {
            heroFade = Math.min(1, heroFade + delta / 0.28);
          }
          const opacity = heroFade * heroFade * (3 - 2 * heroFade);
          if (opacity !== renderedOpacity) {
            renderedOpacity = opacity;
            heroCanvas?.style.setProperty("--hero-scene-fade", opacity.toFixed(4));
          }
          if (control) wheelRotation = THREE.MathUtils.damp(wheelRotation, control.rotation, 10, delta);
          hero.group.position.set(0, mobile ? -0.42 : 0.06, 0);
          hero.group.scale.setScalar(fit);
          const scrollRotation = (control?.progress ?? 0) * Math.PI * 1.2;
          hero.group.rotation.y = wheelRotation + (reduceHeroMotion ? 0.25 : t * 0.08 + mouseX * 0.35 + scrollRotation);
          hero.group.rotation.x = reduceHeroMotion ? 0.1 : Math.sin(t * 0.15) * 0.1 - mouseY * 0.28;
          heroStages.forEach((item, index) => {
            item.group.visible = index === displayedStage;
            if (!reduceHeroMotion && item.group.visible) item.group.rotation.y = t * (index % 2 ? 0.12 : -0.1);
          });
        }
        hero.resize();
        hero.renderer.render(hero.scene, hero.camera);
        if (showInfographic) infographic?.render(hero.camera, hero.group.rotation.y);
        if (control?.storyVisible) thopInfographic?.render(hero.camera, committed, target, turnProgress, storyYaw, delta, reduceHeroMotion);
      } else {
        infographic?.hide();
        thopInfographic?.hide();
        resetStoryPointer();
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
        if ((!visible.has(item.canvas) && !onScreen.has(item.canvas)) || item.env.renderer.getContext().isContextLost()) return;
        const env = item.env;
        const rect = item.canvas.getBoundingClientRect();
        if (item.kind === "healthspan") {
          const inViewport = rect.bottom > 0 && rect.top < window.innerHeight;
          if (!inViewport) return;
          const calm = motion.matches;
          pillEntrance = calm ? 1 : Math.min(1, pillEntrance + delta / .65);
          const entrance = THREE.MathUtils.smoothstep(pillEntrance, 0, 1);
          const progress = calm ? 1 : healthspanProgress?.current ?? 0;
          const opacity = entrance * (.74 + .26 * THREE.MathUtils.smoothstep(progress, 0, .15));
          if (item.canvas.style.opacity !== String(opacity)) item.canvas.style.opacity = String(opacity);
          env.resize();
          const compact = window.innerWidth <= 980;
          const size = calm ? `${item.canvas.width}x${item.canvas.height}:${compact}` : "";
          if (calm && size === stillFrameSize) return;
          stillFrameSize = size;
          renderPill?.({
            progress, time: t, delta, aspect: env.camera.aspect, compact, reduced: calm,
            pointerX: compact ? 0 : pillPointerX, pointerY: compact ? 0 : pillPointerY,
          });
          env.renderer.render(env.scene, env.camera);
          return;
        }
        if (chapterProgress) {
          if (rect.bottom <= 0 || rect.top >= window.innerHeight) return;
          const calm = motion.matches;
          const wide = window.innerWidth > 850;
          const id = item.chapter;
          const progress = calm || !id ? 1 : chapterProgress.current[id] ?? 0;
          const transition = item.kind === "opening" && wide && !calm ? chapterProgress.current.journey ?? 0 : 0;
          const time = calm ? 0 : t;
          env.resize();
          const size = calm ? `${item.canvas.width}x${item.canvas.height}` : "";
          if (calm && item.stillSize === size) return;
          item.stillSize = size;
          if (item.animate) {
            item.animate(progress, transition, time);
            const dolly = item.kind === "opening" ? THREE.MathUtils.smoothstep(progress, 0, .25) * .54 : .18 * progress;
            env.camera.position.z = 9 - dolly;
            env.group.scale.setScalar(Math.min(1, env.camera.aspect) * (.85 + .15 * progress));
          } else {
            const angle = item.kind === "continuum" ? .45 : item.kind === "cell" ? .78 : 1.09;
            env.group.rotation.set(.2 + (1 - progress) * .22, angle * progress + time * .11, -.1);
            env.group.position.y = -.13 * (1 - progress) + Math.sin(time * .6) * .05;
            env.group.scale.setScalar(Math.min(1, env.camera.aspect) * (item.kind.startsWith("test") ? .75 : .94));
          }
          env.renderer.render(env.scene, env.camera);
          return;
        }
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
    storyFigure?.addEventListener("pointerdown", onStoryPointerDown);
    storyFigure?.addEventListener("pointermove", onStoryPointerMove, { passive: true });
    storyFigure?.addEventListener("pointerup", endStoryDrag);
    storyFigure?.addEventListener("pointercancel", endStoryDrag);
    storyFigure?.addEventListener("lostpointercapture", endStoryDrag);
    pillSection?.addEventListener("pointermove", onPillPointerMove as EventListener, { passive: true });
    pillSection?.addEventListener("pointerleave", onPillPointerLeave);
    frame = window.requestAnimationFrame(render);

    return () => {
      disposed = true;
      infographic?.dispose();
      thopInfographic?.hide();
      if (pendingDiscoverModel) disposeTree(pendingDiscoverModel);
      heroCanvas?.style.removeProperty("--hero-scene-fade");
      window.cancelAnimationFrame(frame);
      window.clearTimeout(copyTimer);
      window.removeEventListener("scroll", updateJourney);
      window.removeEventListener("resize", updateJourney);
      window.removeEventListener("pointermove", onPointer);
      resetStoryPointer();
      storyFigure?.removeEventListener("pointerdown", onStoryPointerDown);
      storyFigure?.removeEventListener("pointermove", onStoryPointerMove);
      storyFigure?.removeEventListener("pointerup", endStoryDrag);
      storyFigure?.removeEventListener("pointercancel", endStoryDrag);
      storyFigure?.removeEventListener("lostpointercapture", endStoryDrag);
      pillSection?.removeEventListener("pointermove", onPillPointerMove as EventListener);
      pillSection?.removeEventListener("pointerleave", onPillPointerLeave);
      observer.disconnect();
      viewportObserver?.disconnect();
      extras.forEach(({ lighting }) => lighting?.dispose());
      heroEnv?.dispose();
      pillEnvironment?.dispose();
      pillCanvas?.style.removeProperty("opacity");
      pillGrid?.style.removeProperty("translate");
      environments.forEach((env) => env.dispose());
    };
  }, [refs, theme, heroControl, humanStory, healthspanProgress, chapterProgress]);

  return { step, phase, status };
}
