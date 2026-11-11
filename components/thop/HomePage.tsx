"use client";

import { ReactLenis } from "lenis/react";
import { useMemo, useRef } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { PageLoader } from "./PageLoader";
import { Blueprint, Cellution, Centre, Contact, Continuum, Dox, Hero, JourneyIntro, ScrollJourney, Twin } from "./sections";
import type { Variant } from "./types";
import { useScrollReveal } from "./useScrollReveal";
import { useThopScenes } from "./useThopScenes";
import { VariantSwitcher } from "./VariantSwitcher";

const lenisOptions = {
  autoRaf: true,
  anchors: true,
  lerp: 0.08,
  smoothWheel: true,
  respectReducedMotion: true,
  stopInertiaOnNavigate: true,
};

export function HomePage({ variant }: { variant: Variant }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLCanvasElement>(null);
  const journey = useRef<HTMLCanvasElement>(null);
  const testOne = useRef<HTMLCanvasElement>(null);
  const testTwo = useRef<HTMLCanvasElement>(null);
  const testThree = useRef<HTMLCanvasElement>(null);
  const twin = useRef<HTMLCanvasElement>(null);
  const cell = useRef<HTMLCanvasElement>(null);
  const continuum = useRef<HTMLCanvasElement>(null);
  const centre = useRef<HTMLCanvasElement>(null);
  const refs = useMemo(
    () => ({ scene, journey, testOne, testTwo, testThree, twin, cell, continuum, centre }),
    [],
  );
  const { step, phase, status } = useThopScenes(refs);
  useScrollReveal(rootRef);

  return (
    <ReactLenis root options={lenisOptions}>
    <div className={`site variant-${variant}`} ref={rootRef}>
      <PageLoader />
      <Header />
      <main>
        <Hero canvasRef={scene} />
        <JourneyIntro />
        <ScrollJourney canvasRef={journey} step={step} phase={phase} />
        <Blueprint testOne={testOne} testTwo={testTwo} testThree={testThree} />
        <Twin canvasRef={twin} />
        <Dox />
        <Cellution canvasRef={cell} />
        <Continuum canvasRef={continuum} />
        <Centre canvasRef={centre} />
        <Contact />
      </main>
      <Footer />
      {status ? <p className="scene-status">{status}</p> : null}
      <VariantSwitcher current={variant} />
    </div>
    </ReactLenis>
  );
}
