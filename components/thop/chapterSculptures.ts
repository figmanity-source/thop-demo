import * as THREE from "three";

const { lerp, smootherstep } = THREE.MathUtils;
export type ChapterSculpture = "opening" | "assessment" | "preparation" | "centre";

export function makeChapterSculpture(kind: ChapterSculpture, root: THREE.Group, chrome: THREE.MeshPhysicalMaterial) {
  chrome.roughness = .1;
  chrome.envMapIntensity = 1.24;
  const add = (shape: THREE.BufferGeometry, material = chrome) => {
    const mesh = new THREE.Mesh(shape, material);
    root.add(mesh);
    return mesh;
  };
  if (kind === "opening") {
    const geometry = new THREE.TorusGeometry(.65, .044, 20, 120);
    const rings = Array.from({ length: 5 }, () => add(geometry));
    return (progress: number, transition: number, time: number) => {
      const join = smootherstep(progress, .17, .77);
      const settle = smootherstep(progress, .48, 1);
      const stack = smootherstep(transition, .27, .9);
      const spacing = lerp(lerp(.89, .84, join), .24, stack);
      rings.forEach((ring, index) => {
        const offset = 2 - index;
        ring.position.set(
          Math.sin(offset) * .075 * (1 - join) * (1 - stack),
          offset * spacing,
          (index % 2 ? .06 : -.06) * (1 - stack),
        );
        ring.rotation.set(
          stack * Math.PI / 2,
          Math.sin(offset) * .12 * (1 - join) * (1 - stack),
          0,
        );
        ring.scale.setScalar(lerp(1, 2.12, stack));
      });
      root.rotation.set(
        lerp(.05, .48, stack),
        -.16 + settle * .36 + stack * .61 + Math.sin(time * .4) * .09,
        lerp(-.025, -.12, stack),
      );
    };
  }

  const steel = chrome.clone();
  steel.color.setHex(0xaeb2b7);
  steel.roughness = .24;
  if (kind === "assessment") {
    const collar = add(new THREE.TorusGeometry(1.42, .095, 16, 112));
    const casing = add(new THREE.TorusGeometry(1.73, .036, 10, 96, Math.PI * 1.78), steel);
    const lens = add(new THREE.SphereGeometry(1.07, 36, 24), steel);
    lens.scale.set(1, 1, .36);
    const scan = add(new THREE.TorusGeometry(1.25, .026, 8, 96));
    scan.rotation.x = Math.PI / 2;
    return (progress: number, _: number, time: number) => {
      casing.rotation.set(.2, .27, .39 + time * .13);
      collar.rotation.y = progress * .28;
      scan.position.y = lerp(-1.14, 1.1, smootherstep(progress, 0, 1));
      root.rotation.set(-.18, -.45 + progress * .94, -.14);
    };
  }

  const profile = new THREE.Shape();
  if (kind === "centre") {
    profile.moveTo(-1.42, -1.26);
    profile.lineTo(-1.42, .08);
    profile.bezierCurveTo(-1.42, 1.9, 1.42, 1.9, 1.42, .08);
    profile.lineTo(1.42, -1.26);
    profile.lineTo(1.14, -1.26);
    profile.lineTo(1.14, .08);
    profile.bezierCurveTo(1.14, 1.51, -1.14, 1.51, -1.14, .08);
    profile.lineTo(-1.14, -1.26);
    profile.closePath();
    const frame = new THREE.ExtrudeGeometry(profile, { depth: .12, bevelSize: .045, bevelThickness: .05, bevelSegments: 3, curveSegments: 26 });
    const frames = Array.from({ length: 5 }, (_, index) => add(frame, index % 2 ? steel : chrome));
    return (progress: number, _: number, time: number) => {
      const depth = lerp(.18, .59, smootherstep(progress, 0, 1));
      frames.forEach((item, index) => { item.position.z = (index - 2) * depth; });
      root.rotation.set(.13, -.66 + progress * .31 + Math.sin(time * .32) * .08, -.09);
    };
  }

  profile.moveTo(0, -1.43);
  profile.bezierCurveTo(-1.08, -.38, -1.01, .63, .26, 1.45);
  profile.bezierCurveTo(1.03, .6, .84, -.66, 0, -1.43);
  const seed = new THREE.ExtrudeGeometry(profile, { depth: .19, bevelSize: .19, bevelThickness: .18, bevelSegments: 4, curveSegments: 25 });
  seed.translate(0, 0, -.095);
  const left = add(seed);
  const right = add(seed, steel);
  return (progress: number, _: number, time: number) => {
    const align = smootherstep(progress, 0, 1);
    left.position.set(lerp(-1.24, -.71, align), .19, .23);
    right.position.set(lerp(1.12, .69, align), -.19, -.2);
    left.rotation.z = lerp(.83, .48, align);
    right.rotation.set(0, Math.PI, lerp(-.83, -.6, align));
    root.rotation.set(.11, -.29 + progress * .78 + Math.sin(time * .43) * .13, -.09);
  };
}
