// Page-scoped image assets for /new-home-demo (static imports, no files in /public needed).
import heroSpheres from "./assets/gen-hero-spheres.webp";
import chromeBubbles from "./assets/gen-chrome-bubbles.webp";
import chromeCapsule from "./assets/gen-chrome-capsule.webp";
import capsuleRow from "./assets/gen-capsule-row.webp";
import chromeHelix from "./assets/gen-chrome-helix.webp";
import discover from "./assets/discover-planetary-arc.webp";
import ribbons from "./assets/thop-wave-ribbons.webp";
import dox from "./assets/dox-luminous-curves.webp";
import cellution from "./assets/cellution-orbital-curves.webp";
import biology from "./assets/biology-luminous-curves.webp";

export const IMG = {
  heroSpheres: heroSpheres.src,
  chromeBubbles: chromeBubbles.src,
  chromeCapsule: chromeCapsule.src,
  capsuleRow: capsuleRow.src,
  chromeHelix: chromeHelix.src,
  curves: [discover.src, ribbons.src, dox.src, cellution.src, biology.src],
};
