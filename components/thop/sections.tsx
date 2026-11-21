"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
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
    tag: "BIOVITY · MUMBAI",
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
    cardDescription: "Nutrition and liver support.",
    sub: "03 / 05",
  },
  {
    tag: "STEP 04 · CELLUTION",
    left: "Your own cells, working for you.",
    right: ["A specialist-led", "clinical pathway."],
    body: "CELLUTION uses your own blood-derived growth factors and bone marrow concentrate, when a specialist confirms that the programme is suitable for you.",
    center: "CELLUTION",
    cardLabel: "Cellution",
    cardDescription: "A specialist-led clinical pathway.",
    sub: "04 / 05",
  },
  {
    tag: "STEP 05 · CONTINUUM",
    left: "We stay with you.",
    right: ["Your biology", "keeps changing."],
    body: "CONTINUUM is a year of follow-up as a private membership, with re-tests, Biological Twin updates, lifestyle check-ins and specialist reviews when needed.",
    center: "CONTINUUM",
    cardLabel: "Continuum",
    cardDescription: "A year of follow-up.",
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
            Begin Your Journey <ArrowIcon />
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
    <div className="hero-scroll" ref={spacer}>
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
            Begin Your Journey <ArrowIcon />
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
                  <>
                    <span className="hero-card-number">{String(stepIndex).padStart(2, "0")}</span>
                    <span className="hero-card-art" aria-hidden="true" />
                    <span className="hero-card-title">{item.cardLabel}</span>
                    <span className="hero-card-description">{item.cardDescription}</span>
                    <span className="hero-card-arrow" aria-hidden="true"><ArrowIcon /></span>
                  </>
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

export function Healthspan() {
  return <HealthspanSection />;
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

export function JourneyIntro() {
  return (
    <div className="journey-intro" id="journey">
      <div>
        <div className="eyebrow motion-eyebrow">THOP · THE HUMAN OPTIMISATION PROTOCOL</div>
        <MotionHeading lines={["THOP: The Human", "Optimisation Protocol."]} />
      </div>
      <p>THOP is how we work with every person. There are five steps. Each one builds on the one before. You always know where you are, and what comes next.</p>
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
          A fingertip scan reads carotenoids. No blood. No needles. The scan uses patent-pending Spectral Rai Technology, taking more than 700,000 light measurements in one reading. One blood draw checks longevity and stem cell markers. NutriDNA by Strand Life Sciences reads how your genes affect food, weight, exercise, inflammation and sleep.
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
          Each result goes straight into your private BIOVITY dashboard. When all three are ready, you and our team get a message at the same time. Green flags show what’s working well. Red flags show where to focus. In a private meeting, your clinician walks you through your Twin, then turns it into your plan.
        </p>
        <a className="pill" href="#blueprint">
          BUILD YOUR BIOBLUEPRINT <ArrowIcon />
        </a>
      </div>
    </section>
  );
}

export function Dox() {
  return (
    <section className="section dark section-pad" id="dox">
      <SectionHead>STEP 03 · DOX · NUTRITION DETOX & ANF LIVER CLEANSE</SectionHead>
      <Display lines={["We prepare", "your body."]} />
      <p className="body">
        Think of your stem cells as seeds. Seeds grow best in healthy soil. DOX gets that soil ready. It has two parts, and both are built from your BIOBLUEPRINT results. At the end we re-check key markers so you can see how your body has responded. It is for anyone preparing for CELLUTION, and anyone who wants structured help with food, lifestyle and recovery, alongside their usual medical care.
      </p>
      <div className="dox-grid">
        <div className="dox-card">
          <SectionHead>PART 1 · NUTRITION DETOX</SectionHead>
          <h3>A food plan made for you.</h3>
        </div>
        <div className="dox-card">
          <SectionHead>PART 2 · ANF LIVER CLEANSE</SectionHead>
          <h3>ANF sessions at the Centre.</h3>
        </div>
      </div>
      <p className="fine-print">DOX is not a replacement for medical detox, treatment of poisoning, or treatment for a medical condition.</p>
      <EnquireButton interest="DOX">
        ENQUIRE ABOUT DOX <ArrowIcon />
      </EnquireButton>
    </section>
  );
}

export function Cellution({ canvasRef }: { canvasRef: CanvasRef }) {
  return (
    <section className="section dark section-pad cellution" id="science">
      <div className="reveal">
        <SectionHead>STEP 04 · CELLUTION · REGENERATIVE MEDICINE</SectionHead>
        <Display lines={["Your own cells,", "working for you."]} />
        <p className="body">
          CELLUTION uses only your own body, in two parts, in one visit. Growth factors come from a small blood sample, separated with the SW PRP system. BMAC concentrates stem cells from a small amount of your bone marrow. Nothing is added, grown or altered, and your cells never leave the Centre. It is considered for joint wear such as knee osteoarthritis, diabetes, or fertility concerns, once a specialist confirms it is suitable.
        </p>
        <p className="fine-print">We never promise a cure. CELLUTION isn’t right for everyone. Diabetes and fertility care sit alongside your usual specialist care, never instead of it.</p>
      </div>
      <div className="lab-scene reveal">
        <canvas ref={canvasRef} className="section3d" id="cellCanvas" aria-label="3D cellular structures with chrome orbit rings" />
        <span className="floating-label">AUTOLOGOUS / CLINICIAN-LED</span>
      </div>
    </section>
  );
}

export function HowCellution() {
  const steps = [
    ["01 ASSESSMENT", "A specialist reviews your results and decides with you if CELLUTION is right for you."],
    ["02 COLLECTION", "A small blood sample and a small amount of bone marrow are collected, under local anaesthetic."],
    ["03 PREPARATION", "Our in-house lab separates your platelets and concentrates your bone marrow cells in a centrifuge. Every sample is labelled at your bedside."],
    ["04 RETURN", "Your growth factors and cells are given back to you in the same visit, usually within an hour. We record exactly how much was collected and how much was returned."],
    ["05 FOLLOW-UP", "We track how you’re doing through CONTINUUM."],
  ] as const;
  return (
    <section className="section section-pad cellution-steps" id="how-cellution">
      <SectionHead>HOW CELLUTION WORKS</SectionHead>
      <Display lines={["One visit.", "Five clear steps."]} />
      <ol className="step-list">
        {steps.map(([title, text]) => (
          <li key={title}>
            <strong>{title}</strong>
            <p>{text}</p>
          </li>
        ))}
      </ol>
      <p className="body">
        Joints, for wear and tear such as knee osteoarthritis, after an orthopaedic assessment. Diabetes, alongside your usual diabetes care. Fertility, for women and men, alongside specialist fertility care.
      </p>
      <p className="fine-print">Every patient is assessed, gives informed consent and is followed up. We never promise a cure.</p>
      <EnquireButton interest="CELLUTION">
        REQUEST A CELLUTION ASSESSMENT <ArrowIcon />
      </EnquireButton>
    </section>
  );
}

export function Continuum({ canvasRef }: { canvasRef: CanvasRef }) {
  return (
    <section className="section dark section-pad" id="continuum">
      <SectionHead>STEP 05 · THOP CONTINUUM</SectionHead>
      <Display lines={["We stay", "with you."]} />
      <p className="body">
        Your body keeps changing. So your care shouldn’t stop after one visit. CONTINUUM is a year of follow-up, as a private membership. It can include regular re-tests, updates to your Biological Twin, food and lifestyle check-ins, performance and recovery reviews, specialist visits when needed, and a direct line to your coordinator. Every member receives the THOP box.
      </p>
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
      <p className="fine-print">What’s included depends on your membership level.</p>
      <EnquireButton interest="CONTINUUM">
        ENQUIRE ABOUT CONTINUUM <ArrowIcon />
      </EnquireButton>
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
        <a className="pill" href={centreHref} style={{ alignSelf: "flex-start" }}>
          VISIT THE CENTRE <ArrowIcon />
        </a>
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
