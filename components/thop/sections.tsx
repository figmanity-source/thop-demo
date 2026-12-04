"use client";

import { CONTINUUM_MARKERS } from "./continuumInfographic";
import { ThopInfographic } from "./ThopInfographic";

import Image from "next/image";
import { Bone, Brain, CalendarDays, ChartNoAxesColumnIncreasing, ChevronDown, ClipboardList, Clock, Dna, Droplet, HeartPulse, Hourglass, Layers, Leaf, MapPin, MessageCircle, Network, ShieldPlus, TestTube, TrendingUp, UserRound, Users, Waves } from "lucide-react";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { EnquireButton } from "./EnquireButton";
import { HighlightLines } from "./PageParts";
import { ArrowIcon } from "./icons";
import { HealthspanSection } from "./healthspan/HealthspanSection";
import { hrefFor } from "./paths";
import { HERO_COPY_SWAP, JOURNEY_STAGES } from "./types";
import { whatsAppHref } from "./WhatsAppButton";

type CanvasRef = RefObject<HTMLCanvasElement | null>;

function MotionHeading({
  as: Tag = "h2",
  className,
  lines,
}: {
  as?: "h1" | "h2";
  className?: string;
  lines: ReactNode[];
}) {
  return (
    <Tag className={className ? `motion-heading ${className}` : "motion-heading"}>
      <HighlightLines lines={lines} />
    </Tag>
  );
}

function Display({ lines }: { lines: string[] }) {
  return <MotionHeading className="display" lines={lines} />;
}

function SectionHead({ children }: { children: ReactNode }) {
  return <div className="section-head motion-eyebrow">{children}</div>;
}

const HERO_STEPS = [
  {
    tag: "BIOVITY · BIOLOGICAL LONGEVITY CENTRE · MUMBAI",
    left: "Your biology is your greatest asset.",
    right: ["Understand it.", "Invest in it."],
    body: "THOP is our five-step journey to help you live longer, and live well. First, we understand your body. Then we build a plan around it. And we stay with you as you change.",
    center: "THOP",
    sub: "THE HUMAN OPTIMISATION PROTOCOL",
  },
  {
    tag: "STEP 01 · DISCOVER",
    left: "We get to know you.",
    right: ["Your journey starts", "with a conversation."],
    body: "You meet our clinical team in a private room. We listen to your story, your health history and your goals. Together, we agree your next step.",
    center: "DISCOVER",
    cardLabel: "Discover",
    cardDescription: "We get to know you.",
    sub: "01 / 05",
  },
  {
    tag: "STEP 02 · BIOBLUEPRINT",
    left: "We map your biology.",
    right: ["Three simple tests.", "One clearer picture."],
    body: "Before we change anything, we measure. A fingertip Cell Score scan, blood tests and a NutriDNA cheek swab help us understand how your body is doing today.",
    center: "BIOBLUEPRINT",
    cardLabel: "BioBlueprint",
    cardDescription: "We map your biology.",
    sub: "02 / 05",
  },
  {
    tag: "STEP 03 · DOX",
    left: "We prepare your body.",
    right: ["Nutrition and", "liver support."],
    body: "DOX has two parts, built from your BIOBLUEPRINT results: a personalised nutrition plan and ANF sessions at the Centre, provided by the clinical team.",
    center: "DOX",
    cardLabel: "DOX",
    cardDescription: "We prepare your body.",
    sub: "03 / 05",
  },
  {
    tag: "STEP 04 · CELLUTION",
    left: "Your own cells, working for you.",
    right: ["A specialist-led", "clinical pathway."],
    body: "CELLUTION uses your own blood-derived growth factors and bone marrow concentrate, when a specialist confirms that the programme is suitable for you.",
    center: "CELLUTION",
    cardLabel: "Cellution",
    cardDescription: "Your own cells, working for you.",
    sub: "04 / 05",
  },
  {
    tag: "STEP 05 · CONTINUUM",
    left: "We stay with you.",
    right: ["Your biology", "keeps changing."],
    body: "CONTINUUM is a year of follow-up as a private membership, with re-tests, Biological Twin updates, lifestyle check-ins and specialist reviews when needed.",
    center: "CONTINUUM",
    cardLabel: "Continuum",
    cardDescription: "We stay with you.",
    sub: "05 / 05",
  },
] as const;

export const HERO_STAGE_COUNT = HERO_STEPS.length;
const [, ...SELECTABLE_HERO_STEPS] = HERO_STEPS;

export function Hero({ canvasRef }: { canvasRef: CanvasRef }) {
  const spacerRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(0);
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const step = HERO_STEPS[shown] ?? HERO_STEPS[0];

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer = 0;
    const update = () => {
      const spacer = spacerRef.current;
      if (!spacer) return;
      const distance = spacer.offsetHeight - window.innerHeight;
      const target = Math.min(1, Math.max(0, -spacer.getBoundingClientRect().top / Math.max(distance, 1)));
      setProgress(target);
      const count = HERO_STEPS.length;
      const scaled = target * count;
      const base = Math.min(count - 1, Math.floor(Math.min(scaled, count - 0.0001)));
      const local = scaled - base;
      const next = !reduced && base < count - 1 && local >= HERO_COPY_SWAP ? base + 1 : base;
      setIndex((current) => {
        if (current === next) return current;
        window.clearTimeout(timer);
        if (reduced) {
          setShown(next);
          setVisible(true);
          return next;
        }
        setVisible(false);
        timer = window.setTimeout(() => {
          setShown(next);
          setVisible(true);
        }, 180);
        return next;
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.clearTimeout(timer);
    };
  }, []);

  const jump = (stepIndex: number) => {
    const spacer = spacerRef.current;
    if (!spacer) return;
    const top = spacer.getBoundingClientRect().top + window.scrollY;
    const distance = spacer.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (stepIndex / HERO_STEPS.length) * distance, behavior: "smooth" });
  };

  return (
    <div className="hero-scroll" ref={spacerRef}>
      <section className="hero hero-stage" id="top">
        <canvas ref={canvasRef} id="scene" aria-label="Metallic biological sculpture" />
        <div className={`stage-copy stage-left${visible ? "" : " is-out"}`}>
          <div className="stage-eyebrow">{step.tag}</div>
          <h1>{step.left}</h1>
          <p>{step.body}</p>
        </div>
        <div className={`stage-copy stage-right${visible ? "" : " is-out"}`}>
          <h2>
            {step.right[0]}
            <br />
            {step.right[1]}
          </h2>
          <EnquireButton className="pill fill" interest="THOP">
            BEGIN YOUR JOURNEY <ArrowIcon />
          </EnquireButton>
        </div>
        <div className="stage-steps">
          {HERO_STEPS.slice(1).map((item, itemIndex) => (
            <button
              key={item.center}
              type="button"
              className={index === itemIndex + 1 ? "active" : undefined}
              aria-label={item.center}
              aria-current={index === itemIndex + 1 ? "step" : undefined}
              onClick={() => jump(itemIndex + 1)}
            >
              {String(itemIndex + 1).padStart(2, "0")}
            </button>
          ))}
        </div>
        <div className="stage-center">
          <strong>{step.center}</strong>
          <span>{step.sub}</span>
        </div>
        <p className="stage-hint">SCROLL TO EXPLORE</p>
        <div className="stage-progress" aria-hidden="true">
          <i style={{ width: `${progress * 100}%` }} />
        </div>
      </section>
    </div>
  );
}

function PremiumStepLabel({ step, index }: { step: (typeof SELECTABLE_HERO_STEPS)[number]; index: number }) {
  return (
    <>
      <span className="hero-card-number">{String(index).padStart(2, "0")}</span>
      <span className="hero-card-art" aria-hidden="true" />
      <span className="hero-card-title">{step.cardLabel}</span>
      <span className="hero-card-description">{step.cardDescription}</span>
      <span className="hero-card-arrow" aria-hidden="true"><ArrowIcon /></span>
    </>
  );
}

export function LandingHero({ selectStep }: { selectStep: (index: number, jump: boolean) => void }) {
  const intro = HERO_STEPS[0];
  return (
    <section id="top" className="hero-stage-v2 hero-premium-cards thop-landing">
      <div className="thop-landing-main">
        <div className="thop-landing-intro">
          <div className="stage-eyebrow">{intro.tag}</div>
          <h1>{intro.left}</h1>
          <h2 className="thop-landing-supporting-heading">{intro.right.join(" ")}</h2>
          <p>{intro.body}</p>
          <EnquireButton className="pill fill">BEGIN YOUR JOURNEY <ArrowIcon /></EnquireButton>
        </div>
        <div className="thop-landing-callout">
          <strong>{intro.center}</strong>
          <div className="thop-landing-protocol">{intro.sub}</div>
        </div>
      </div>
      <div className="hero-step-cards" role="group" aria-label="Explore the five THOP steps" data-lenis-prevent-horizontal="">
        {SELECTABLE_HERO_STEPS.map((item, index) => (
          <button key={item.center} type="button" onClick={() => selectStep(index + 1, true)}>
            <PremiumStepLabel step={item} index={index + 1} />
          </button>
        ))}
      </div>
    </section>
  );
}

export function ThopSteps({ canvasRef, spacer, stage, index, visible, selectStep, glassNavigation }: {
  canvasRef: CanvasRef;
  spacer: RefObject<HTMLDivElement | null>;
  stage: RefObject<HTMLElement | null>;
  index: number;
  visible: boolean;
  selectStep: (index: number, jump: boolean) => void;
  glassNavigation: boolean;
}) {
  const step = HERO_STEPS[index] ?? HERO_STEPS[1];
  const fade = visible ? "" : " is-out";
  const discover = step.center === "DISCOVER";
  const cardsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = cardsRef.current;
    const active = row?.querySelector<HTMLButtonElement>("button[aria-current]");
    if (!row || !active) return;
    const viewport = row.getBoundingClientRect();
    const bounds = active.getBoundingClientRect();
    if (bounds.left < viewport.left || bounds.right > viewport.right) {
      row.scrollLeft += bounds.left - viewport.left - 12;
    }
  }, [index]);
  return (
    <div className="hero-scroll thop-steps-scroll" ref={spacer}>
      <section id="thop-steps" className={`thop-steps-stage${glassNavigation ? " hero-stage-v2 hero-premium-cards thop-steps-with-cards" : ""}`} data-discover={discover || undefined} ref={stage} aria-label="The five THOP steps">
        <div className={`thop-step-heading stage-copy${fade}`}>
          <div className="stage-eyebrow">{step.tag}</div>
          <h2>{step.left}</h2>
        </div>
        <div className="thop-step-figure">
          <canvas ref={canvasRef} id="scene" aria-label="Rotating human figure" />
          {glassNavigation ? (
            <div className="continuum-infographic" role="group" aria-label="Anatomical indicators">
              {CONTINUUM_MARKERS.map(({ label, side }, index) => (
                <div key={label} className="continuum-marker" data-side={side < 0 ? "left" : "right"} style={{ "--marker-delay": `${index * 45}ms` } as React.CSSProperties}>
                  <svg className="continuum-connector" aria-hidden="true">
                    <path pathLength="1" />
                  </svg>
                  <span className="continuum-marker-label" aria-hidden="true">{label}</span>
                  <button type="button" aria-label={label} aria-pressed="false" disabled />
                </div>
              ))}
            </div>
          ) : <ThopInfographic />}
        </div>
        <div className={`thop-step-description stage-copy${fade}`}>
          {discover && <MessageCircle className="thop-discover-icon" size={18} strokeWidth={1.4} aria-hidden="true" />}
          <h3>{step.right.join(" ")}</h3>
          <p>{step.body}</p>
        </div>
        <div className={glassNavigation ? "hero-step-cards thop-step-cards" : "thop-step-control"} ref={cardsRef} role="group" aria-label="THOP steps"
          data-lenis-prevent-horizontal={glassNavigation ? "" : undefined}>
          {SELECTABLE_HERO_STEPS.map((item, i) => (
            <button key={item.center} type="button" aria-label={item.cardLabel}
              aria-current={index === i + 1 ? "step" : undefined} onClick={() => selectStep(i + 1, true)}>
              {glassNavigation ? <PremiumStepLabel step={item} index={i + 1} /> : String(i + 1).padStart(2, "0")}
            </button>
          ))}
        </div>
        {glassNavigation && (
          <div className="stage-progress" aria-hidden="true">
            <i style={{ width: "var(--hero-scroll-progress, 0%)" }} />
          </div>
        )}
      </section>
    </div>
  );
}

export function HeroV2({
  canvasRef,
  premiumCards,
  spacer,
  stage,
  index,
  visible,
  previewStep,
  clearPreview,
  selectStep,
}: {
  canvasRef: CanvasRef;
  premiumCards: boolean;
  spacer: RefObject<HTMLDivElement | null>;
  stage: RefObject<HTMLElement | null>;
  index: number;
  visible: boolean;
  previewStep: (index: number) => void;
  clearPreview: () => void;
  selectStep: (index: number, jump?: boolean) => void;
}) {
  const step = HERO_STEPS[index] ?? HERO_STEPS[0];
  const fadeClass = visible ? "" : " is-out";
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const row = cardsRef.current;
    const card = row?.querySelector('[aria-current="step"]');
    if (!row || !card) return;
    const viewport = row.getBoundingClientRect();
    const bounds = card.getBoundingClientRect();
    if (bounds.right <= viewport.left || bounds.left >= viewport.right) {
      row.scrollLeft += bounds.left - viewport.left;
    }
  }, [index]);

  return (
    <div className="hero-scroll hero-scroll-interactive" ref={spacer}>
      <section className={`hero hero-stage hero-stage-v2${premiumCards ? " hero-premium-cards" : ""}`} id="top" ref={stage}>
        <canvas ref={canvasRef} id="scene" aria-label="Metallic biological sculpture" />
        <div className={`stage-copy stage-left${fadeClass}`}>
          <div className="stage-eyebrow">{step.tag}</div>
          <h1>{step.left}</h1>
          <p>{step.body}</p>
        </div>
        <div className={`stage-copy stage-right${fadeClass}`}>
          <h2>
            {step.right[0]}
            <br />
            {step.right[1]}
          </h2>
          <EnquireButton className="pill fill" interest="THOP">
            BEGIN YOUR JOURNEY <ArrowIcon />
          </EnquireButton>
        </div>
        <div className="stage-steps">
          {SELECTABLE_HERO_STEPS.map((item, itemIndex) => (
            <button
              key={item.center}
              type="button"
              className={index === itemIndex + 1 ? "active" : undefined}
              aria-label={item.center}
              aria-current={index === itemIndex + 1 ? "step" : undefined}
              onClick={() => selectStep(itemIndex + 1, true)}
            >
              {String(itemIndex + 1).padStart(2, "0")}
            </button>
          ))}
        </div>
        <div className={`stage-center${fadeClass}`}>
          <strong>{step.center}</strong>
          <span>{step.sub}</span>
        </div>
        {!premiumCards && <p className="stage-hint">SCROLL TO EXPLORE</p>}
        <div className="hero-step-cards" ref={cardsRef} role="group" aria-label="THOP stages" onPointerLeave={clearPreview}>
          {SELECTABLE_HERO_STEPS.map((item, itemIndex) => {
            const stepIndex = itemIndex + 1;
            return (
              <button
                key={item.center}
                type="button"
                aria-current={index === stepIndex ? "step" : undefined}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse" && window.matchMedia("(any-hover: hover)").matches) {
                    previewStep(stepIndex);
                  }
                }}
                onClick={() => selectStep(stepIndex)}
              >
                {premiumCards ? (
                  <PremiumStepLabel step={item} index={stepIndex} />
                ) : (
                  <>
                    <span>{String(stepIndex).padStart(2, "0")}</span>
                    {item.cardLabel}
                  </>
                )}
              </button>
            );
          })}
        </div>
        <div className="stage-progress" aria-hidden="true">
          <i style={{ width: "var(--hero-scroll-progress, 0%)" }} />
        </div>
      </section>
    </div>
  );
}

export function Healthspan({ pill }: Parameters<typeof HealthspanSection>[0]) {
  return <HealthspanSection pill={pill} />;
}

export function WhyBiovity() {
  return (
    <section className="section section-pad why" id="why">
      <SectionHead>WHY BIOVITY</SectionHead>
      <Display lines={["Your body works as one.", "Your care should too."]} />
      <p className="body">
        Most healthcare today is split up. One doctor for your heart. Another for your hormones. A pile of reports that never quite connect. At BIOVITY, we look at the whole picture. We bring your tests, your history and your goals together. Then we build one clear plan, with qualified doctors.
      </p>
      <p className="why-statement">Not another treatment menu. One connected journey.</p>
    </section>
  );
}

export function JourneyIntro({ redesigned = false }: { redesigned?: boolean }) {
  return (
    <div className={`journey-intro${redesigned ? " journey-banner" : ""}`} id="journey">
      <span className="content-anchor" id="five-steps" />
      <div className={redesigned ? "journey-banner-title" : undefined}>
        <div className="eyebrow motion-eyebrow">THE HUMAN OPTIMISATION PROTOCOL</div>
        <MotionHeading lines={["THOP: The Human", "Optimisation Protocol."]} />
      </div>
      <div className={redesigned ? "journey-banner-copy" : undefined}>
        <p>THOP is how we work with every person. There are five steps. Each one builds on the one before. You always know where you are, and what comes next.</p>
        <a className="pill" href={redesigned ? "#thop-steps" : "#scrollJourney"}>SEE THE FIVE STEPS <ArrowIcon /></a>
      </div>
    </div>
  );
}

export function ScrollJourney({
  canvasRef,
  step,
  phase,
}: {
  canvasRef: CanvasRef;
  step: number;
  phase: "exit" | "enter";
}) {
  const stage = JOURNEY_STAGES[step] ?? JOURNEY_STAGES[0];
  return (
    <section className="scroll" id="scrollJourney">
      <div className="sticky">
        <canvas ref={canvasRef} id="journeyScene" aria-label="Scroll-driven interactive THOP 3D stages" />
        <div className={`journey-copy${phase === "exit" ? " step-exit" : " step-enter"}`} aria-live="polite">
          <div className="eyebrow">THE THOP JOURNEY / 01—05</div>
          <div className="number" id="stepNumber">
            {String(step + 1).padStart(2, "0")}
          </div>
          <h2 id="stepTitle">{stage.title}</h2>
          <p id="stepText">{stage.text}</p>
          <div className="progress" id="progress">
            {JOURNEY_STAGES.map((item, index) => (
              <i key={item.title} className={index <= step ? "active" : undefined} aria-hidden="true" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Blueprint({
  testOne,
  testTwo,
  testThree,
}: {
  testOne: CanvasRef;
  testTwo: CanvasRef;
  testThree: CanvasRef;
}) {
  return (
    <section className="section dark section-pad blueprint" id="blueprint">
      <span className="content-anchor" id="bioblueprint" />
      <div className="reveal">
        <SectionHead>STEP 02 · BIOBLUEPRINT</SectionHead>
        <Display lines={["We map", "your biology."]} />
        <p className="body">
          Before we change anything, we measure. Three simple tests show us how your body is really doing today.
        </p>
        <a className="pill" href="#twin">
          BUILD YOUR BIOBLUEPRINT <ArrowIcon />
        </a>
        <p className="fine-print">
          The fingertip scan uses patent-pending Spectral Rai Technology, taking more than 700,000 light measurements in one reading.
        </p>
      </div>
      <div className="test-grid reveal">
        <div className="test">
          <small>TEST 1 · 15 SECONDS</small>
          <canvas ref={testOne} className="card3d" id="testOne" aria-label="Chrome cellular orb" />
          <b className="with-icon">CELL SCORE <ArrowIcon size={12} /></b>
        </div>
        <div className="test">
          <small>TEST 2 · ONE BLOOD DRAW</small>
          <canvas ref={testTwo} className="card3d" id="testTwo" aria-label="Chrome molecule cluster" />
          <b className="with-icon">BLOOD PICTURE <ArrowIcon size={12} /></b>
        </div>
        <div className="test">
          <small>TEST 3 · ONE CHEEK SWAB</small>
          <canvas ref={testThree} className="card3d" id="testThree" aria-label="Chrome DNA helix" />
          <b className="with-icon">GENETIC BLUEPRINT <ArrowIcon size={12} /></b>
        </div>
      </div>
      <ol className="step-list blueprint-test-details">
        <li><strong>01</strong><div><h3>TEST 1 · CELL SCORE</h3><p>A fingertip scan. Rest your fingertip on a scanner for about 15 seconds. It reads your carotenoids: the antioxidants that help protect your cells. No blood. No needles.</p></div></li>
        <li><strong>02</strong><div><h3>TEST 2 · BLOOD PICTURE</h3><p>One blood draw. We check a wide panel of longevity and stem cell markers. It shows how your metabolism, organs and cells are working right now.</p></div></li>
        <li><strong>03</strong><div><h3>TEST 3 · GENETIC BLUEPRINT</h3><p>A quick cheek swab. NutriDNA by Strand Life Sciences reads how your genes affect food, weight, exercise, inflammation and sleep. The full report runs to around 200 pages. We turn it into a few clear actions.</p></div></li>
      </ol>
    </section>
  );
}

export function Twin({ canvasRef }: { canvasRef: CanvasRef }) {
  return (
    <section className="section dark section-pad twin" id="twin">
      <div className="metrics reveal">
        <div className="metric">
          <small>CELLULAR AGE</small>
          <strong>34.2</strong>
        </div>
        <div className="metric">
          <small>METABOLIC SCORE</small>
          <strong>87</strong>
        </div>
        <div className="metric">
          <small>INFLAMMATION INDEX</small>
          <strong>0.9</strong>
        </div>
        <small className="sample-note">ILLUSTRATIVE SAMPLE DATA ONLY</small>
      </div>
      <div className="twin-visual reveal">
        <canvas ref={canvasRef} className="section3d" id="twinCanvas" aria-label="Animated 3D biological data core and diagnostic gyroscope" />
        <span className="floating-label">DIGITAL TWIN / SAMPLE DATA</span>
      </div>
      <div className="twin-copy reveal">
        <SectionHead>YOUR BIOLOGICAL TWIN</SectionHead>
        <Display lines={["Meet your", "Biological Twin."]} />
        <p className="body">
          Each result goes straight into your private BIOVITY dashboard. When all three are ready, you and our team get a message at the same time. Nothing waits. Nothing gets missed.
        </p>
        <SectionHead>YOUR REVEAL</SectionHead>
        <p className="body">You never read your results alone. In a private meeting, your clinician walks you through your Twin, flag by flag. Then we turn it into your plan.</p>
        <a className="pill" href="#blueprint">
          BUILD YOUR BIOBLUEPRINT <ArrowIcon />
        </a>
      </div>
    </section>
  );
}

function LiverGlyph() {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8c-2-2-7-3-10-1-4 2-5 8-5 13 0 3 1 5 3 5 2 0 3-2 5-4 2-3 5-2 7-4 2-2 1-6 0-9Zm0 0c3 1 6-1 10 0 3 1 1 4-1 6-2 3-3 5-7 5l-2-1" />
    </svg>
  );
}

function ChapterSculpture({ canvasRef }: { canvasRef: CanvasRef }) {
  return <div className="chapter-sculpture" aria-hidden="true"><canvas ref={canvasRef} /></div>;
}

export function Dox({ redesigned = false, featured = false, sculpture }: { redesigned?: boolean; featured?: boolean; sculpture?: CanvasRef }) {
  const CardCopy = redesigned ? "div" : Fragment;
  const Detail = redesigned ? "div" : Fragment;
  return (
    <section className={`section dark section-pad${redesigned ? " dox-showcase" : ""}${featured ? " dox-featured" : ""}`} id="dox">
      <SectionHead>STEP 03 · DOX · NUTRITION DETOX & ANF LIVER CLEANSE</SectionHead>
      <Display lines={["We prepare", "your body."]} />
      <p className="body">
        Think of your stem cells as seeds. Seeds grow best in healthy soil. DOX gets that soil ready. It has two parts, and both are built from your BIOBLUEPRINT results.
      </p>
      {sculpture && <ChapterSculpture canvasRef={sculpture} />}
      <div className={redesigned ? "dox-showcase-grid" : "dox-grid"}>
        <div className={redesigned ? "dox-glass-card" : "dox-card"}>
          {redesigned && <span className="dox-icon"><Leaf aria-hidden="true" strokeWidth={1.55} /></span>}
          <CardCopy>
            <SectionHead>PART 1 · NUTRITION DETOX</SectionHead>
            <p className="body">A food plan made for you. It takes out what works against your body. It adds what your body needs. Our team checks in and adjusts it as you go.</p>
          </CardCopy>
        </div>
        <div className={redesigned ? "dox-glass-card" : "dox-card"}>
          {redesigned && <span className="dox-icon"><LiverGlyph /></span>}
          <CardCopy>
            <SectionHead>PART 2 · ANF LIVER CLEANSE</SectionHead>
            <p className="body">A course of ANF sessions at the Centre, given by our clinical team. They run alongside your food plan to support your liver and your recovery.</p>
          </CardCopy>
        </div>
      </div>
      <Detail {...(redesigned ? { className: "dox-detail" } : {})}>
        {redesigned && <span className="dox-icon"><ChartNoAxesColumnIncreasing aria-hidden="true" /></span>}
        <SectionHead>AT THE END</SectionHead>
        <p className="body">We re-check key markers. You see how your body has responded. And you’re ready for the next step.</p>
      </Detail>
      <Detail {...(redesigned ? { className: "dox-detail" } : {})}>
        {redesigned && <span className="dox-icon"><Users aria-hidden="true" /></span>}
        <SectionHead>WHO IT’S FOR</SectionHead>
        <p className="body">Anyone preparing for CELLUTION. And anyone who wants structured help with food, lifestyle and recovery, alongside their usual medical care.</p>
      </Detail>
      <p className="fine-print">DOX is not a replacement for medical detox, treatment of poisoning, or treatment for a medical condition.</p>
      <EnquireButton interest="DOX" className={redesigned ? "discover-consultation dox-consultation" : undefined}>
        ENQUIRE ABOUT DOX <ArrowIcon />
      </EnquireButton>
    </section>
  );
}

export function Cellution({ canvasRef, featured = false }: { canvasRef: CanvasRef; featured?: boolean }) {
  const Group = featured ? "div" : Fragment;
  return (
    <section className={`section dark section-pad cellution${featured ? " cellution-featured" : ""}`} id="science">
      <span className="content-anchor" id="cellution" />
      <div className="reveal">
        <SectionHead>STEP 04 · CELLUTION · REGENERATIVE MEDICINE</SectionHead>
        <Display lines={["Your own cells,", "working for you."]} />
        <p className="body">
          CELLUTION is our regenerative medicine programme. It uses only your own body, in two parts, in one visit.
        </p>
        <Group {...(featured ? { className: "cellution-part" } : {})}>
          <SectionHead>PART 1 · GROWTH FACTORS</SectionHead>
          <p className="body">We take a small blood sample and separate your platelets using the SW PRP system. Platelets carry growth factors: your body’s natural repair signals.</p>
        </Group>
        <Group {...(featured ? { className: "cellution-part" } : {})}>
          <SectionHead>PART 2 · BMAC</SectionHead>
          <p className="body">We collect a small amount of your bone marrow and concentrate your stem cells, your body’s repair cells. BMAC stands for Bone Marrow Aspirate Concentrate.</p>
        </Group>
        <Group {...(featured ? { className: "cellution-principles" } : {})}>
          <Group>
            <SectionHead>NOTHING ADDED</SectionHead>
            <p className="body">Only your own blood and your own cells. No donor cells.</p>
          </Group>
          <Group>
            <SectionHead>NOTHING GROWN</SectionHead>
            <p className="body">Everything is concentrated in a centrifuge. Nothing is grown or multiplied in a lab.</p>
          </Group>
          <Group>
            <SectionHead>NOTHING ALTERED</SectionHead>
            <p className="body">Your cells are not changed in any way. And they never leave the Centre.</p>
          </Group>
        </Group>
        <SectionHead>Who it’s for</SectionHead>
        <p className="body">People with joint wear (such as knee osteoarthritis), diabetes, or fertility concerns, once a specialist confirms it’s suitable.</p>
        <p className="fine-print">We never promise a cure. CELLUTION isn’t right for everyone. Diabetes and fertility care sit alongside your usual specialist care, never instead of it.</p>
      </div>
      <div className="lab-scene reveal">
        <canvas ref={canvasRef} className="section3d" id="cellCanvas" aria-label="3D cellular structures with chrome orbit rings" />
        <span className="floating-label">AUTOLOGOUS / CLINICIAN-LED</span>
      </div>
    </section>
  );
}

export function HowCellution({ redesigned = false, featured = false }: { redesigned?: boolean; featured?: boolean }) {
  const steps = [
    ["01 ASSESSMENT", "A specialist reviews your results and decides with you if CELLUTION is right for you."],
    ["02 COLLECTION", "A small blood sample and a small amount of bone marrow are collected, under local anaesthetic."],
    ["03 PREPARATION", "Our in-house lab separates your platelets and concentrates your bone marrow cells in a centrifuge. That’s all. Every sample is labelled at your bedside."],
    ["04 RETURN", "Your growth factors and cells are given back to you in the same visit, usually within an hour. We record exactly how much was collected and how much was returned."],
    ["05 FOLLOW-UP", "We track how you’re doing through CONTINUUM."],
  ] as const;
  const areas = [
    "Joints: for wear and tear, such as knee osteoarthritis, after an orthopaedic assessment",
    "Diabetes: alongside your usual diabetes care, never instead of it",
    "Fertility: for women and men, alongside specialist fertility care",
  ];
  const stepIcons = [ClipboardList, Droplet, TestTube, Layers, TrendingUp];
  const areaIcons = [Bone, Droplet, Users];
  const Columns = redesigned ? "div" : Fragment;
  const Areas = redesigned ? "aside" : Fragment;
  const assessment = (
    <EnquireButton interest="CELLUTION" className={redesigned ? "discover-consultation cellution-consultation" : undefined}>
      REQUEST A CELLUTION ASSESSMENT <ArrowIcon />
    </EnquireButton>
  );

  return (
    <section className={`section section-pad cellution-steps${redesigned ? " cellution-showcase" : ""}${featured ? " cellution-pathway" : ""}`} id="how-cellution">
      <SectionHead>HOW CELLUTION WORKS</SectionHead>
      <Display lines={["One visit.", "Five clear steps."]} />
      <Columns {...(redesigned ? { className: "cellution-showcase-columns" } : {})}>
        <ol className="step-list">
          {steps.map(([title, text], index) => {
            const Icon = stepIcons[index];
            return (
              <li key={title}>
                {redesigned && !featured && <span className="dox-icon"><Icon aria-hidden="true" strokeWidth={1.5} /></span>}
                <strong>{redesigned ? <><span>{title.slice(0, 2)}</span>{" "}{title.slice(3)}</> : title}</strong>
                <p>{text}</p>
              </li>
            );
          })}
        </ol>
        <Areas {...(redesigned ? { className: "cellution-showcase-areas" } : {})}>
          <SectionHead>THREE AREAS</SectionHead>
          <ul className="check-list">
            {areas.map((area, index) => {
              const Icon = areaIcons[index];
              return (
                <li key={area}>
                  {redesigned && <span className="dox-icon"><Icon aria-hidden="true" strokeWidth={1.5} /></span>}
                  <span>{area}</span>
                </li>
              );
            })}
          </ul>
          <p className="fine-print">Every patient is assessed, gives informed consent and is followed up. We never promise a cure. And CELLUTION isn’t right for everyone.</p>
          {featured && assessment}
        </Areas>
      </Columns>
      {!featured && assessment}
    </section>
  );
}

export function Continuum({ canvasRef, redesigned = false, featured = false }: { canvasRef: CanvasRef; redesigned?: boolean; featured?: boolean }) {
  const introduction = (
    <>
      <SectionHead>STEP 05 · THOP CONTINUUM</SectionHead>
      <Display lines={["We stay with you."]} />
      <p className="body">
        Your body keeps changing. So your care shouldn’t stop after one visit. CONTINUUM is a year of follow-up, as a private membership.
      </p>
    </>
  );
  const sculpture = (
    <div className="continuum-stage reveal">
      <canvas ref={canvasRef} className="section3d" id="continuumCanvas" aria-label="Five interconnected chrome rings" />
      <div className="continuum-tags">
        <span>01 / RE-TESTS</span>
        <span>02 / TWIN UPDATES</span>
        <span>03 / FOOD & LIFESTYLE</span>
        <span>04 / RECOVERY REVIEWS</span>
        <span>05 / YOUR COORDINATOR</span>
      </div>
    </div>
  );
  const membership = (
    <>
      <SectionHead>IT CAN INCLUDE</SectionHead>
      <ul className="check-list">
        <li>Regular re-tests</li>
        <li>Updates to your Biological Twin</li>
        <li>Food and lifestyle check-ins</li>
        <li>Performance and recovery reviews</li>
        <li>Specialist visits when needed</li>
        <li>A direct line to your coordinator</li>
      </ul>
      <p className="body">Every member receives the THOP box.</p>
      <p className="fine-print">What’s included depends on your membership level.</p>
    </>
  );
  const enquiry = (
    <EnquireButton interest="CONTINUUM" className={redesigned ? "discover-consultation continuum-consultation" : undefined}>
      ENQUIRE ABOUT CONTINUUM <ArrowIcon />
    </EnquireButton>
  );

  return (
    <section className={`section dark section-pad${redesigned ? " continuum-showcase" : ""}${featured ? " continuum-featured" : ""}`} id="continuum">
      {redesigned ? (
        <div className="continuum-layout">
          <div className="continuum-intro">{introduction}</div>
          {sculpture}
          <div className="continuum-membership">
            {membership}
            {featured && enquiry}
          </div>
        </div>
      ) : <>{introduction}{sculpture}{membership}</>}
      {!featured && enquiry}
    </section>
  );
}

export function Centre({ canvasRef }: { canvasRef: CanvasRef }) {
  const pathname = usePathname();
  const centreHref = `${hrefFor("/your-journey", pathname.startsWith("/light") ? "light" : "dark")}#centre`;
  return (
    <section className="centre" id="centre">
      <div className="architecture">
        <canvas ref={canvasRef} className="section3d" id="centreCanvas" aria-label="Abstract 3D architectural sculpture" />
        <span className="label">BIOVITY / CENTRE CONCEPT VISUAL</span>
      </div>
      <div className="centre-copy">
        <SectionHead>THE BIOVITY CENTRE</SectionHead>
        <Display lines={["A calm space in Mumbai,", "designed for clarity."]} />
        <p className="body">Quiet. Private. Discreet. Your consultation, tests, results and treatment, all under one roof.</p>
        <a className="pill glass-pill" href={centreHref} style={{ alignSelf: "flex-start" }}>
          VISIT THE CENTRE <ArrowIcon />
        </a>
      </div>
    </section>
  );
}

const discoverDescription = "Your journey starts with a conversation. You meet our clinical team in a private room. We listen to your story, your health history and your goals. We look at any reports you already have. Then, together, we agree your next step.";
const discoverBenefits = [
  { icon: ClipboardList, text: "A clear picture of where you are today" },
  { icon: Dna, text: "A recommendation for your BIOBLUEPRINT tests" },
  { icon: MessageCircle, text: "Answers to your questions" },
];

export function Discover({ redesigned = false, featured = false, sculpture }: { redesigned?: boolean; featured?: boolean; sculpture?: CanvasRef }) {
  if (redesigned) {
    return (
      <section className={`section discover-showcase${featured ? " discover-featured" : ""}`} id="discover" aria-labelledby="discover-heading">
        <div className="discover-showcase-inner reveal">
          <p className="discover-step-label">STEP 01 · DISCOVER</p>
          <h2 id="discover-heading" className="discover-heading">We get to know you.</h2>
          <p className="discover-description">{discoverDescription}</p>
          {sculpture && <ChapterSculpture canvasRef={sculpture} />}
          <h3 className="discover-benefits-heading">You leave with</h3>
          <ul className="discover-benefits">
            {discoverBenefits.map(({ icon: Icon, text }) => (
              <li className="discover-benefit" key={text}>
                <span className="discover-benefit-icon"><Icon aria-hidden="true" strokeWidth={1.55} /></span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
          <EnquireButton className="discover-consultation">
            BOOK YOUR DISCOVER CONSULTATION <ArrowIcon size={19} />
          </EnquireButton>
        </div>
      </section>
    );
  }

  return (
    <section className="section section-pad" id="discover">
      <SectionHead>STEP 01 · DISCOVER</SectionHead>
      <Display lines={["We get to know you."]} />
      <p className="body">{discoverDescription}</p>
      <SectionHead>You leave with</SectionHead>
      <ul className="check-list">
        {discoverBenefits.map(({ text }) => <li key={text}>{text}</li>)}
      </ul>
      <EnquireButton>BOOK YOUR DISCOVER CONSULTATION <ArrowIcon /></EnquireButton>
    </section>
  );
}

const twinAreas = [
  { label: "brain and sleep", icon: Brain },
  { label: "heart", icon: HeartPulse },
  { label: "metabolism and liver", icon: LiverGlyph },
  { label: "gut", icon: Waves },
  { label: "muscles and joints", icon: Bone },
  { label: "hormones", icon: Network },
  { label: "immunity", icon: ShieldPlus },
  { label: "cells and ageing", icon: Hourglass },
];

const twinSnapshots = [
  { label: "At the start", icon: Layers },
  { label: "At a later check-up", icon: CalendarDays },
];

export function TwinFollowUp({ redesigned = false, featured = false }: { redesigned?: boolean; featured?: boolean }) {
  return (
    <section className={`section section-pad${redesigned ? " biology-showcase" : ""}${featured ? " biology-comparison" : ""}`} id="biology">
      <SectionHead>SAMPLE DATA</SectionHead>
      <Display lines={["Watch your biology change."]} />
      <p className="body">One test is a snapshot. Repeat tests tell the story. Your dashboard shows your Twin at the start, and at every check-up after. We report what we measure. We never promise outcomes.</p>
      <div className={redesigned ? "biology-snapshots" : "dox-grid"}>
        {twinSnapshots.map(({ label, icon: SnapshotIcon }) => (
          <article className={redesigned ? "biology-snapshot" : "plain-card"} key={label}>
            <h3>
              {redesigned && <span className="dox-icon"><SnapshotIcon aria-hidden="true" /></span>}
              {label}
            </h3>
            <ul className={redesigned ? "biology-areas" : "check-list"}>
              {twinAreas.map(({ label: area, icon: AreaIcon }) => (
                <li key={area}>
                  {redesigned && <span className="dox-icon"><AreaIcon aria-hidden="true" strokeWidth={1.55} /></span>}
                  {area} {!featured && <small>· Sample</small>}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export function FounderIntro() {
  const variant = usePathname().startsWith("/light") ? "light" : "dark";
  return (
    <section className="section section-pad" id="founder">
      <div className="home-founder-layout">
        <div>
          <SectionHead>THE FOUNDER</SectionHead>
          <Display lines={["A scientist’s view.", "A human purpose."]} />
          <h3>Dr Praj Shendge</h3>
          <p className="body">Founder &amp; Scientific Director, BIOVITY · Founder, THOP</p>
          <p className="body">Dr Praj Shendge has spent more than ten years in biotechnology, embryology, stem cells and regenerative medicine in the United Kingdom. Along the way, she saw how split up and confusing healthcare can feel. BIOVITY is her answer. One place where the science of your body is brought together, and explained.</p>
          <a className="pill" href={hrefFor("/founder", variant)}>MEET THE FOUNDER <ArrowIcon /></a>
        </div>
        <Image className="content-photo" src="/images/founder-microscope.webp" alt="Microscope lens above a liquid sample" width={1448} height={1086} sizes="(max-width: 850px) 88vw, 50vw" />
      </div>
    </section>
  );
}

export function TeamIntro() {
  return (
    <section className="section section-pad" id="team">
      <SectionHead>OUR TEAM</SectionHead>
      <Display lines={["The right experts.", "The right setting."]} />
      <p className="body">Our team includes qualified doctors, specialists, labs and technology partners. Every medical decision is made by a registered doctor. We show you their qualifications, because trust should be earned.</p>
      <div className="card-grid">
        {[
          ["Dr. Aisha Mehta", "Clinical Lead · MBBS, MD", "DEMO-001", "team-clinical"],
          ["Rohan Shah", "Laboratory Scientist · MSc, Biochemistry", "DEMO-002", "team-lab"],
          ["Neha Rao", "Patient Care Coordinator · BSc, Nursing", "DEMO-003", "team-care"],
        ].map(([name, role, registration, photo]) => (
          <article className="plain-card" key={registration}>
            <Image className="content-photo team-photo" src={`/images/${photo}.webp`} alt="" width={720} height={960} />
            <h3>{name}</h3>
            <p>{role}</p>
            <small>Demo reg. no. {registration}</small>
          </article>
        ))}
      </div>
    </section>
  );
}

const homeQuestions = [
  { question: "Do I have to do all five steps?", answer: "Everyone starts with DISCOVER and BIOBLUEPRINT. What comes next depends on your results and your goals.", icon: Layers },
  { question: "Does any of it hurt?", answer: "The fingertip scan and cheek swab are painless. The blood test is a normal blood draw. CELLUTION uses a local anaesthetic.", icon: HeartPulse },
  { question: "How long until I see my results?", answer: "[To be confirmed by BIOVITY]. You’ll get a message the moment they’re all ready.", icon: Clock },
  { question: "Is CELLUTION right for me?", answer: "Only a specialist can say, after your assessment. It’s for joint wear, diabetes and fertility concerns.", icon: UserRound },
  { question: "Where are you?", answer: "The BIOVITY Centre, Mumbai.", icon: MapPin },
];

export function HomeFaq({ redesigned = false, featured = false }: { redesigned?: boolean; featured?: boolean }) {
  return (
    <section className={`section section-pad${redesigned ? " faq-showcase" : ""}${featured ? " faq-featured" : ""}`} id="faq">
      <span className="content-anchor" id="questions" />
      <SectionHead>THE BIOVITY CENTRE · MUMBAI</SectionHead>
      <Display lines={["Questions people ask."]} />
      <div className={redesigned ? "faq-accordion" : "step-list"}>
        {homeQuestions.map(({ question, answer, icon: Icon }, index) => (
          <details key={question} name={redesigned ? "home-v2-faq" : undefined} open={redesigned && index === 0}>
            <summary>
              {redesigned && <span className="dox-icon"><Icon aria-hidden="true" strokeWidth={1.6} /></span>}
              {redesigned ? <span className="faq-question">{question}</span> : question}
              {redesigned && <span className="faq-chevron"><ChevronDown aria-hidden="true" size={20} /></span>}
            </summary>
            <p className="body">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="cta" id="contact">
      <div>
        <SectionHead>BIOVITY · BIOLOGICAL LONGEVITY CENTRE · MUMBAI</SectionHead>
        <MotionHeading lines={["Your next chapter begins", "with understanding."]} />
        <p className="body">You don’t need to have it all figured out. You just need a first conversation. We’ll take it from there.</p>
      </div>
      <div className="cta-actions">
        <EnquireButton id="enquiry" interest="THOP">
          BEGIN YOUR JOURNEY <ArrowIcon />
        </EnquireButton>
        <a className="pill" href={whatsAppHref()} target="_blank" rel="noopener noreferrer">
          WHATSAPP BIOVITY <ArrowIcon />
        </a>
      </div>
    </section>
  );
}
