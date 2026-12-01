"use client";

import Image from "next/image";
import { useRef } from "react";
import { ReactLenis } from "lenis/react";
import { EnquiryProvider } from "@/components/thop/EnquiryContext";
import { EnquiryModal } from "@/components/thop/EnquiryModal";
import { WhatsAppButton, whatsAppHref } from "@/components/thop/WhatsAppButton";
import { LiquidGlassEffects } from "@/components/ui/LiquidGlassButton";
import { NewHeader } from "./NewHeader";
import { NewFooter } from "./NewFooter";
import { StepsStage } from "./StepsStage";
import { useReveal } from "./useReveal";
import { Arrow, EnquireGlass, Eyebrow, GlassLink, Guides, Lines } from "./ui";
import {
  BIOLOGY, BLUEPRINT, CELLUTION, CENTRE, CLOSING, CONTINUUM, CTA_LABEL, DISCOVER, DOX, FAQ, FOUNDER,
  HEALTHSPAN, HERO, HOW_CELLUTION, PATHWAYS, STEPS, TEAM, TWIN, WHY,
} from "./content";
import "./new-home.css";

const lenisOptions = { autoRaf: true, anchors: true, lerp: 0.08, smoothWheel: true, stopInertiaOnNavigate: true };
const pad = (n: number) => String(n).padStart(2, "0");

const PATH_ICONS = [
  <path key="0" d="M5 17c0-4 3-6 6-6 6 0 6 12 12 12 3 0 6-2 6-6s-3-6-6-6c-6 0-6 12-12 12-3 0-6-2-6-6z" />,
  <path key="1" d="M3 18h7l3-8 5 15 4-11 2 4h7" />,
  <g key="2"><path d="M17 4c5 7 9 11 9 17a9 9 0 0 1-18 0c0-6 4-10 9-17z" /><path d="M12 22a5 5 0 0 0 5 5" /></g>,
  <g key="3"><circle cx="13" cy="17" r="8" /><circle cx="21" cy="17" r="8" /></g>,
  <g key="4"><path d="M17 3v11M17 20v11" /><circle cx="17" cy="17" r="4" /><path d="M11 6h12M11 28h12" /></g>,
  <g key="5"><circle cx="17" cy="18" r="11" /><path d="M17 11v7l5 3M13 4h8" /></g>,
];

// Illustrative marker positions for the SAMPLE DATA comparison (same "sample" framing as the live home).
const BIO_START = [38, 52, 30, 46, 40, 56, 44, 34];
const BIO_LATER = [62, 70, 58, 66, 61, 72, 64, 57];

function Hero() {
  return (
    <section className="nh-hero nh-sec" id="top">
      <Guides />
      <div className="nh-wrap nh-hero-grid">
        <div className="nh-hero-l">
          <span className="nh-mono nh-eyebrow nh-ink3">{HERO.tag}</span>
          <Lines as="h1" className="nh-display" lines={HERO.titleLines} />
          <p className="nh-lede nh-rv">{HERO.supporting}</p>
          <p className="nh-body nh-rv">{HERO.body}</p>
        </div>
        <div className="nh-hero-r">
          <span className="nh-halo-line" aria-hidden="true" />
          <strong className="nh-thop">{HERO.center}</strong>
          <div className="nh-tag nh-mono"><span>{HERO.sub}</span></div>
          <div><EnquireGlass large>{CTA_LABEL}</EnquireGlass></div>
        </div>
      </div>
      <div className="nh-wrap">
        <div className="nh-strip">
          {STEPS.map((step, i) => (
            <a key={step.id} href={`#${step.id}`}>
              <span className="nh-mono nh-ink3">{pad(i + 1)}</span>
              {step.label}
              <small>{step.short}</small>
            </a>
          ))}
          <div className="nh-scroll nh-mono"><span>Scroll</span><span className="nh-cue" /></div>
        </div>
      </div>
    </section>
  );
}

function Healthspan() {
  return (
    <section className="nh-span nh-sec" id="healthspan">
      <Guides />
      <div className="nh-wrap nh-two">
        <div className="nh-l">
          <Eyebrow>{HEALTHSPAN.eyebrow}</Eyebrow>
          <Lines className="nh-display" lines={HEALTHSPAN.lines} />
          <p className="nh-body nh-rv">{HEALTHSPAN.body}</p>
          <p className="nh-body nh-rv" style={{ marginTop: 14, color: "var(--ink)" }}>{HEALTHSPAN.body2}</p>
        </div>
        <div className="nh-r">
          <div className="nh-pillbox" aria-hidden="true">
            <div className="nh-pill">
              <span className="h t" />
              <span className="h b" />
              <span className="d" style={{ left: "38%", top: "47%" }} />
              <span className="d" style={{ left: "56%", top: "52%" }} />
              <span className="d" style={{ left: "46%", top: "58%" }} />
            </div>
          </div>
          <div data-reveal="">
            <div className="nh-barrow"><span className="nh-mono nh-ink2">LIFESPAN</span><div className="nh-track"><span className="nh-fill" style={{ width: "100%" }} /></div></div>
            <div className="nh-barrow" style={{ borderBottom: "1px solid var(--line)" }}>
              <span className="nh-mono nh-ink2">HEALTHSPAN</span>
              <div className="nh-track"><span className="nh-fill" style={{ width: "66%" }} /><span className="nh-gap" /><span className="nh-gl nh-mono">THE GAP</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Why() {
  return (
    <section className="nh-why nh-sec" id="why">
      <Guides />
      <div className="nh-wrap">
        <div className="nh-two">
          <div className="nh-l">
            <Eyebrow>{WHY.eyebrow}</Eyebrow>
            <Lines className="nh-display" lines={WHY.lines} />
          </div>
          <div className="nh-r">
            <p className="nh-body nh-rv">{WHY.body}</p>
            <p className="nh-why-close nh-rv">{WHY.closing[0]}<br />{WHY.closing[1]}</p>
          </div>
        </div>
        <div className="nh-chain nh-rv" aria-hidden="true">
          <svg viewBox="0 0 1200 96" preserveAspectRatio="none">
            <line x1="0" y1="48" x2="1200" y2="48" stroke="rgba(27,26,25,.18)" />
            <line x1="0" y1="48" x2="760" y2="48" stroke="#8a847e" strokeWidth="1.5" />
            {[120, 360, 600, 840, 1080].map((x, i) => (
              <g key={x}>
                <ellipse cx={x} cy="48" rx="22" ry="34" fill="none" stroke={i < 3 ? "#1b1a19" : "rgba(27,26,25,.3)"} />
                <text x={x} y="52" textAnchor="middle" fontSize="11" fontFamily="var(--m)" fill={i < 3 ? "#1b1a19" : "rgba(27,26,25,.4)"}>{pad(i + 1)}</text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}

function Pathways() {
  return (
    <section className="nh-paths nh-sec" id="pathways">
      <Guides />
      <div className="nh-wrap">
        <div className="nh-head">
          <div><Eyebrow>{PATHWAYS.eyebrow}</Eyebrow><Lines className="nh-h1" lines={PATHWAYS.lines} /></div>
          <div className="nh-r"><p className="nh-body nh-rv">{PATHWAYS.lede}</p></div>
        </div>
        {PATHWAYS.items.map((item, i) => (
          <a key={item.href} className="nh-prow" href={item.href}>
            <span className="nh-mono nh-ink3">{pad(i + 1)}</span>
            <svg className="ico" viewBox="0 0 34 34" aria-hidden="true">{PATH_ICONS[i]}</svg>
            <span className="t">{item.title}</span>
            <span className="d">{item.text}</span>
            <span className="nh-go" aria-hidden="true"><Arrow /></span>
          </a>
        ))}
        <div className="nh-paths-foot">
          <p className="nh-body"><b style={{ color: "var(--ink)", fontWeight: 500 }}>{PATHWAYS.notSure}</b> {PATHWAYS.notSureText}</p>
          <GlassLink href={PATHWAYS.selfCheck.href}>{PATHWAYS.selfCheck.text}</GlassLink>
        </div>
      </div>
    </section>
  );
}

function ChapterHead({ num, tag, lines, children }: { num?: number; tag: string; lines: readonly string[]; children: React.ReactNode }) {
  return (
    <div className="nh-chap-head">
      <div className="nh-l">
        {num ? <span className="nh-chap-num nh-outline" aria-hidden="true">{pad(num)}</span> : null}
        <Eyebrow>{tag}</Eyebrow>
        <Lines className="nh-display" lines={lines} />
      </div>
      <div className="nh-r nh-rv">{children}</div>
    </div>
  );
}

function Chapters() {
  return (
    <div className="nh-chapters">
      <section className="nh-chapter nh-sec" id="discover">
        <Guides />
        <div className="nh-wrap">
          <ChapterHead num={1} tag={DISCOVER.tag} lines={DISCOVER.lines}>
            <p className="nh-lede">{DISCOVER.body}</p>
            <span className="nh-mono nh-ink3" style={{ display: "block", marginTop: 40 }}>{DISCOVER.listTitle}</span>
            <ul className="nh-rows" style={{ marginTop: 14 }}>
              {DISCOVER.list.map((item, i) => <li key={item}><span>{pad(i + 1)}</span>{item}</li>)}
            </ul>
            <div className="nh-ctas"><EnquireGlass>{DISCOVER.cta}</EnquireGlass></div>
          </ChapterHead>
        </div>
      </section>

      <section className="nh-chapter nh-sec" id="bioblueprint">
        <Guides />
        <div className="nh-wrap">
          <ChapterHead num={2} tag={BLUEPRINT.tag} lines={BLUEPRINT.lines}>
            <p className="nh-lede">{BLUEPRINT.body}</p>
            <div className="nh-ctas"><GlassLink href="#twin">{BLUEPRINT.cta}</GlassLink></div>
            <p className="nh-fine" style={{ marginTop: 26 }}>{BLUEPRINT.fine}</p>
          </ChapterHead>
          <div className="nh-cols nh-rv">
            {BLUEPRINT.tests.map((test, i) => (
              <div key={test.name}>
                <span className="nh-outline">{pad(i + 1)}</span>
                <span className="nh-mono">{test.meta}</span>
                <h3>{test.name}</h3>
                <p>{test.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="nh-chapter nh-sec" id="twin">
        <Guides />
        <div className="nh-wrap nh-twin">
          <div className="nh-twin-panel nh-glass nh-rv">
            <span className="nh-mono nh-ink3">{TWIN.visualLabel}</span>
            {TWIN.stats.map((stat) => (
              <div className="nh-stat" key={stat.label}><span className="nh-mono nh-ink2">{stat.label}</span><b>{stat.value}</b></div>
            ))}
            <div className="nh-cap nh-mono"><span>{TWIN.sample}</span></div>
          </div>
          <div className="nh-r">
            <Eyebrow>{TWIN.eyebrow}</Eyebrow>
            <Lines className="nh-display" lines={TWIN.lines} />
            <p className="nh-body nh-rv" style={{ marginTop: 26 }}>{TWIN.body}</p>
            <div className="nh-reveal nh-rv">
              <span className="nh-mono nh-halo">{TWIN.revealTitle}</span>
              <p className="nh-body" style={{ marginTop: 10 }}>{TWIN.reveal}</p>
            </div>
            <div className="nh-ctas"><GlassLink href="#bioblueprint">{TWIN.cta}</GlassLink></div>
          </div>
        </div>
      </section>

      <section className="nh-chapter nh-sec" id="dox">
        <Guides />
        <div className="nh-wrap">
          <ChapterHead num={3} tag={DOX.tag} lines={DOX.lines}>
            <p className="nh-lede">{DOX.body}</p>
          </ChapterHead>
          <div className="nh-cards">
            {DOX.parts.map((part) => (
              <div className="nh-card nh-glass nh-rv" key={part.title}><span className="nh-mono">{part.title}</span><p>{part.text}</p></div>
            ))}
          </div>
          <div className="nh-cols c2 nh-rv" style={{ marginTop: 50 }}>
            {DOX.details.map((d) => <div key={d.title}><span className="nh-mono">{d.title}</span><p>{d.text}</p></div>)}
          </div>
          <div className="nh-ctas" style={{ justifyContent: "space-between" }}>
            <p className="nh-fine">{DOX.fine}</p>
            <EnquireGlass interest="DOX">{DOX.cta}</EnquireGlass>
          </div>
        </div>
      </section>

      <section className="nh-chapter nh-sec" id="cellution">
        <Guides />
        <div className="nh-wrap">
          <ChapterHead num={4} tag={CELLUTION.tag} lines={CELLUTION.lines}>
            <p className="nh-lede">{CELLUTION.body}</p>
            <span className="nh-mono nh-ink3" style={{ display: "block", marginTop: 26 }}>{CELLUTION.label}</span>
          </ChapterHead>
          <div className="nh-cards">
            {CELLUTION.parts.map((part) => (
              <div className="nh-card nh-glass nh-rv" key={part.title}><span className="nh-mono">{part.title}</span><p>{part.text}</p></div>
            ))}
          </div>
          <div className="nh-cols nh-rv" style={{ marginTop: 50 }}>
            {CELLUTION.nothing.map((n) => <div key={n.title}><span className="nh-mono">{n.title}</span><p>{n.text}</p></div>)}
          </div>
          <div className="nh-two nh-rv" style={{ marginTop: 50, borderTop: "1px solid var(--line)", paddingTop: 30 }}>
            <div className="nh-l"><h3 className="nh-h2">{CELLUTION.whoTitle}</h3></div>
            <div className="nh-r"><p className="nh-body">{CELLUTION.who}</p><p className="nh-fine" style={{ marginTop: 18 }}>{CELLUTION.fine}</p></div>
          </div>
        </div>
      </section>

      <section className="nh-chapter nh-sec" id="how-cellution">
        <Guides />
        <div className="nh-wrap">
          <div className="nh-head" style={{ borderBottom: 0, paddingBottom: 0 }}>
            <div><Eyebrow>{HOW_CELLUTION.eyebrow}</Eyebrow><Lines className="nh-h1" lines={HOW_CELLUTION.lines} /></div>
            <div className="nh-r" />
          </div>
          <div className="nh-cols c5 nh-rv" style={{ marginTop: 50 }}>
            {HOW_CELLUTION.steps.map((s, i) => (
              <div key={s.title}><span className="nh-outline">{pad(i + 1)}</span><span className="nh-mono" style={{ color: "var(--ink)" }}>{s.title}</span><p>{s.text}</p></div>
            ))}
          </div>
          <div className="nh-two nh-rv" style={{ marginTop: 60 }}>
            <div className="nh-l"><span className="nh-mono nh-ink3">{HOW_CELLUTION.areasTitle}</span></div>
            <div className="nh-r">
              <ul className="nh-rows" style={{ marginTop: 0 }}>
                {HOW_CELLUTION.areas.map((a, i) => <li key={a.title}><span>{pad(i + 1)}</span><span style={{ fontFamily: "inherit", fontSize: 16, letterSpacing: 0, color: "var(--ink-2)", padding: 0 }}><b style={{ color: "var(--ink)", fontWeight: 500 }}>{a.title}:</b> {a.text}</span></li>)}
              </ul>
              <p className="nh-fine" style={{ marginTop: 22 }}>{HOW_CELLUTION.fine}</p>
              <div className="nh-ctas"><EnquireGlass interest="CELLUTION">{HOW_CELLUTION.cta}</EnquireGlass></div>
            </div>
          </div>
        </div>
      </section>

      <section className="nh-chapter nh-sec" id="continuum">
        <Guides />
        <div className="nh-wrap">
          <ChapterHead num={5} tag={CONTINUUM.tag} lines={CONTINUUM.lines}>
            <p className="nh-lede">{CONTINUUM.body}</p>
          </ChapterHead>
          <div className="nh-markers nh-rv">
            {CONTINUUM.markers.map((m, i) => <div key={m}><span className="nh-mono">{pad(i + 1)} / {m}</span></div>)}
          </div>
          <div className="nh-include nh-rv">
            <div><span className="nh-mono nh-ink3">{CONTINUUM.includeTitle}</span></div>
            <div>
              <ul>{CONTINUUM.include.map((item) => <li key={item}>{item}</li>)}</ul>
              <p className="nh-body" style={{ marginTop: 24, color: "var(--ink)" }}>{CONTINUUM.box}</p>
              <p className="nh-fine" style={{ marginTop: 8 }}>{CONTINUUM.fine}</p>
              <div className="nh-ctas"><EnquireGlass interest="CONTINUUM">{CONTINUUM.cta}</EnquireGlass></div>
            </div>
          </div>
        </div>
      </section>

      <section className="nh-chapter nh-sec" id="biology">
        <Guides />
        <div className="nh-wrap">
          <ChapterHead tag={BIOLOGY.eyebrow} lines={BIOLOGY.lines}>
            <p className="nh-body">{BIOLOGY.body}</p>
          </ChapterHead>
          <div className="nh-bio">
            {BIOLOGY.columns.map((col, c) => (
              <div className={`nh-bio-col nh-glass nh-rv${c ? " later" : ""}`} key={col}>
                <h3>{col}</h3>
                {BIOLOGY.systems.map((s, i) => (
                  <div className="nh-bio-row" key={s}><span>{s}</span><i style={{ "--x": `${(c ? BIO_LATER : BIO_START)[i]}%` } as React.CSSProperties} /></div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function People() {
  return (
    <>
      <section className="nh-founder nh-sec" id="founder">
        <Guides />
        <div className="nh-wrap nh-two">
          <div className="nh-l">
            <div className="nh-photo nh-rv">
              <Image src={FOUNDER.image.src} alt={FOUNDER.image.alt} width={FOUNDER.image.width} height={FOUNDER.image.height} sizes="(max-width: 760px) 92vw, 46vw" />
            </div>
          </div>
          <div className="nh-r">
            <Eyebrow>{FOUNDER.eyebrow}</Eyebrow>
            <Lines className="nh-h1" lines={FOUNDER.lines} />
            <div className="nh-role nh-rv"><b>{FOUNDER.name}</b><span className="nh-mono nh-ink3">{FOUNDER.role}</span></div>
            <p className="nh-body nh-rv">{FOUNDER.body}</p>
            <div className="nh-ctas"><a className="nh-tlink" href={FOUNDER.cta.href}>{FOUNDER.cta.text} <Arrow /></a></div>
          </div>
        </div>
      </section>

      <section className="nh-team nh-sec" id="team">
        <Guides />
        <div className="nh-wrap">
          <div className="nh-head">
            <div><Eyebrow>{TEAM.eyebrow}</Eyebrow><Lines className="nh-h1" lines={TEAM.lines} /></div>
            <div className="nh-r"><p className="nh-body nh-rv">{TEAM.body}</p></div>
          </div>
          <div className="nh-team-cards">
            {TEAM.people.map((p) => (
              <article className="nh-tc nh-rv" key={p.reg}>
                <div className="nh-photo"><Image src={p.photo} alt="" width={720} height={960} sizes="(max-width: 760px) 46vw, 30vw" /></div>
                <b>{p.name}</b>
                <p>{p.role}</p>
                <small className="nh-mono nh-ink3">Demo reg. no. {p.reg}</small>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="nh-centre nh-sec" id="centre">
        <Guides />
        <div className="nh-wrap nh-centre-grid">
          <div className="nh-photo nh-rv">
            <Image src={CENTRE.image} alt="" fill sizes="(max-width: 760px) 92vw, 56vw" style={{ objectFit: "cover" }} />
            <span className="nh-mono">{CENTRE.label}</span>
          </div>
          <div className="nh-centre-copy">
            <Eyebrow>{CENTRE.eyebrow}</Eyebrow>
            <Lines className="nh-h1" lines={CENTRE.lines} />
            <p className="nh-body nh-rv" style={{ marginTop: 22 }}>{CENTRE.body}</p>
            <div className="nh-ctas"><GlassLink href={CENTRE.cta.href}>{CENTRE.cta.text}</GlassLink></div>
          </div>
        </div>
      </section>
    </>
  );
}

function FaqAndClosing() {
  return (
    <>
      <section className="nh-faq nh-sec" id="faq">
        <Guides />
        <div className="nh-wrap nh-two">
          <div className="nh-l"><Eyebrow>{FAQ.eyebrow}</Eyebrow><Lines className="nh-h1" lines={FAQ.lines} /></div>
          <div className="nh-r nh-qa nh-rv" style={{ borderLeft: 0 }}>
            {FAQ.items.map((item, i) => (
              <details key={item.q} open={i === 0}>
                <summary>{item.q}<i aria-hidden="true" /></summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="nh-closing nh-sec" id="contact">
        <Guides />
        <div className="nh-wrap nh-two">
          <div className="nh-l"><Eyebrow>{CLOSING.eyebrow}</Eyebrow><Lines className="nh-display" lines={CLOSING.lines} /></div>
          <div className="nh-r" style={{ borderLeft: 0 }}>
            <p className="nh-body nh-rv">{CLOSING.body}</p>
            <div className="nh-ctas">
              <EnquireGlass large>{CTA_LABEL}</EnquireGlass>
              <GlassLink href={whatsAppHref()} external>{CLOSING.whatsapp}</GlassLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function NewHomePage({ fontClassName }: { fontClassName: string }) {
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);
  return (
    <EnquiryProvider>
      <ReactLenis root options={lenisOptions}>
        <div className={`nh ${fontClassName}`} ref={root}>
          <NewHeader />
          <main>
            <Hero />
            <StepsStage />
            <Healthspan />
            <div className="nh-sweep" aria-hidden="true" />
            <div className="nh-light">
              <Why />
              <Pathways />
            </div>
            <div className="nh-sweep up" aria-hidden="true" />
            <Chapters />
            <div className="nh-sweep from-night" aria-hidden="true" />
            <div className="nh-light"><People /></div>
            <div className="nh-sweep up" aria-hidden="true" />
            <FaqAndClosing />
          </main>
          <NewFooter />
          <WhatsAppButton />
          <EnquiryModal />
          <LiquidGlassEffects />
        </div>
      </ReactLenis>
    </EnquiryProvider>
  );
}
