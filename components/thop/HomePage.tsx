"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { SiteFrame } from "./SiteFrame";
import { Blueprint, Cellution, Centre, Contact, Continuum, Discover, Dox, FounderIntro, Healthspan, Hero, HeroV2, HERO_STAGE_COUNT, HomeFaq, HowCellution, JourneyIntro, ScrollJourney, TeamIntro, Twin, TwinFollowUp, WhyBiovity } from "./sections";
import { HERO_COPY_SWAP, type Variant } from "./types";
import { useThopScenes, type HeroSceneControl } from "./useThopScenes";

function useHeroSelection() {
  const lenis = useLenis();
  const spacer = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const sceneControl = useRef<HeroSceneControl>({ index: 0, storyIndex: 0, progress: 0, rotation: 0, interactive: false });
  const manual = useRef<number | null>(null);
  const preview = useRef<number | null>(null);
  const wheelStep = useRef<number | null>(null);
  const hoverTimer = useRef(0);
  const sync = useRef(() => {});
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const wrapper = spacer.current;
    const hero = stage.current;
    if (!wrapper || !hero) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const control = sceneControl.current;
    let target = control.index;
    let transition = 0;

    const update = () => {
      const bounds = wrapper.getBoundingClientRect();
      const distance = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      const nextProgress = Math.min(1, Math.max(0, -bounds.top / distance));
      if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) {
        manual.current = preview.current = wheelStep.current = null;
        window.clearTimeout(hoverTimer.current);
        control.rotation = 0;
      }
      if (control.progress !== nextProgress) {
        hero.style.setProperty("--hero-scroll-progress", `${nextProgress * 100}%`);
      }
      const scaled = nextProgress * HERO_STAGE_COUNT;
      const base = Math.min(HERO_STAGE_COUNT - 1, Math.floor(scaled));
      const advance = !motion.matches && scaled - base >= HERO_COPY_SWAP;
      const storyIndex = Math.min(HERO_STAGE_COUNT - 1, base + Number(advance));
      const override = preview.current ?? manual.current ?? wheelStep.current;
      control.progress = nextProgress;
      control.storyIndex = storyIndex;
      control.interactive = override !== null;
      const next = override ?? storyIndex;
      if (next === target) return;
      target = next;
      window.clearTimeout(transition);
      const commit = () => {
        control.index = next;
        setIndex(next);
        setVisible(true);
      };
      if (motion.matches || next === control.index) {
        commit();
      } else {
        setVisible(false);
        transition = window.setTimeout(commit, 180);
      }
    };
    sync.current = update;

    const releaseWheelStep = () => {
      if (wheelStep.current === null) return;
      wheelStep.current = null;
      update();
    };
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      const target = event.target;
      const bounds = hero.getBoundingClientRect();
      if (
        !(target instanceof Element) || !hero.contains(target) ||
        target.closest("button, a, .hero-step-cards") ||
        event.clientX < bounds.left + bounds.width * 0.66
      ) {
        releaseWheelStep();
        return;
      }
      wheelStep.current ??= control.index;
      const pixels = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1);
      control.rotation += Math.max(-120, Math.min(120, pixels)) * 0.005;
      update();
    };
    const onKey = (event: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) {
        releaseWheelStep();
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    motion.addEventListener("change", update);
    window.addEventListener("wheel", onWheel, { passive: true, capture: true });
    window.addEventListener("touchstart", releaseWheelStep, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      motion.removeEventListener("change", update);
      window.removeEventListener("wheel", onWheel, true);
      window.removeEventListener("touchstart", releaseWheelStep);
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(transition);
      window.clearTimeout(hoverTimer.current);
    };
  }, []);

  const previewStep = (next: number) => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => {
      preview.current = next;
      sync.current();
    }, 85);
  };

  const clearPreview = () => {
    window.clearTimeout(hoverTimer.current);
    if (preview.current === null) return;
    preview.current = null;
    sync.current();
  };

  const selectStep = (next: number, jump = false) => {
    window.clearTimeout(hoverTimer.current);
    preview.current = wheelStep.current = null;
    manual.current = next;
    sync.current();
    const wrapper = spacer.current;
    if (!jump || !wrapper) return;
    const top = wrapper.getBoundingClientRect().top + window.scrollY;
    const target = top + (next / HERO_STAGE_COUNT) * Math.max(0, wrapper.offsetHeight - window.innerHeight);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lenis) lenis.scrollTo(target, { immediate: reduced });
    else window.scrollTo({ top: target, behavior: reduced ? "instant" : "smooth" });
  };

  return { spacer, stage, sceneControl, index, visible, previewStep, clearPreview, selectStep };
}

export function HomePage({ variant, interactive = false }: { variant: Variant; interactive?: boolean }) {
  return (
    <SiteFrame variant={variant} loader>
      {interactive ? <InteractiveHomeContent variant={variant} /> : <HomeContent variant={variant} />}
    </SiteFrame>
  );
}

function InteractiveHomeContent({ variant }: { variant: Variant }) {
  const hero = useHeroSelection();
  return <HomeContent variant={variant} interactiveHero={hero} />;
}

function HomeContent({ variant, interactiveHero }: {
  variant: Variant;
  interactiveHero?: ReturnType<typeof useHeroSelection>;
}) {
  const redesignedSections = Boolean(interactiveHero) && variant === "dark";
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
  const { step, phase, status } = useThopScenes(refs, variant, interactiveHero?.sceneControl);

  return (
    <>
      <main id="home-content">
        {interactiveHero ? <HeroV2 canvasRef={scene} premiumCards={variant === "dark"} {...interactiveHero} /> : <Hero canvasRef={scene} />}
        <Healthspan />
        <WhyBiovity />
        <JourneyIntro redesigned={redesignedSections} />
        <ScrollJourney canvasRef={journey} step={step} phase={phase} />
        <Discover redesigned={redesignedSections} />
        <Blueprint testOne={testOne} testTwo={testTwo} testThree={testThree} />
        <Twin canvasRef={twin} />
        <Dox redesigned={redesignedSections} />
        <Cellution canvasRef={cell} />
        <HowCellution redesigned={redesignedSections} />
        <Continuum canvasRef={continuum} redesigned={redesignedSections} />
        <TwinFollowUp redesigned={redesignedSections} />
        <FounderIntro />
        <TeamIntro />
        <Centre canvasRef={centre} />
        <HomeFaq redesigned={redesignedSections} />
        <Contact />
      </main>
      {status ? <p className="scene-status">{status}</p> : null}
    </>
  );
}
