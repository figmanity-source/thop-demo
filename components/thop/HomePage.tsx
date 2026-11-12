"use client";

import { useMemo, useRef } from "react";
import { SiteFrame } from "./SiteFrame";
import { Blueprint, Cellution, Centre, Contact, Continuum, Dox, Healthspan, Hero, HowCellution, JourneyIntro, ScrollJourney, Twin, WhyBiovity } from "./sections";
import type { Variant } from "./types";
import { useThopScenes } from "./useThopScenes";

export function HomePage({ variant }: { variant: Variant }) {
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
  const { step, phase, status } = useThopScenes(refs, variant);

  return (
    <SiteFrame variant={variant} loader>
      <main>
        <Hero canvasRef={scene} />
        <Healthspan />
        <WhyBiovity />
        <JourneyIntro />
        <ScrollJourney canvasRef={journey} step={step} phase={phase} />
        <Blueprint testOne={testOne} testTwo={testTwo} testThree={testThree} />
        <Twin canvasRef={twin} />
        <Dox />
        <Cellution canvasRef={cell} />
        <HowCellution />
        <Continuum canvasRef={continuum} />
        <Centre canvasRef={centre} />
        <Contact />
      </main>
      {status ? <p className="scene-status">{status}</p> : null}
    </SiteFrame>
  );
}
