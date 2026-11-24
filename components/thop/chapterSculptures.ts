import * as THREE from "three";

const { lerp, smootherstep } = THREE.MathUtils;
export type ChapterSculpture = "opening" | "assessment" | "preparation" | "centre";

export function makeChapterSculpture(kind: ChapterSculpture, root: THREE.Group, chrome: THREE.MeshPhysicalMaterial) {
  chrome.roughness = .19;
  chrome.envMapIntensity = 1.24;
  const steel = chrome.clone();
  steel.color.setHex(0xaeb2b7);
  steel.roughness = .35;
  const add = (shape: THREE.BufferGeometry, material = chrome) => {
    const mesh = new THREE.Mesh(shape, material);
    root.add(mesh);
    return mesh;
  };
  if (kind === "opening") {
    const core = add(new THREE.SphereGeometry(.72, 36, 24));
    const shell = new THREE.SphereGeometry(1, 36, 22);
    const modules = Array.from({ length: 5 }, (_, index) => {
      const angle = index * Math.PI * .4 + .31;
      const vector = new THREE.Vector3(Math.cos(angle), Math.sin(angle), Math.sin(index * 1.9) * .38).normalize();
      const piece = add(shell, index % 2 ? steel : chrome);
      const satellite = add(new THREE.SphereGeometry(.12, 16, 12), steel);
      const tube = add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
        vector.clone().multiplyScalar(.45),
        vector.clone().multiplyScalar(.91).add(new THREE.Vector3(0, 0, .35)),
        vector.clone().multiplyScalar(1.53),
      ]), 22, .025, 8));
      return { angle, vector, piece, satellite, tube };
    });
    const lower = add(new THREE.TorusGeometry(1.88, .018, 8, 96), steel);
    lower.rotation.set(.95, .22, -.48);
    return (progress: number, transition: number, time: number) => {
      const join = smootherstep(progress, .17, .77);
      const settle = smootherstep(progress, .48, 1);
      const stack = smootherstep(transition, .27, .9);
      core.scale.setScalar(Math.max(.02, 1 - stack));
      lower.scale.setScalar(Math.max(.02, 1 - stack));
      for (const [index, { angle, vector, piece, satellite, tube }] of modules.entries()) {
        const distance = lerp(2.08, 1.4, join);
        piece.position.set(vector.x * distance * (1 - stack), lerp(vector.y * distance, (index - 2) * .41, stack), vector.z * distance * (1 - stack));
        piece.scale.set(lerp(.67, 1.62, stack), lerp(.46, .116, stack), lerp(.51, 1.23, stack));
        piece.rotation.z = lerp(angle + .25, 0, stack);
        piece.rotation.y = stack * (index - 2) * .11;
        satellite.position.copy(vector).multiplyScalar(distance + .49);
        satellite.position.z += .23;
        satellite.scale.setScalar(Math.max(.02, 1 - stack));
        tube.geometry.setDrawRange(0, Math.floor(tube.geometry.index!.count * join * (1 - stack) / 3) * 3);
      }
      root.rotation.set(lerp(.13, .43, stack), .32 + settle * .78 + stack * .29 + Math.sin(time * .4) * .13, lerp(-.13, -.29, stack));
    };
  }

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
