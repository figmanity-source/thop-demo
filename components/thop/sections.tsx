"use client";

import type { ReactNode, RefObject } from "react";
import { EnquireButton } from "./EnquireButton";
import { ArrowIcon, DownIcon } from "./icons";
import { JOURNEY_STAGES } from "./types";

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
      {lines.map((line, index) => (
        <span className="motion-line" key={index}>
          <span>{line}</span>
        </span>
      ))}
    </Tag>
  );
}

function Display({ lines }: { lines: string[] }) {
  return <MotionHeading className="display" lines={lines} />;
}

function SectionHead({ children }: { children: ReactNode }) {
  return <div className="section-head motion-eyebrow">{children}</div>;
}

export function Hero({ canvasRef }: { canvasRef: CanvasRef }) {
  return (
    <section className="hero" id="top">
      <canvas ref={canvasRef} id="scene" aria-label="Hero 3D metallic biological sculpture" />
      <div className="hero-inner">
        <div className="eyebrow">BIOVITY / THE HUMAN OPTIMISATION PROTOCOL</div>
        <MotionHeading as="h1" lines={[<>THOP<span className="hero-period">.</span></>]} />
        <MotionHeading as="h2" lines={["Your biology.", "Your greatest asset."]} />
        <div className="actions">
          <a className="pill fill" href="#journey">
            EXPLORE THE JOURNEY <ArrowIcon />
          </a>
        </div>
      </div>
      <div className="hero-rail">
        <span>01 / BIOLOGICAL LONGEVITY</span>
        <span className="with-icon">SCROLL TO EXPLORE <DownIcon /></span>
      </div>
    </section>
  );
}

export function JourneyIntro() {
  return (
    <div className="journey-intro" id="journey">
      <div>
        <div className="eyebrow motion-eyebrow">THE FIVE-STEP JOURNEY</div>
        <MotionHeading lines={["Five steps.", "One connected journey."]} />
      </div>
      <p>We start by understanding your body. Then we build a personalised plan and stay with you as your needs change.</p>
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
        <SectionHead>[02] / BIOBLUEPRINT</SectionHead>
        <Display lines={["Understand", "your biology."]} />
        <p className="body">
          Three different tests help us build a connected picture of your health. Your clinician brings the results together into a plan made for you.
        </p>
        <a className="pill" href="#twin">
          EXPLORE BIOBLUEPRINT <ArrowIcon />
        </a>
      </div>
      <div className="test-grid reveal">
        <div className="test">
          <small>01 / DIAGNOSTICS</small>
          <canvas ref={testOne} className="card3d" id="testOne" aria-label="Chrome cellular orb" />
          <b className="with-icon">CELL SCORE <ArrowIcon size={12} /></b>
        </div>
        <div className="test">
          <small>02 / BIOMARKERS</small>
          <canvas ref={testTwo} className="card3d" id="testTwo" aria-label="Chrome molecule cluster" />
          <b className="with-icon">BLOOD TESTS <ArrowIcon size={12} /></b>
        </div>
        <div className="test">
          <small>03 / GENETICS</small>
          <canvas ref={testThree} className="card3d" id="testThree" aria-label="Chrome DNA helix" />
          <b className="with-icon">NUTRIDNA <ArrowIcon size={12} /></b>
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
        <small style={{ color: "#aaa" }}>ILLUSTRATIVE SAMPLE DATA ONLY</small>
      </div>
      <div className="twin-visual reveal">
        <canvas ref={canvasRef} className="section3d" id="twinCanvas" aria-label="Animated 3D biological data core and diagnostic gyroscope" />
        <span className="floating-label">DIGITAL TWIN / SAMPLE DATA</span>
      </div>
      <div className="twin-copy reveal">
        <SectionHead>[03] / BIOLOGICAL TWIN</SectionHead>
        <Display lines={["A clearer", "picture of you."]} />
        <p className="body">Your results come together in a visual dashboard. Your clinician helps you understand what they mean and what to do next.</p>
        <a className="pill" href="#science">
          EXPLORE THE SCIENCE <ArrowIcon />
        </a>
      </div>
    </section>
  );
}

export function Dox() {
  return (
    <section className="section dark section-pad" id="dox">
      <SectionHead>[04] / DOX</SectionHead>
      <Display lines={["Prepare your body.", "With a plan made for you."]} />
      <p className="body">DOX combines personalised nutrition with clinically guided ANF liver support, based on your BIOBLUEPRINT results.</p>
      <div className="dox-grid">
        <div className="dox-card">
          <SectionHead>01 / NUTRITION</SectionHead>
          <h3>Personalised nutrition</h3>
        </div>
        <div className="dox-card">
          <SectionHead>02 / CLINICAL SUPPORT</SectionHead>
          <h3>ANF liver support</h3>
        </div>
      </div>
    </section>
  );
}

export function Cellution({ canvasRef }: { canvasRef: CanvasRef }) {
  return (
    <section className="section dark section-pad cellution" id="science">
      <div className="reveal">
        <SectionHead>[05] / CELLUTION</SectionHead>
        <Display lines={["Your biology.", "Your cells."]} />
        <p className="body">
          CELLUTION is a specialist-assessed regenerative medicine programme involving autologous blood-derived growth factors and bone marrow concentrate, when clinically appropriate.
        </p>
        <p className="body" style={{ fontSize: 12 }}>
          Suitability is determined by qualified clinicians. No specific outcome is guaranteed.
        </p>
        <EnquireButton interest="CELLUTION">
          ENQUIRE ABOUT CELLUTION <ArrowIcon />
        </EnquireButton>
      </div>
      <div className="lab-scene reveal">
        <canvas ref={canvasRef} className="section3d" id="cellCanvas" aria-label="3D cellular structures with chrome orbit rings" />
        <span className="floating-label">AUTOLOGOUS / CLINICIAN-LED</span>
      </div>
    </section>
  );
}

export function Continuum({ canvasRef }: { canvasRef: CanvasRef }) {
  return (
    <section className="section dark section-pad" id="continuum">
      <SectionHead>[06] / CONTINUUM</SectionHead>
      <Display lines={["Care doesn't end", "after one visit."]} />
      <p className="body">CONTINUUM brings together follow-up, progress reviews and ongoing support so your care can evolve with you.</p>
      <div className="continuum-stage reveal">
        <canvas ref={canvasRef} className="section3d" id="continuumCanvas" aria-label="Five interconnected chrome rings" />
        <div className="continuum-tags">
          <span>01 / RE-TESTING</span>
          <span>02 / TWIN UPDATES</span>
          <span>03 / LIFESTYLE REVIEWS</span>
          <span>04 / ONGOING SUPPORT</span>
        </div>
      </div>
    </section>
  );
}

export function Centre({ canvasRef }: { canvasRef: CanvasRef }) {
  return (
    <section className="centre" id="centre">
      <div className="architecture">
        <canvas ref={canvasRef} className="section3d" id="centreCanvas" aria-label="Abstract 3D architectural sculpture" />
        <span className="label">BIOVITY / CENTRE CONCEPT VISUAL</span>
      </div>
      <div className="centre-copy">
        <SectionHead>[07] / THE BIOVITY CENTRE</SectionHead>
        <Display lines={["The BIOVITY", "Centre, Mumbai."]} />
        <p className="body">A considered space for private consultations, diagnostics and ongoing care.</p>
        <EnquireButton style={{ alignSelf: "flex-start" }}>
          BEGIN YOUR JOURNEY <ArrowIcon />
        </EnquireButton>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="cta" id="contact">
      <div>
        <SectionHead>BIOVITY / MUMBAI</SectionHead>
        <MotionHeading lines={["Begin your longevity journey."]} />
        <p className="body">Start with a conversation. Clinical recommendations follow individual assessment.</p>
      </div>
      <EnquireButton id="enquiry">
        BOOK A CONSULTATION <ArrowIcon />
      </EnquireButton>
    </section>
  );
}
