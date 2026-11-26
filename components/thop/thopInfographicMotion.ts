import * as THREE from "three";
import { indexModelSurface } from "./continuumInfographic";

export const THOP_ANCHORS = [
  { label: "Head", x: -.06, y: 1.63, side: 1 },
  { label: "Chest", x: .19, y: .78, side: -1 },
  { label: "Abdomen", x: -.1, y: .32, side: 1 },
  { label: "Hip", x: -.18, y: -.18, side: -1 },
  { label: "Knee", x: .31, y: -.98, side: 1 },
] as const;

const STEPS = [
  { name: "discover", anchors: [0, 1, 2] },
  { name: "bioblueprint", anchors: [1, 0, 2, 3, 4] },
  { name: "dox", anchors: [2, 1, 3] },
  { name: "cellution", anchors: [4, 3, 2] },
  { name: "continuum", anchors: [0, 4, 1, 2] },
] as const;

const { clamp, lerp, smoothstep } = THREE.MathUtils;
const round = (value: number) => value.toFixed(2);

export function createThopInfographic(root: SVGSVGElement, model: THREE.Group, canvas: HTMLCanvasElement) {
  const object = model.getObjectByProperty("isMesh", true);
  if (!(object instanceof THREE.Mesh)) return;
  const mesh = object;

  const { surfacePoint, occludes } = indexModelSurface(mesh);
  const anchors = [...root.querySelectorAll<SVGGElement>("[data-anchor]")].map((group, index) => ({
    group,
    point: surfacePoint(THOP_ANCHORS[index].x, THOP_ANCHORS[index].y, false),
    side: THOP_ANCHORS[index].side,
    line: group.querySelector("path")!,
    pulse: group.querySelector<SVGCircleElement>("[data-pulse]")!,
    dot: group.querySelector<SVGCircleElement>("[data-point]")!,
    label: group.querySelector("text")!,
    visible: false,
  }));
  const scan = root.querySelector<SVGPathElement>("[data-scan]")!;
  const orbit = root.querySelector<SVGPathElement>("[data-orbit]")!;
  const particles = [...root.querySelectorAll<SVGCircleElement>("[data-particles] circle")];
  const cameraLocal = new THREE.Vector3();
  const vector = new THREE.Vector3();
  const world = new THREE.Vector3();
  let width = 0;
  let height = 0;
  let active = 0;
  let elapsed = 0;
  let exitTime = 0;
  let frame = "";

  function project(point: THREE.Vector3, camera: THREE.Camera) {
    mesh.localToWorld(world.copy(point)).project(camera);
    return { x: (world.x + 1) * width / 2, y: (1 - world.y) * height / 2, z: world.z };
  }

  function arc(camera: THREE.Camera, y: number, radius: number, depth: number, phase: number, span: number) {
    let path = "";
    for (let i = 0; i <= 24; i++) {
      const angle = phase + i / 24 * span;
      const p = project(vector.set(Math.cos(angle) * radius, y + Math.cos(angle) * .08, Math.sin(angle) * depth), camera);
      path += `${i ? "L" : "M"}${round(p.x)} ${round(p.y)}`;
    }
    return path;
  }

  function hide() {
    if (!active) return;
    active = 0;
    frame = "";
    root.removeAttribute("data-step");
    root.style.opacity = "0";
  }

  function render(camera: THREE.Camera, step: number, target: number, turn: number, tilt: THREE.Vector2, delta: number, reduced: boolean) {
    if (!STEPS[step - 1]) { hide(); return; }
    // Keep the previous overlay attached during the opening fraction of the turn.
    const leaving = !reduced && Boolean(active && (active !== step || target !== step));
    exitTime = leaving ? exitTime + delta : 0;
    if (leaving && exitTime >= .24) { hide(); return; }
    if (turn < 1 && !leaving) { hide(); return; }
    if (!active && target !== step) return;
    if (!leaving && active !== step) {
      active = step;
      elapsed = 0;
      root.dataset.step = STEPS[active - 1].name;
    }

    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    const frameKey = `${width}/${height}/${active}/${turn}/${tilt.x.toFixed(3)}/${tilt.y.toFixed(3)}/${reduced}`;
    if (reduced && frameKey === frame) return;
    const geometryChanged = frameKey !== frame;
    frame = frameKey;
    elapsed += reduced ? 0 : delta;
    const time = reduced ? 1.6 : elapsed;
    const retract = 1 - smoothstep(exitTime, 0, .24);
    root.style.opacity = String(retract);
    camera.getWorldPosition(cameraLocal);
    mesh.worldToLocal(cameraLocal);
    const compact = width < 450;
    const selected: readonly number[] = STEPS[active - 1].anchors;
    const labels = width >= 420;

    anchors.forEach((anchor, index) => {
      const { group, point, side, line, pulse, dot, label } = anchor;
      const order = selected.indexOf(index);
      if (geometryChanged) {
        const p = point && order >= 0 && (!compact || order < 2) ? project(point, camera) : null;
        anchor.visible = Boolean(p && point && p.x >= 10 && p.x <= width - 10 && p.y >= 10 && p.y <= height - 10
          && Math.abs(p.z) < 1 && !occludes(cameraLocal, point));
        group.style.display = anchor.visible ? "" : "none";
        if (anchor.visible && p) {
          const { x, y } = p;
          const reach = clamp(width * (labels ? .17 : .13), 24, 94);
          const endX = clamp(x + side * reach, labels && side < 0 ? 74 : 8, width - (labels && side > 0 ? 74 : 8));
          const endY = clamp(y + (side > 0 ? -13 : 13), 12, height - 12);
          line.setAttribute("d", `M${round(x)} ${round(y)} L${round(lerp(x, endX, .58))} ${round(endY)} H${round(endX)}`);
          for (const circle of [dot, pulse]) {
            circle.setAttribute("cx", round(x));
            circle.setAttribute("cy", round(y));
          }
          label.style.display = labels ? "" : "none";
          label.setAttribute("x", round(endX + side * 5));
          label.setAttribute("y", round(endY));
          label.setAttribute("text-anchor", side < 0 ? "end" : "start");
        }
      }
      if (!anchor.visible) return;
      const start = .07 + order * (active === 3 ? .22 : .13);
      group.style.opacity = round(smoothstep(time, start, start + .25));
      const drawn = smoothstep(time, start + .12, start + .58) * retract;
      line.style.strokeDashoffset = round(1 - drawn);
      const wave = reduced ? .28 : ((Math.max(0, time - start) + order * .27) % 2.4) / 2.4;
      pulse.setAttribute("r", round(4 + wave * (active === 2 ? 15 : 9)));
      pulse.style.opacity = round((1 - wave) * .66);
      label.style.opacity = round(smoothstep(drawn, .65, 1));
    });

    const reveal = smoothstep(time, .22, .95);
    const scanning = active === 1 || active === 3 || active === 5;
    const travel = reduced ? .44 : (time / (active === 5 ? 5 : 3.6)) % 1;
    if (scanning) {
      const y = lerp(active === 3 ? -1.45 : 1.65, active === 3 ? 1.58 : -1.48, travel);
      const radius = Math.abs(y) > .9 ? .35 : .59;
      scan.setAttribute("d", arc(camera, y, radius, .26, 0, Math.PI));
      scan.style.opacity = round(reveal * Math.sin(travel * Math.PI) * .62);
    } else scan.style.opacity = "0";
    if (active === 5) {
      const phase = reduced ? .5 : time * .43;
      orbit.setAttribute("d", arc(camera, .24, .83, .66, phase, Math.PI * 1.45));
      orbit.style.opacity = round(reveal * .54);
    } else orbit.style.opacity = "0";
    particles.forEach((particle, i) => {
      const visible = active === 4 && i < (compact ? 4 : particles.length);
      particle.style.display = visible ? "" : "none";
      if (!visible) return;
      const angle = i * 2.4 + (reduced ? 0 : time * .35);
      const radius = .47 + i % 3 * .105;
      const p = project(vector.set(Math.cos(angle) * radius, -.66 + Math.sin(angle * 1.6 + i) * .38, .25 + Math.sin(angle) * .2), camera);
      particle.setAttribute("cx", round(p.x));
      particle.setAttribute("cy", round(p.y));
      particle.setAttribute("r", round(1.2 + i % 3 * .65));
      particle.style.opacity = round(reveal * (.32 + .25 * Math.sin(angle) ** 2));
    });
  }
  return { render, hide };
}
