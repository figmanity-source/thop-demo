"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { SiteFrame } from "./SiteFrame";
import { LiquidGlassEffects } from "@/components/ui/LiquidGlassButton";
import { Blueprint, Cellution, Centre, Contact, Continuum, Discover, Dox, FounderIntro, Healthspan, Hero, HeroV2, HERO_STAGE_COUNT, LandingHero, ThopSteps, HomeFaq, HowCellution, JourneyIntro, ScrollJourney, TeamIntro, Twin, TwinFollowUp, WhyBiovity } from "./sections";
import { HERO_COPY_SWAP, type Variant } from "./types";
import { useThopScenes, type HeroSceneControl } from "./useThopScenes";
import { useCinematicChapters, type ChapterProgress } from "./useCinematicChapters";

function useHeroSelection(split: boolean, naturalStepNavigation: boolean) {
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  lenisRef.current = lenis;
  const spacer = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const sceneControl = useRef<HeroSceneControl>({ index: split ? 1 : 0, targetIndex: split ? 1 : 0, progress: 0, rotation: 0, storyVisible: false });
  const manual = useRef<number | null>(null);
  const preview = useRef<number | null>(null);
  const wheelStep = useRef<number | null>(null);
  const hoverTimer = useRef(0);
  const sync = useRef(() => {});
  const [index, setIndex] = useState(split ? 1 : 0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const wrapper = spacer.current;
    const hero = stage.current;
    if (!wrapper || !hero) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const control = sceneControl.current;
    let target = control.index;
    let transition = 0;
    let landingFrame = 0;
    let landingAdvanceUsed = false;
    const snapSteps = split && !naturalStepNavigation;
    const lastStep = HERO_STAGE_COUNT - 1;
    let snapUntil = 0;
    let lastWheel = -Infinity;
    let touch: { x: number; y: number; handled: boolean } | undefined;

    const snap = (direction: number, distance: number, consume: () => void, wheel = false) => {
      if (lenisRef.current?.isStopped) return;
      const { top, bottom } = wrapper.getBoundingClientRect();
      const span = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      const position = -top;
      const now = performance.now();
      const wheelBurst = wheel && now - lastWheel < 170;
      if (position < -distance || position > span + distance || bottom <= 0) return;
      if (now < snapUntil || wheelBurst) {
        if (wheel) lastWheel = now;
        consume();
        return;
      }
      const step = Math.round(position / span * (lastStep - 1)) + 1;
      const next = position < -2 && direction > 0 ? 1
        : position > span + 2 && direction < 0 ? lastStep : step + direction;
      if (next < 1 || next > lastStep) return;
      if (wheel) lastWheel = now;
      consume();
      snapUntil = now + (motion.matches ? 200 : 1050);
      const destination = window.scrollY + top + span * (next - 1) / (lastStep - 1);
      const scroll = lenisRef.current;
      if (scroll) scroll.scrollTo(destination, { duration: .45, immediate: motion.matches });
      else window.scrollTo({ top: destination, behavior: motion.matches ? "instant" : "smooth" });
    };

    const update = () => {
      const bounds = wrapper.getBoundingClientRect();
      const distance = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      control.storyVisible = bounds.top < window.innerHeight * .76 && bounds.bottom > 0;
      const nextProgress = Math.min(1, Math.max(0, -bounds.top / distance));
      if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) {
        manual.current = preview.current = wheelStep.current = null;
        window.clearTimeout(hoverTimer.current);
        control.rotation = 0;
      }
      if (control.progress !== nextProgress) {
        hero.style.setProperty("--hero-scroll-progress", `${nextProgress * 100}%`);
      }
      const scaled = nextProgress * (split ? HERO_STAGE_COUNT - 1 : HERO_STAGE_COUNT);
      const base = Math.min(HERO_STAGE_COUNT - 1, Math.floor(scaled));
      const advance = !motion.matches && scaled - base >= HERO_COPY_SWAP;
      const storyIndex = snapSteps ? Math.round(nextProgress * (lastStep - 1)) + 1
        : Math.min(lastStep, base + (split ? 1 : Number(advance)));
      const override = preview.current ?? manual.current ?? wheelStep.current;
      control.progress = nextProgress;
      const next = override ?? storyIndex;
      if (next === target) return;
      target = next;
      control.targetIndex = next;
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
      if (snapSteps) {
        const pixels = Math.abs(event.deltaY) * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1);
        snap(Math.sign(event.deltaY), pixels, () => {
          event.preventDefault();
          event.stopImmediatePropagation();
        }, true);
        return;
      }
      if (split) {
        const landing = wrapper.previousElementSibling;
        if (naturalStepNavigation || landingAdvanceUsed || motion.matches || window.innerWidth <= 850 || window.scrollY > 16 || event.deltaY < 0 ||
          !(event.target instanceof Node) || !landing?.contains(event.target)) return;
        landingAdvanceUsed = true;
        landingFrame = window.requestAnimationFrame(() => {
          const top = wrapper.getBoundingClientRect().top + window.scrollY;
          if (lenisRef.current) lenisRef.current.scrollTo(top, { duration: .68 });
          else window.scrollTo({ top, behavior: "smooth" });
        });
        return;
      }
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
      if (snapSteps && ["ArrowUp", "ArrowDown", "PageUp", "PageDown", " "].includes(event.key) &&
        !(event.target instanceof HTMLElement && event.target.closest("input, textarea, select, button, a, [contenteditable]"))) {
        const backward = event.key === "ArrowUp" || event.key === "PageUp" || (event.key === " " && event.shiftKey);
        snap(backward ? -1 : 1, event.key.startsWith("Arrow") ? 40 : window.innerHeight, () => event.preventDefault());
      }
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) {
        releaseWheelStep();
      }
    };
    const onTouchStart = (event: TouchEvent) => {
      releaseWheelStep();
      const point = event.touches[0];
      touch = point && event.touches.length === 1 ? { x: point.clientX, y: point.clientY, handled: false } : undefined;
    };
    const onTouchMove = (event: TouchEvent) => {
      if (!touch || event.touches.length !== 1 || !event.cancelable) return;
      if (touch.handled) {
        event.preventDefault();
        event.stopImmediatePropagation();
        return;
      }
      const point = event.touches[0];
      const delta = touch.y - point.clientY;
      if (Math.abs(delta) <= Math.max(5, Math.abs(point.clientX - touch.x))) return;
      snap(Math.sign(delta), Math.abs(delta) + 24, () => {
        event.preventDefault();
        event.stopImmediatePropagation();
        if (touch) touch.handled = true;
      });
    };
    const onTouchEnd = (event: TouchEvent) => {
      if (touch?.handled) event.stopImmediatePropagation();
      touch = undefined;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    motion.addEventListener("change", update);
    window.addEventListener("wheel", onWheel, { passive: !snapSteps, capture: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    if (snapSteps) {
      window.addEventListener("touchmove", onTouchMove, { passive: false, capture: true });
      window.addEventListener("touchend", onTouchEnd, true);
      window.addEventListener("touchcancel", onTouchEnd, true);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      motion.removeEventListener("change", update);
      window.removeEventListener("wheel", onWheel, true);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove, true);
      window.removeEventListener("touchend", onTouchEnd, true);
      window.removeEventListener("touchcancel", onTouchEnd, true);
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(transition);
      window.cancelAnimationFrame(landingFrame);
      window.clearTimeout(hoverTimer.current);
    };
  }, [split, naturalStepNavigation]);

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
    manual.current = split ? null : next;
    sync.current();
    const wrapper = spacer.current;
    if (!jump || !wrapper) return;
    const top = wrapper.getBoundingClientRect().top + window.scrollY;
    const snapSteps = split && !naturalStepNavigation;
    const fraction = snapSteps ? (next - 1) / (HERO_STAGE_COUNT - 2)
      : split ? (next - 1 + (next === 1 ? 0 : .12)) / (HERO_STAGE_COUNT - 1) : next / HERO_STAGE_COUNT;
    const target = top + fraction * Math.max(0, wrapper.offsetHeight - window.innerHeight);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lenis) lenis.scrollTo(target, { immediate: reduced || snapSteps });
    else window.scrollTo({ top: target, behavior: reduced || snapSteps ? "instant" : "smooth" });
  };

  return { spacer, stage, sceneControl, index, visible, previewStep, clearPreview, selectStep };
}

export function HomePage({ variant, interactive = false, naturalStepNavigation = false }: { variant: Variant; interactive?: boolean; naturalStepNavigation?: boolean }) {
  return (
    <SiteFrame variant={variant} loader>
      {interactive ? <InteractiveHomeContent variant={variant} naturalStepNavigation={naturalStepNavigation} /> : <HomeContent variant={variant} />}
    </SiteFrame>
  );
}

function InteractiveHomeContent({ variant, naturalStepNavigation }: { variant: Variant; naturalStepNavigation: boolean }) {
  const hero = useHeroSelection(variant === "dark", naturalStepNavigation);
  return <HomeContent variant={variant} interactiveHero={hero} naturalStepNavigation={naturalStepNavigation} />;
}

function HomeContent({ variant, interactiveHero, naturalStepNavigation = false }: {
  variant: Variant;
  interactiveHero?: ReturnType<typeof useHeroSelection>;
  naturalStepNavigation?: boolean;
}) {
  const redesignedSections = Boolean(interactiveHero) && variant === "dark";
  const mainHomepage = redesignedSections && !naturalStepNavigation;
  const scene = useRef<HTMLCanvasElement>(null);
  const healthspanPill = useRef<HTMLCanvasElement>(null);
  const healthspanProgress = useRef(0);
  const journey = useRef<HTMLCanvasElement>(null);
  const testOne = useRef<HTMLCanvasElement>(null);
  const testTwo = useRef<HTMLCanvasElement>(null);
  const testThree = useRef<HTMLCanvasElement>(null);
  const twin = useRef<HTMLCanvasElement>(null);
  const cell = useRef<HTMLCanvasElement>(null);
  const continuum = useRef<HTMLCanvasElement>(null);
  const centre = useRef<HTMLCanvasElement>(null);
  const main = useRef<HTMLElement>(null);
  const chapterProgress = useRef<ChapterProgress>({});
  const opening = useRef<HTMLCanvasElement>(null);
  const assessment = useRef<HTMLCanvasElement>(null);
  const preparation = useRef<HTMLCanvasElement>(null);
  useCinematicChapters(main, chapterProgress, mainHomepage);
  const refs = useMemo(
    () => ({ scene, healthspanPill, journey, testOne, testTwo, testThree, twin, cell, continuum, centre, opening, assessment, preparation }),
    [],
  );
  const { step, phase, status } = useThopScenes(refs, variant, interactiveHero?.sceneControl, redesignedSections, mainHomepage ? healthspanProgress : undefined, mainHomepage ? chapterProgress : undefined);
  const Chapters = mainHomepage ? "div" : Fragment;

  return (
    <>
      <main id="home-content" className={mainHomepage ? "main-homepage" : undefined} ref={main}>
        {interactiveHero ? (redesignedSections ? (
          <>
            <LandingHero selectStep={interactiveHero.selectStep} />
            <ThopSteps canvasRef={scene} glassNavigation={naturalStepNavigation} {...interactiveHero} />
          </>
        ) : <HeroV2 canvasRef={scene} premiumCards={false} {...interactiveHero} />) : <Hero canvasRef={scene} />}
        <Healthspan pill={mainHomepage ? { canvas: healthspanPill, progress: healthspanProgress } : undefined} />
        <Chapters {...(mainHomepage ? { className: "cinematic-chapters" } : {})}>
        {mainHomepage ? (
          <div className="cinematic-opening">
            <WhyBiovity />
            <JourneyIntro redesigned />
            <div className="cinematic-opening-visual" aria-hidden="true"><canvas ref={opening} /></div>
          </div>
        ) : <><WhyBiovity /><JourneyIntro redesigned={redesignedSections} /></>}
        {!redesignedSections && <ScrollJourney canvasRef={journey} step={step} phase={phase} />}
        <Discover redesigned={redesignedSections} featured={mainHomepage} sculpture={mainHomepage ? assessment : undefined} />
        <Blueprint testOne={testOne} testTwo={testTwo} testThree={testThree} />
        <Twin canvasRef={twin} />
        <Dox redesigned={redesignedSections} featured={mainHomepage} sculpture={mainHomepage ? preparation : undefined} />
        <Cellution canvasRef={cell} featured={redesignedSections && !naturalStepNavigation} />
        <HowCellution redesigned={redesignedSections} featured={redesignedSections && !naturalStepNavigation} />
        <Continuum canvasRef={continuum} redesigned={redesignedSections} featured={redesignedSections && !naturalStepNavigation} />
        <TwinFollowUp redesigned={redesignedSections} featured={redesignedSections && !naturalStepNavigation} />
        <FounderIntro />
        <TeamIntro />
        <Centre canvasRef={centre} />
        <HomeFaq redesigned={redesignedSections} featured={redesignedSections && !naturalStepNavigation} />
        <Contact />
        </Chapters>
      </main>
      {mainHomepage ? <LiquidGlassEffects scope=".site" /> : null}
      {status ? <p className="scene-status">{status}</p> : null}
    </>
  );
}
