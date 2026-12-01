import * as THREE from "three";

export function createStudioHdri() {
  const width = 512;
  const height = 256;
  const pixels = new Uint16Array(width * height * 4);
  const up = new THREE.Vector3(0, 1, 0);
  const panels = [
    { position: [-5, 2.2, 1.5], width: .3, height: .68, intensity: 7.2 },
    { position: [5, 1.1, 1.5], width: .125, height: .82, intensity: 5.4 },
    { position: [1, 3.5, -5], width: .63, height: .16, intensity: 6.2 },
    { position: [-3, .3, -2], width: .11, height: .64, intensity: 3.4 },
    { position: [0, -4, 2], width: .53, height: .22, intensity: .65 },
  ].map(({ position: [x, y, z], ...panel }) => {
    const direction = new THREE.Vector3(x, y, z).normalize();
    const right = new THREE.Vector3().crossVectors(up, direction).normalize();
    return { ...panel, direction, right, up: new THREE.Vector3().crossVectors(direction, right) };
  });
  const direction = new THREE.Vector3();
  const { smoothstep } = THREE.MathUtils;

  for (let y = 0; y < height; y++) {
    const latitude = ((y + .5) / height - .5) * Math.PI;
    const radius = Math.cos(latitude);
    const elevation = Math.sin(latitude);
    for (let x = 0; x < width; x++) {
      const longitude = ((x + .5) / width - .5) * 2 * Math.PI;
      direction.set(Math.cos(longitude) * radius, elevation, Math.sin(longitude) * radius);
      let radiance = .008 + .012 * Math.max(0, elevation);
      for (const panel of panels) {
        const depth = direction.dot(panel.direction);
        if (depth <= 0) continue;
        const edgeX = Math.abs(direction.dot(panel.right)) / (depth * panel.width);
        const edgeY = Math.abs(direction.dot(panel.up)) / (depth * panel.height);
        radiance += panel.intensity * (1 - smoothstep(Math.max(edgeX, edgeY), .92, 1));
      }
      const offset = (y * width + x) * 4;
      pixels[offset] = THREE.DataUtils.toHalfFloat(radiance * .96);
      pixels[offset + 1] = THREE.DataUtils.toHalfFloat(radiance * .98);
      pixels[offset + 2] = THREE.DataUtils.toHalfFloat(radiance);
      pixels[offset + 3] = THREE.DataUtils.toHalfFloat(1);
    }
  }

  const texture = new THREE.DataTexture(pixels, width, height, THREE.RGBAFormat, THREE.HalfFloatType);
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.colorSpace = THREE.LinearSRGBColorSpace;
  texture.minFilter = texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}
