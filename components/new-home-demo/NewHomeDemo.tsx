"use client";
import { useEffect, useRef } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Arrow, Brackets, DiamondIcon, DotsButton, Eyebrow, PillButton } from "./ui";
import { CENTRE, CLOSING, CONCEPT, FAQ, HERO, HIW, JOURNEY, LOADER, PATHWAYS, PROTOCOL, STEPS, STEPS_CTA, TEAM, WHY } from "./content";
import { initMotion } from "./motion";
import { IMG } from "./assets";
import { Fraunces, Hanken_Grotesk } from "next/font/google";
import "./new-home-demo.css";

// Close free equivalents of the reference fonts: Concrette M (soft serif) -> Fraunces, Season Sans -> Hanken Grotesk.
const display = Fraunces({ subsets: ["latin"], axes: ["SOFT", "opsz"], variable: "--nhd-display", display: "swap" });
const body = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--nhd-body", display: "swap" });

const DIAMOND_MASK = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 593 593'%3E%3Crect x='86.8' y='86.8' width='419.4' height='419.4' rx='52.3' fill='%23fff' transform='rotate(45 296.5 296.5)'/%3E%3C/svg%3E")`;

export default function NewHomeDemo() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!root.current) return;
    return initMotion(root.current);
  }, []);

  return (
    <div ref={root} className={`nhd ${display.variable} ${body.variable}`} id="nhd-top">
      {/* 0 · LOADER */}
      <div className="loader" data-loader>
        <p className="loader_cap is-left">{LOADER.left}</p>
        <p className="loader_cap is-right">{LOADER.right}</p>
        <div className="loader_deco">
          <span className="loader_square" />
          <span className="loader_circle" />
        </div>
      </div>

      <Header />

      <div className="nhd_main">
        {/* 1 · HERO */}
        <section className="nh-hero" data-hero-section>
          <div className="nh-hero_bg" data-hero-bg>
            <img src={IMG.heroSpheres} alt="" />
            <div className="nh-hero_sheen" />
          </div>
          <div className="nh-hero_overlay" data-hero-overlay />
          <div className="container nh-hero_copy">
            <h1 className="h-l nh-hero_heading" data-hero-split>{HERO.title}</h1>
            <p className="t-s nh-hero_sub" data-hero-split>{HERO.supporting}</p>
            <DotsButton href="#closing" className="nh-hero_cta is-mobile">{HERO.cta}</DotsButton>
          </div>
          <a href="#hiw" className="nh-hero_arrow" aria-label="Scroll down" data-ui-reveal>
            <span className="nh-hero_arrow-glow" />
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden><path d="M8 2v11M3.5 9 8 13.5 12.5 9" stroke="currentColor" strokeWidth="1.3" fill="none" /></svg>
          </a>
          <DotsButton href="#closing" className="nh-hero_cta is-desktop">{HERO.cta}</DotsButton>
        </section>

        {/* 2 · HOW-IT-WORKS SCRUB (diamond-masked media) */}
        <section className="hiw" id="hiw" data-hiw>
          <div className="hiw_stage">
            <div className="hiw_bg" />
            <div className="hiw_header" data-hiw-header>
              <span className="bracket-v is-left" data-bracket-clip />
              <div className="hiw_header-copy">
                <h2 className="h-m" data-split>{HIW.heading}</h2>
                <p className="t-s hiw_sub" data-split>{HIW.subtitle}</p>
              </div>
              <span className="bracket-v is-right" data-bracket-clip />
            </div>
            <div className="hiw_mask" data-hiw-mask style={{ WebkitMaskImage: DIAMOND_MASK, maskImage: DIAMOND_MASK }}>
              <div className="hiw_media" data-hiw-media>
                <img src={IMG.chromeBubbles} alt="" />
              </div>
              <div className="hiw_bubbles" data-hiw-bubbles>
                {Array.from({ length: 18 }).map((_, i) => (
                  <span key={i} style={{ left: `${(i * 53) % 100}%`, width: `${6 + ((i * 7) % 22)}px`, animationDelay: `${-i * 0.7}s`, animationDuration: `${7 + (i % 5)}s` }} />
                ))}
              </div>
            </div>
            <div className="hiw_capsule" data-hiw-capsule>
              <img src={IMG.chromeCapsule} alt="" />
            </div>
            <div className="hiw_frame" data-hiw-frame>
              <span className="hiw_frame-sq" />
              <span className="hiw_frame-ci" />
            </div>
            <div className="container hiw_overlay-ui">
              <div className="hiw_stats">
                <div className="hiw_stats-set" data-stats="1">
                  {HIW.stats1.map((s) => (
                    <div className="stat" key={s.label}><span className="stat_line" /><p className="b-s stat_label">{s.label}</p><p className="t-m stat_value">{s.value}</p></div>
                  ))}
                </div>
                <div className="hiw_stats-set" data-stats="2">
                  {HIW.stats2.map((s) => (
                    <div className="stat" key={s.label}><span className="stat_line" /><p className="b-s stat_label">{s.label}</p><p className="t-m stat_value">{s.value}</p></div>
                  ))}
                </div>
              </div>
              <div className="hiw_what" data-hiw-what>
                <Eyebrow>{HIW.label}</Eyebrow>
                <h3 className="h-s">{HIW.labelHeading}</h3>
              </div>
            </div>
            <span className="ai-badge">AI GENERATED VISUAL</span>
          </div>
        </section>

        {/* 3 · WE KNOW (pinned, apla clip reveal) */}
        <section className="wk" data-wk>
          <div className="wk_stage">
            {/* base layer */}
            <div className="wk_layer is-base">
              <div className="wk_shape"><div className="wk_shape-img" data-wk-img><img src={IMG.capsuleRow} alt="" /></div></div>
              <div className="wk_copy">
                <h2 className="wk_big" data-wk-big>{WHY.big}</h2>
                <div className="wk_w1" data-wk-w1>
                  <p className="h-s wk_par">
                    {WHY.lines.map((l) => (<span className="wk_line" key={l}><span>{l}</span></span>))}
                  </p>
                  <DiamondIcon />
                  <p className="b-m wk_note">{WHY.note[0]}<br />{WHY.note[1]}</p>
                </div>
              </div>
            </div>
            {/* apla layer (revealed from bottom) */}
            <div className="wk_layer is-apla" data-wk-apla>
              <div className="wk_shape is-inv"><div className="wk_shape-img"><img src={IMG.capsuleRow} alt="" /></div></div>
              <div className="wk_copy">
                <h2 className="wk_goal-title">{WHY.goalTitle}</h2>
                <div className="wk_w2">
                  <p className="h-s wk_par" data-wk-goal>{WHY.goal}</p>
                  <DiamondIcon />
                  <p className="b-m wk_note">{WHY.goalNote[0]}<br />{WHY.goalNote[1]}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4 · SECTION HEADER + KEY PILLARS (5 THOP steps) */}
        <section className="nh-section protocol" id="steps">
          <div className="container">
            <div className="header-block">
              <Brackets pos="top" />
              <div className="header-block_content">
                <h2 className="h-l" data-split>{PROTOCOL.heading}</h2>
                <p className="t-s muted" data-split>{PROTOCOL.sub}</p>
              </div>
              <Brackets pos="bottom" />
            </div>
          </div>
        </section>
        <section className="kp" data-kp>
          <div className="kp_stage">
            <div className="container kp_grid">
              <div className="kp_left">
                <div className="kp_copies">
                  {STEPS.map((s, i) => (
                    <div className="kp_copy" data-copy={i} key={s.tag}>
                      <Eyebrow>{s.tag}</Eyebrow>
                      <h3 className="h-s kp_heading">{s.heading}</h3>
                      <p className="b-l muted kp_par">{s.body}</p>
                    </div>
                  ))}
                </div>
                <PillButton href="#closing">{STEPS_CTA}</PillButton>
                <div className="kp_steps">
                  {STEPS.map((s, i) => (
                    <a href="#steps" className="kp_step" data-step={i} key={s.label}>
                      <span className="kp_step-line" />
                      <span className="kp_step-txt"><span className="kp_step-arrow"><Arrow size={12} /></span>{s.label}</span>
                    </a>
                  ))}
                </div>
              </div>
              <div className="kp_visual">
                <svg className="kp_ring" viewBox="0 0 600 600" aria-hidden>
                  <circle cx="300" cy="300" r="298" className="kp_ring-base" />
                  <circle cx="300" cy="300" r="298" className="kp_ring-progress" data-kp-ring transform="rotate(-90 300 300)" />
                </svg>
                <div className="kp_mask" style={{ WebkitMaskImage: DIAMOND_MASK, maskImage: DIAMOND_MASK }}>
                  <div className="kp_media" data-kp-media><img src={IMG.chromeHelix} alt="" /></div>
                </div>
              </div>
              <div className="kp_right">
                <div className="kp_pager">
                  <span className="kp_pager-diamond" />
                  <div className="kp_dots">{STEPS.map((s, i) => <span className="kp_dot" data-dot={i} key={s.label} />)}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5 · CONCEPT (glass squircle + circle, parallax in) */}
        <div className="parallax-wrap" data-parallax-wrap>
          <section className="concept" data-parallax-inner data-concept>
            <div className="concept_bg" />
            <div className="concept_copy">
              <h2 className="h-l" data-split>{CONCEPT.heading}</h2>
              <p className="t-s concept_sub" data-split>{CONCEPT.sub}</p>
            </div>
            <div className="concept_shapes">
              <span className="concept_square" data-concept-sq />
              <span className="concept_circle" data-concept-ci />
            </div>
          </section>
          <div className="parallax-dark" data-parallax-dark />
        </div>

        {/* 6 · HOW IT WORKS LIST */}
        <section className="nh-section how" id="journey">
          <div className="container how_grid">
            <div className="how_col1">
              <div className="how_sticky">
                <Eyebrow>{JOURNEY.eyebrow}</Eyebrow>
                <h2 className="h-s" data-split>{JOURNEY.heading}</h2>
                <p className="b-m muted how_p" data-split>{JOURNEY.body}</p>
                <PillButton href="#closing">{JOURNEY.cta}</PillButton>
                <div className="how_card" data-img-wrap>
                  <span className="how_card-ci" />
                  <img src={IMG.chromeCapsule} alt="" data-img-scale />
                </div>
                <div className="how_twin">
                  {JOURNEY.twin.map((t) => (<div key={t.label}><span className="caption muted">{t.label}</span><b className="t-m">{t.value}</b></div>))}
                  <span className="caption muted">{JOURNEY.sample}</span>
                </div>
              </div>
            </div>
            <div className="how_col2">
              {JOURNEY.categories.map((c, ci) => (
                <div className={`how_cat ${ci === JOURNEY.categories.length - 1 ? "is-last" : ""}`} key={c.title}>
                  <div className="how_cat-head">
                    <span className="how_cat-divider" data-hdiv />
                    <span data-square><DiamondIcon size={40}>{ci + 1}</DiamondIcon></span>
                    <h3 className="t-m" data-split>{c.title}</h3>
                  </div>
                  <div className="how_rows">
                    {c.rows.map((r, ri) => (
                      <div className="how_row" key={r}>
                        <span className="how_row-divider" data-hdiv />
                        <span className="b-m how_row-nb muted">{ci + 1}.{ri + 1}</span>
                        <p className="b-m muted">{r}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7 · PIPELINE TABLE -> PATHWAYS */}
        <section className="nh-section pipe" id="pathways">
          <div className="container">
            <div className="header-block">
              <Brackets pos="top" />
              <div className="header-block_content">
                <h2 className="h-l" data-split>{PATHWAYS.heading}</h2>
                <p className="t-s muted" data-split>{PATHWAYS.sub}</p>
              </div>
              <Brackets pos="bottom" />
            </div>
            <div className="pipe_table">
              <div className="pipe_head">
                {PATHWAYS.cols.map((c) => <span className="caption" key={c}>{c}</span>)}
                <span />
              </div>
              {PATHWAYS.items.map((p) => (
                <a href={p.href} className="pipe_row" key={p.title} data-reveal="fade">
                  <span className="pipe_name"><i className="pipe_dot" />{p.title}</span>
                  <span className="pipe_cell muted"><em className="caption">{PATHWAYS.cols[1]}</em>{p.text}</span>
                  <span className="pipe_cell muted"><em className="caption">{PATHWAYS.cols[2]}</em>{PATHWAYS.start}</span>
                  <span className="pipe_more"><span className="dots" aria-hidden><i /><i /><i /><i /></span>Read more</span>
                </a>
              ))}
              <div className="pipe_note b-s"><b>{PATHWAYS.note[0]}</b> {PATHWAYS.note[1]}</div>
            </div>
            <div className="pipe_moreWrap">
              <a href={PATHWAYS.more.href} className="ellipse-cta">
                <span className="ellipse-cta_ci" /><span className="ellipse-cta_sq" />
                <span className="ellipse-cta_txt">{PATHWAYS.more.text} <Arrow /></span>
              </a>
            </div>
          </div>
        </section>

        {/* 8 · MEET THE TEAM */}
        <section className="nh-section meet" id="team">
          <div className="container">
            <div className="meet_head">
              <h2 className="h-m" data-split>{TEAM.heading}</h2>
              <p className="t-s muted" data-split>{TEAM.sub}</p>
            </div>
            <div className="meet_track" data-drag>
              {TEAM.people.map((p) => (
                <article className="meet_card" key={p.name} data-reveal="fade">
                  <div className="meet_portrait">
                    <span className="meet_portrait-ci" /><span className="meet_portrait-sq" />
                    <img src={p.photo} alt={p.name} />
                  </div>
                  <h3 className="b-l meet_name">{p.name}</h3>
                  <p className="b-s muted meet_role">{p.role}</p>
                  <span className="meet_tag">{p.tag}</span>
                </article>
              ))}
            </div>
            <div className="meet_dots">{TEAM.people.map((p, i) => <span key={p.name} className={i === 0 ? "is-active" : ""} />)}</div>
          </div>
        </section>

        {/* 9 · INSIGHTS SLIDER -> FAQ */}
        <section className="nh-section ins" id="faq">
          <div className="container">
            <div className="header-block">
              <Brackets pos="top" />
              <div className="header-block_content"><h2 className="h-l" data-split>{FAQ.heading}</h2></div>
              <Brackets pos="bottom" />
            </div>
          </div>
          <div className="ins_viewport" data-slider>
            <div className="ins_track" data-slider-track>
              {FAQ.items.map((f, i) => (
                <article className={`ins_card v${i % 3}`} key={f.q}>
                  <div className="ins_date caption"><span>{String(i + 1).padStart(2, "0")}</span><span>{String(FAQ.items.length).padStart(2, "0")}</span><span>FAQ</span></div>
                  <div>
                    <h3 className="t-l ins_q">{f.q}</h3>
                    <p className="b-m ins_a">{f.a}</p>
                  </div>
                  <div className="ins_bottom">
                    <span className="ins_img"><img src={IMG.curves[f.img]} alt="" /></span>
                    <span className="ins_more"><span className="ins_more-ci" />Ask us <Arrow /></span>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="container ins_nav">
            <button data-slider-prev aria-label="Previous"><Arrow /></button>
            <button data-slider-next aria-label="Next"><Arrow /></button>
          </div>
        </section>

        {/* 10 · JOIN -> THE BIOVITY CENTRE */}
        <section className="nh-section join" id="centre">
          <div className="container join_grid">
            <div className="join_left">
              <h2 className="h-m" data-split>{CENTRE.heading}</h2>
              <p className="b-m join_p" data-split>{CENTRE.body}</p>
              <PillButton href="#centre" variant="glass">{CENTRE.cta}</PillButton>
              <a href="#team" className="join_ellipse" data-blur-in>
                <span className="join_ellipse-sq" /><span>{CENTRE.join} <Arrow /></span>
              </a>
            </div>
            <div className="join_right">
              <span className="join_vline" data-vline />
              <div className="join_img" data-img-wrap><img src={CENTRE.image} alt="The BIOVITY Centre lobby" data-img-scale /></div>
              <div className="join_side">
                <p className="b-l">{CENTRE.sideTitle}</p>
                <p className="b-m muted">{CENTRE.side}</p>
              </div>
            </div>
          </div>
        </section>

        {/* 11 · CTA */}
        <section className="nh-cta" id="closing">
          <span className="nh-cta_ring r1" /><span className="nh-cta_ring r2" /><span className="nh-cta_ring r3" />
          <div className="nh-cta_copy">
            <h2 className="h-l" data-split>{CLOSING.heading}</h2>
            <p className="t-s nh-cta_p" data-split>{CLOSING.body}</p>
            <div data-blur-in><DotsButton href="#closing" className="nh-cta_btn">{CLOSING.cta}</DotsButton></div>
          </div>
        </section>

        {/* 12 · FOOTER BOTTLE REVEAL -> centre image reveal */}
        <section className="nh-reveal" data-reveal-section>
          <div className="nh-reveal_clip" data-reveal-clip>
            <img src="/images/biovity-lobby.webp" alt="" data-reveal-img />
          </div>
          <img className="nh-reveal_capsule" src={IMG.chromeCapsule} alt="" data-reveal-capsule />
        </section>
      </div>

      <Footer />
    </div>
  );
}
