import * as THREE from "three";

// Sample the existing GLB in its local, Y-up coordinates.
export const CONTINUUM_MARKERS = [
  { label: "Head", x: .12, y: 1.63, side: 1 },
  { label: "Chest", x: .24, y: .78, side: 1 },
  { label: "Abdomen", x: -.19, y: .34, side: -1 },
  { label: "Arm", x: -.85, y: 1.08, side: -1 },
  { label: "Leg", x: .37, y: -1.1, side: 1 },
  { label: "Back", x: .1, y: .55, side: -1, rear: true },
] as const;

export function indexModelSurface(mesh: THREE.Mesh) {
  const { geometry } = mesh;
  const positions = geometry.getAttribute("position");
  const indices = geometry.getIndex();
  if (!geometry.boundingBox) geometry.computeBoundingBox();
  const bounds = geometry.boundingBox!;
  const slices: number[][] = Array.from({ length: 40 }, () => []);
  const slice = (y: number) => THREE.MathUtils.clamp(
    Math.floor((y - bounds.min.y) / (bounds.max.y - bounds.min.y) * slices.length), 0, slices.length - 1,
  );
  const vertexIndex = (offset: number) => indices ? indices.getX(offset) : offset;
  for (let i = 0; i < (indices?.count ?? positions.count); i += 3) {
    const a = positions.getY(vertexIndex(i));
    const b = positions.getY(vertexIndex(i + 1));
    const c = positions.getY(vertexIndex(i + 2));
    const last = slice(Math.max(a, b, c));
    for (let band = slice(Math.min(a, b, c)); band <= last; band++) slices[band].push(i);
  }

  const ray = new THREE.Ray();
  const entry = new THREE.Vector3();
  const hit = new THREE.Vector3();
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  function intersect(offset: number) {
    a.fromBufferAttribute(positions, vertexIndex(offset));
    b.fromBufferAttribute(positions, vertexIndex(offset + 1));
    c.fromBufferAttribute(positions, vertexIndex(offset + 2));
    return ray.intersectTriangle(a, b, c, false, hit);
  }

  function surfacePoint(x: number, y: number, rear: boolean) {
    ray.origin.set(x, y, rear ? bounds.min.z - 1 : bounds.max.z + 1);
    ray.direction.set(0, 0, rear ? 1 : -1);
    let nearest = Infinity;
    for (const offset of slices[slice(y)]) {
      if (intersect(offset)) nearest = Math.min(nearest, Math.abs(hit.z - ray.origin.z));
    }
    return Number.isFinite(nearest) ? ray.at(nearest, new THREE.Vector3()) : null;
  }

  function occludes(origin: THREE.Vector3, anchor: THREE.Vector3) {
    ray.origin.copy(origin);
    const distance = ray.direction.subVectors(anchor, origin).length() - .007;
    ray.direction.normalize();
    if (!ray.intersectBox(bounds, entry)) return false;

    // Only test the height bands between the bounds entry and the anchor.
    const last = slice(Math.max(entry.y, anchor.y));
    for (let band = slice(Math.min(entry.y, anchor.y)); band <= last; band++) {
      for (const offset of slices[band]) {
        if (intersect(offset) && hit.distanceToSquared(origin) < distance ** 2) return true;
      }
    }
    return false;
  }
  return { surfacePoint, occludes };
}

export function createContinuumInfographic(root: HTMLElement, model: THREE.Group, canvas: HTMLCanvasElement) {
  const mesh = model.getObjectByProperty("isMesh", true);
  if (!(mesh instanceof THREE.Mesh)) return;
  const { surfacePoint, occludes } = indexModelSurface(mesh);
  const world = new THREE.Vector3();
  const projected = new THREE.Vector3();
  const cameraPosition = new THREE.Vector3();
  const elements = root.querySelectorAll<HTMLElement>(".continuum-marker");
  const markers = CONTINUUM_MARKERS.flatMap((marker, index) => {
    const { label, x, y, side } = marker;
    const element = elements[index];
    const button = element?.querySelector("button");
    const path = element?.querySelector("path");
    const point = surfacePoint(x, y, "rear" in marker);
    if (!element || !button || !path || !point) return [];
    return [{ element, button, path, side, point, labelWidth: label.length * 7 + 16 }];
  });
  let active: HTMLButtonElement | null = null;
  let lastAngle = NaN;
  let lastWidth = 0;
  let lastHeight = 0;

  function select(button: HTMLButtonElement | null) {
    active?.setAttribute("aria-pressed", "false");
    active = button;
    active?.setAttribute("aria-pressed", "true");
  }

  function onClick(event: MouseEvent) {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest<HTMLButtonElement>(".continuum-marker button");
    if (button && !button.disabled) select(active === button ? null : button);
  }

  function hide() {
    if (!root.hasAttribute("data-visible")) return;
    root.removeAttribute("data-visible");
    select(null);
    lastAngle = NaN;
    for (const { element, button } of markers) {
      element.removeAttribute("data-facing");
      button.disabled = true;
    }
  }

  root.addEventListener("click", onClick);
  return {
    hide,
    dispose() {
      hide();
      root.removeEventListener("click", onClick);
    },
    render(camera: THREE.Camera, angle: number) {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      if (angle === lastAngle && width === lastWidth && height === lastHeight) return;
      camera.getWorldPosition(cameraPosition);
      mesh.worldToLocal(cameraPosition);
      lastAngle = angle;
      lastWidth = width;
      lastHeight = height;

      let visible = false;
      for (const { element, button, path, point, side, labelWidth } of markers) {
        mesh.localToWorld(world.copy(point));
        projected.copy(world).project(camera);
        const x = (projected.x + 1) * width / 2;
        const y = (1 - projected.y) * height / 2;
        const inFrame = x >= 15 && x <= width - 15 && y >= 15 && y <= height - 15 && Math.abs(projected.z) < 1;
        const facing = inFrame && !occludes(cameraPosition, point);
        if (element.hasAttribute("data-facing") !== facing) {
          element.toggleAttribute("data-facing", facing);
          button.disabled = !facing;
        }
        if (!facing) continue;
        visible = true;

        const margin = 6;
        const labelMin = margin + (side < 0 ? labelWidth : 0);
        const labelMax = width - margin - (side > 0 ? labelWidth : 0);
        const reach = THREE.MathUtils.clamp(width * .14, 23, 62);
        const endX = THREE.MathUtils.clamp(x + reach * side, labelMin, labelMax);
        const endY = THREE.MathUtils.clamp(y - (side < 0 ? 12 : 9), 13, height - 13);
        const elbowX = endX - side * Math.min(10, Math.abs(endX - x) / 2);
        element.style.setProperty("--marker-x", `${x.toFixed(2)}px`);
        element.style.setProperty("--marker-y", `${y.toFixed(2)}px`);
        element.style.setProperty("--label-x", `${endX.toFixed(2)}px`);
        element.style.setProperty("--label-y", `${endY.toFixed(2)}px`);
        path.setAttribute("d", `M${x.toFixed(2)} ${y.toFixed(2)} L${elbowX.toFixed(2)} ${endY.toFixed(2)} H${endX.toFixed(2)}`);
      }
      // Keep the reveal clock running while the figure turns through its back.
      if (visible) root.setAttribute("data-visible", "");
    },
  };
}
