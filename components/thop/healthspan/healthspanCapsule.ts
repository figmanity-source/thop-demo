import * as THREE from "three";

const { clamp, damp, lerp, smootherstep } = THREE.MathUtils;
const RADIUS = .64;
const SHOULDER = .93;

function shellGeometry() {
  const profile: THREE.Vector2[] = [];
  const innerRadius = RADIUS - .055;
  const add = (radius: number, height: number) => profile.push(new THREE.Vector2(radius, height));
  for (let i = 20; i >= 0; i--) {
    const angle = i * Math.PI / 40;
    add(Math.cos(angle) * innerRadius, SHOULDER + Math.sin(angle) * innerRadius);
  }
  add(innerRadius, .024);
  add(innerRadius + .012, 0);
  add(RADIUS - .014, 0);
  add(RADIUS, .024);
  for (let i = 0; i <= 24; i++) {
    const angle = i * Math.PI / 48;
    add(Math.cos(angle) * RADIUS, SHOULDER + Math.sin(angle) * RADIUS);
  }

  const geometry = new THREE.LatheGeometry(profile, 64);
  const colors = new Float32Array(geometry.getAttribute("position").count * 3);
  for (let i = 0; i < colors.length / 3; i++) {
    const tone = i % profile.length <= 21 ? .66 : 1;
    colors.fill(tone, 3 * i, 3 * i + 3);
  }
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return geometry;
}

export function createHealthspanCapsule(root: THREE.Group, material: THREE.MeshPhysicalMaterial, grid?: SVGGElement | null) {
  material.roughness = .17;
  material.envMapIntensity = 1.28;
  const shellMaterial = material.clone();
  shellMaterial.vertexColors = true;
  const shape = shellGeometry();
  const upper = new THREE.Group();
  const lower = new THREE.Group();
  lower.rotation.z = Math.PI;
  upper.add(new THREE.Mesh(shape, shellMaterial));
  lower.add(new THREE.Mesh(shape, shellMaterial));

  const ringMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xe8eaec, metalness: .3, roughness: .2, transparent: true, opacity: 0, depthWrite: false,
    emissive: 0xbcc0c7, emissiveIntensity: .12,
  });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.11, .011, 8, 96), ringMaterial);
  const orbitMaterial = new THREE.MeshBasicMaterial({
    color: 0xe8eaec, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide,
  });
  ring.add(new THREE.Mesh(new THREE.RingGeometry(.97, 1.108, 96), orbitMaterial));
  const particles = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 8), material, 20);
  particles.frustumCulled = false;
  particles.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const pose = new THREE.Object3D();
  const glow = new THREE.PointLight(0xffffff, 0, 2);
  root.add(upper, lower, ring, particles, glow);

  let cursorX = 0;
  let cursorY = 0;
  return ({ progress, time, delta, aspect, compact, reduced, pointerX, pointerY }: {
    progress: number; time: number; delta: number; aspect: number; compact: boolean; reduced: boolean;
    pointerX: number; pointerY: number;
  }) => {
    const phase = (start: number, end: number) => smootherstep(progress, start, end);
    const focus = phase(.17, .37);
    const open = phase(.37, .62);
    const reveal = phase(.42, .65);
    const settle = phase(.66, .86);
    const entrance = phase(0, .15);
    const separation = open * (compact ? .48 : .62);
    const ambient = reduced ? 0 : time;
    cursorX = reduced ? 0 : damp(cursorX, pointerX, 7, delta);
    cursorY = reduced ? 0 : damp(cursorY, pointerY, 7, delta);
    if (grid) grid.style.translate = `${(cursorX * 6).toFixed(2)}px ${(cursorY * 4).toFixed(2)}px`;

    upper.position.y = .008 + separation;
    lower.position.y = -.008 - separation;
    root.position.y = (entrance - 1) * .2 + (reduced ? 0 : Math.sin(ambient * 1.05) * .055);
    root.rotation.set(
      lerp(.12, -.18, focus) + .26 * settle + cursorY * .09,
      -.29 + focus * .47 + settle * .30 + Math.sin(ambient * .7) * (1 - focus) * .11 + cursorX * .105,
      -.87 + .73 * focus - .43 * settle,
    );
    // Keep the open shell tips in frame without changing the camera or section layout.
    root.scale.setScalar(Math.min(1.30 - .18 * open, aspect * (1.4 - .12 * open)) * (.89 + .11 * entrance));

    ring.visible = progress > .21;
    ringMaterial.opacity = .45 * phase(.21, .37);
    orbitMaterial.opacity = .13 * phase(.25, .55);
    ring.scale.setScalar(compact ? .8 : 1);
    ring.rotation.set(1.05 + Math.sin(ambient * .42) * .22, .21 + progress * .8, ambient * .21);
    glow.intensity = reveal * .52;

    particles.visible = reveal > 0;
    particles.count = compact ? 11 : 20;
    if (particles.visible) {
      for (let i = 0; i < particles.count; i++) {
        const theta = i * 2.39996 + ambient * (.35 + .025 * (i % 4)) + progress * .85;
        const radius = reveal * (.19 + .058 * (i % 10)) * (compact ? .85 : 1);
        const height = (i / (particles.count - 1) - .5) * 1.18;
        pose.position.set(Math.cos(theta) * radius, reveal * (height + .06 * Math.sin(theta * 1.7)), Math.sin(theta) * radius);
        pose.scale.setScalar(clamp(reveal * (.035 + (i % 5) * .011), 0, .09));
        pose.updateMatrix();
        particles.setMatrixAt(i, pose.matrix);
      }
      particles.instanceMatrix.needsUpdate = true;
    }
  };
}
