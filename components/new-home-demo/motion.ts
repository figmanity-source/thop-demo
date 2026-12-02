"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import Lenis from "lenis";

/**
 * Motion system, ported from the reference bundle (polpharmabiologics.com, odyn.js):
 * Lenis {lerp .05, wheelMultiplier 1.2} on the GSAP ticker, SplitText line-mask reveals
 * (yPercent 110 -> 0, .8s, stagger .1, expo.out, start "top 80%"), clip-path divider reveals,
 * scrubbed pinned scenes (hero -> diamond media, "we know" apla, key-pillars ring), footer parallax.
 */
export function initMotion(root: HTMLElement) {
  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);
  CustomEase.create("osmo", "0.625, 0.05, 0, 1");
  CustomEase.create("parallax", "0.7, 0.05, 0.13, 1");
  CustomEase.create("swiper", "0.22, 1, 0.36, 1");

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const q = <T extends Element = HTMLElement>(s: string, p: ParentNode = root) => p.querySelector(s) as T | null;
  const qa = <T extends Element = HTMLElement>(s: string, p: ParentNode = root) => Array.from(p.querySelectorAll(s)) as T[];

  window.history.scrollRestoration = "manual";
  window.scrollTo(0, 0);

  const lenis = new Lenis({ lerp: 0.05, wheelMultiplier: 1.2 });
  (window as unknown as { lenis: Lenis }).lenis = lenis;
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (t: number) => lenis.raf(t * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const onClick = (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
    if (!a) return;
    const id = a.getAttribute("href") || "#";
    if (id === "#") { e.preventDefault(); return; }
    const target = id === "#nhd-top" ? 0 : document.querySelector(id);
    if (target === null) return;
    e.preventDefault();
    lenis.scrollTo(target as HTMLElement | number, { duration: 1.8, easing: (t) => 1 - Math.pow(1 - t, 4) });
  };
  root.addEventListener("click", onClick);

  const splits: SplitText[] = [];
  const mm = gsap.matchMedia();
  const ctx = gsap.context(() => {
    /* ---------- LOADER + HERO INTRO ---------- */
    const loader = q("[data-loader]");
    const heroBg = q("[data-hero-bg]");
    const heroSplits = qa("[data-hero-split]");
    const heroLines: Element[][] = heroSplits.map((el) => {
      const s = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "nhd-line" });
      splits.push(s);
      gsap.set(s.lines, { yPercent: 110 });
      return s.lines;
    });
    gsap.set(heroSplits, { autoAlpha: 1 });
    gsap.set(heroBg, { scale: 1.18 });
    gsap.set("[data-nav], [data-ui-reveal], .nh-hero_cta", { autoAlpha: 0, y: -12 });
    lenis.stop();

    const heroIn = () => {
      heroLines.forEach((lines, i) => gsap.to(lines, { yPercent: 0, duration: 0.8, stagger: 0.1, ease: "expo.out", delay: i * 0.35 }));
      gsap.to("[data-nav], [data-ui-reveal], .nh-hero_cta", { autoAlpha: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.08, delay: 0.3, clearProps: "all" });
    };

    if (loader && !reduce) {
      const capL = q(".loader_cap.is-left", loader)!;
      const capR = q(".loader_cap.is-right", loader)!;
      const square = q(".loader_square", loader)!;
      const circle = q(".loader_circle", loader)!;
      const d = circle.getBoundingClientRect().width || 30;
      const cover = Math.ceil(Math.hypot(innerWidth, innerHeight) / d) + 4;
      const a = square.getBoundingClientRect(), b = circle.getBoundingClientRect();
      const half = (b.left + b.width / 2 - (a.left + a.width / 2)) / 2;
      const tl = gsap.timeline({ delay: 0.5, defaults: { ease: "expo.out", duration: 1 } });
      tl.addLabel("texts")
        .to(capL, { top: "50%", yPercent: -50 }, "texts")
        .to(capR, { bottom: "50%", yPercent: 50 }, "texts")
        .addLabel("shapes", "texts+=0.45")
        .to(square, { x: half, rotation: 90, borderRadius: "50%", duration: 1, ease: "power3.out" }, "shapes")
        .to(circle, { x: -half, duration: 1, ease: "power3.out" }, "shapes")
        .to([capL, capR], { autoAlpha: 0, duration: 0.4, ease: "power2.out" }, "shapes+=0.6")
        .to(square, { autoAlpha: 0, duration: 0.2 }, "shapes+=0.8")
        .to(circle, { scale: cover, duration: 0.8, ease: "power4.in" }, "<")
        .to(loader, { autoAlpha: 0, duration: 0.35, ease: "power2.out" })
        .set(loader, { display: "none" })
        .addLabel("heroStart", "-=0.6")
        .to(heroBg, { scale: 1, duration: 2.5, ease: "power3.out" }, "heroStart")
        .add(heroIn, "heroStart+=0.2")
        .add(() => lenis.start(), "heroStart+=0.4");
    } else {
      if (loader) gsap.set(loader, { display: "none" });
      gsap.set(heroBg, { scale: 1 });
      heroIn();
      lenis.start();
    }

    /* hero parallax + mouse drift (ref: data-parallax on .home-hero_background + WebGL pointer response) */
    const hero = q("[data-hero-section]");
    if (hero && heroBg) {
      gsap.to(q("img", heroBg), { yPercent: 14, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
      gsap.to("[data-hero-overlay]", { opacity: 1, ease: "power2.out", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
      const xTo = gsap.quickTo(q(".nh-hero_sheen", heroBg), "x", { duration: 1.2, ease: "power3.out" });
      const yTo = gsap.quickTo(q(".nh-hero_sheen", heroBg), "y", { duration: 1.2, ease: "power3.out" });
      const ix = gsap.quickTo(q("img", heroBg), "x", { duration: 1.6, ease: "power3.out" });
      const onMove = (e: PointerEvent) => {
        const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
        xTo(nx * 160); yTo(ny * 120); ix(nx * -18);
      };
      hero.addEventListener("pointermove", onMove);
    }

    /* ---------- GENERIC REVEALS ---------- */
    qa("[data-split]").forEach((el) => {
      gsap.set(el, { autoAlpha: 1 });
      const s = SplitText.create(el, {
        type: "lines", mask: "lines", linesClass: "nhd-line", autoSplit: true,
        onSplit(inst) {
          return gsap.from(inst.lines, { yPercent: 110, duration: 0.8, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 80%", once: true } });
        },
      });
      splits.push(s);
    });
    qa("[data-reveal='fade']").forEach((el) => {
      gsap.fromTo(el, { opacity: 0, y: "2.5rem", filter: "blur(8px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
    });
    qa("[data-hdiv]").forEach((el) => {
      gsap.fromTo(el, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play none none reverse" } });
    });
    qa("[data-square]").forEach((el) => {
      gsap.fromTo(el, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play none none reverse" } });
    });
    qa("[data-bracket-clip]").forEach((el) => {
      gsap.fromTo(el, { clipPath: "inset(50% 0% 50% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 80%" } });
    });
    qa("[data-bracket]").forEach((el) => {
      gsap.fromTo(qa("span", el), { clipPath: "inset(0% 50% 0% 50%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power3.out", stagger: 0.08, scrollTrigger: { trigger: el, start: "top 85%" } });
    });
    qa("[data-img-scale]").forEach((el) => {
      gsap.fromTo(el, { scale: 1.5 }, { scale: 1, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 80%" } });
    });
    qa("[data-vline]").forEach((el) => {
      gsap.fromTo(el, { scaleY: 0 }, { scaleY: 1, transformOrigin: "top center", duration: 1.5, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 65%" } });
    });
    qa("[data-blur-in]").forEach((el) => {
      gsap.fromTo(el, { filter: "blur(14px)", opacity: 0.35 }, { filter: "blur(0px)", opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 98%", end: "top 62%", scrub: true } });
    });

    /* ---------- HOW-IT-WORKS SCRUB (diamond media) ---------- */
    const hiw = q("[data-hiw]");
    if (hiw) {
      const mask = q("[data-hiw-mask]", hiw), media = q("[data-hiw-media]", hiw), cap = q("[data-hiw-capsule]", hiw), frame = q("[data-hiw-frame]", hiw);
      const header = q("[data-hiw-header]", hiw), what = q("[data-hiw-what]", hiw), bubbles = q("[data-hiw-bubbles]", hiw);
      const set1 = qa(".stat", q("[data-stats='1']", hiw)!), set2 = qa(".stat", q("[data-stats='2']", hiw)!);
      gsap.set([...set1, ...set2, what], { autoAlpha: 0, y: 24 });
      gsap.set(cap, { autoAlpha: 0, scale: 0.25, rotation: -38 });
      gsap.set(frame, { autoAlpha: 0, scale: 1.5 });
      gsap.set(mask, { scale: 0.42, yPercent: 26 });
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: hiw, start: "top top", end: "bottom bottom", scrub: 0.6 } });
      tl.to(mask, { scale: 0.95, yPercent: 0, duration: 1.6, ease: "power1.inOut" }, 0)
        .to(header, { autoAlpha: 0, yPercent: -30, duration: 1 }, 1.4)
        .to(mask, { scale: 1.6, duration: 1.6, ease: "power1.in" }, 1.6)
        .fromTo(media, { scale: 1.45, yPercent: 8 }, { scale: 1, yPercent: -6, duration: 5 }, 0)
        .to(set1, { autoAlpha: 1, y: 0, stagger: 0.15, duration: 0.5 }, 2.6)
        .to(what, { autoAlpha: 1, y: 0, duration: 0.6 }, 2.8)
        .to(cap, { autoAlpha: 1, scale: 2.1, rotation: -14, duration: 2.6, ease: "power2.inOut" }, 3.0)
        .to(media, { opacity: 0.35, duration: 1.6 }, 3.4)
        .to(bubbles, { opacity: 1, duration: 1 }, 3.4)
        .to(set1, { autoAlpha: 0, y: -24, stagger: 0.1, duration: 0.4 }, 5.2)
        .to(set2, { autoAlpha: 1, y: 0, stagger: 0.15, duration: 0.5 }, 5.6)
        .to(cap, { scale: 0.5, rotation: 24, duration: 2, ease: "power2.inOut" }, 6.0)
        .to(frame, { autoAlpha: 1, scale: 1, duration: 1.6, ease: "power2.out" }, 6.4)
        .to(media, { opacity: 0, duration: 1.2 }, 6.4)
        .to(bubbles, { opacity: 0, duration: 1.2 }, 7.2)
        .to([cap, frame], { yPercent: -18, duration: 1.6 }, 8.4)
        .to({}, { duration: 0.4 }, 9.6);
    }

    /* ---------- WE KNOW (pinned, apla clip reveal) ---------- */
    const wk = q("[data-wk]");
    if (wk) {
      const big = q("[data-wk-big]", wk), img = q("[data-wk-img]", wk), apla = q("[data-wk-apla]", wk);
      const lines = qa(".wk_line > span", wk);
      const w1rest = qa(".is-base .diamond-icon, .is-base .wk_note", wk);
      const goal = q("[data-wk-goal]", wk)!;
      const gs = SplitText.create(goal, { type: "lines", mask: "lines", linesClass: "nhd-line" });
      splits.push(gs);
      const aplaRest = qa(".is-apla .diamond-icon, .is-apla .wk_note, .wk_goal-title", wk);
      gsap.set(lines, { yPercent: 110 });
      gsap.set(gs.lines, { yPercent: 110 });
      gsap.set([...w1rest, ...aplaRest], { autoAlpha: 0, y: 16 });
      gsap.set(apla, { clipPath: "inset(100% 0% 0% 0%)" });
      mm.add({ desk: "(min-width: 992px)", mob: "(max-width: 991px)" }, (c) => {
        const desk = c.conditions?.desk;
        const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: wk, start: "top top", end: "bottom bottom", scrub: 0.6 } });
        tl.fromTo(img, { filter: "blur(22px)", scale: 1.18, rotation: -6 }, { filter: "blur(0px)", scale: 1, rotation: 0, duration: 4, ease: "power2.out" }, 0);
        if (desk) tl.fromTo(big, { scale: 1, x: 0, y: 0 }, { scale: 0.36, y: () => -innerHeight * 0.06, duration: 2.4, ease: "power2.inOut" }, 0.4);
        else tl.fromTo(big, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1 }, 0.6);
        tl.to(lines, { yPercent: 0, stagger: 0.25, duration: 0.9, ease: "power2.out" }, 1.6)
          .to(w1rest, { autoAlpha: 1, y: 0, stagger: 0.2, duration: 0.6 }, 3.2)
          .to(apla, { clipPath: "inset(0% 0% 0% 0%)", duration: 2.5, ease: "power1.inOut" }, 5)
          .to(aplaRest[aplaRest.length - 1], { autoAlpha: 1, y: 0, duration: 0.6 }, 6.6)
          .to(gs.lines, { yPercent: 0, stagger: 0.2, duration: 0.9, ease: "power2.out" }, 7)
          .to(aplaRest.slice(0, -1), { autoAlpha: 1, y: 0, stagger: 0.2, duration: 0.6 }, 8)
          .to({}, { duration: 1 }, 9);
      });
    }

    /* ---------- KEY PILLARS (5 steps) ---------- */
    const kp = q("[data-kp]");
    if (kp) {
      const copies = qa("[data-copy]", kp);
      const copyLines = copies.map((c) => {
        let ls: Element[] = [];
        qa(".kp_heading, .kp_par", c).forEach((el) => { const s = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "nhd-line" }); splits.push(s); ls = ls.concat(s.lines); });
        return ls;
      });
      const steps = qa("[data-step]", kp), dots = qa("[data-dot]", kp);
      const ring = q<SVGCircleElement>("[data-kp-ring]", kp)!;
      const len = ring.getTotalLength();
      ring.style.strokeDasharray = `${len}`;
      ring.style.strokeDashoffset = `${len}`;
      let cur = -1;
      const setStep = (i: number) => {
        if (i === cur) return;
        cur = i;
        copies.forEach((c, n) => gsap.set(c, { zIndex: n === i ? 2 : 1, autoAlpha: n === i ? 1 : 0 }));
        gsap.fromTo(copyLines[i], { yPercent: 110 }, { yPercent: 0, duration: 0.8, stagger: 0.1, ease: "expo.out", overwrite: true });
        steps.forEach((s, n) => s.classList.toggle("is-active", n === i));
        dots.forEach((s, n) => s.classList.toggle("is-active", n === i));
      };
      setStep(0);
      const media = q("[data-kp-media]", kp);
      ScrollTrigger.create({
        trigger: kp, start: "top top", end: "bottom bottom", scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          setStep(Math.min(copies.length - 1, Math.floor(p * copies.length * 0.999)));
          ring.style.strokeDashoffset = `${len * (1 - p)}`;
        },
      });
      gsap.fromTo(media, { rotation: -28, scale: 1.25, xPercent: -6 }, { rotation: 52, scale: 1.05, xPercent: 6, ease: "none", scrollTrigger: { trigger: kp, start: "top top", end: "bottom bottom", scrub: 0.8 } });
      steps.forEach((s, i) => s.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const top = kp.getBoundingClientRect().top + scrollY;
        const span = kp.offsetHeight - innerHeight;
        lenis.scrollTo(top + span * ((i + 0.5) / copies.length), { duration: 1.4 });
      }));
    }

    /* ---------- CONCEPT (parallax wrapper + glass split) ---------- */
    const pw = q("[data-parallax-wrap]");
    if (pw) {
      const tl = gsap.timeline({ scrollTrigger: { trigger: pw, start: "clamp(top bottom)", end: "clamp(top top)", scrub: true, invalidateOnRefresh: true } });
      tl.from(q("[data-parallax-inner]", pw), { yPercent: -25, ease: "none" }, 0).from(q("[data-parallax-dark]", pw), { opacity: 0.5, ease: "none" }, 0);
      const st = { trigger: pw, start: "top 60%", end: "bottom top", scrub: 0.8 };
      gsap.fromTo("[data-concept-sq]", { rotation: -12, xPercent: -8, scale: 0.92 }, { rotation: 12, xPercent: -42, scale: 1.04, ease: "none", scrollTrigger: st });
      gsap.fromTo("[data-concept-ci]", { xPercent: 8, scale: 0.9 }, { xPercent: 42, scale: 1.06, ease: "none", scrollTrigger: st });
    }

    /* ---------- FAQ slider (ref: Swiper 2.25 slides, ease .22,1,.36,1) ---------- */
    const slider = q("[data-slider]");
    if (slider) {
      const track = q("[data-slider-track]", slider)!;
      const cards = qa(".ins_card", track);
      let index = 0, x = 0, startX = 0, startPos = 0, dragging = false;
      const maxX = () => Math.max(0, track.scrollWidth - slider.clientWidth);
      const step = () => (cards[1] ? cards[1].offsetLeft - cards[0].offsetLeft : 400);
      const go = (i: number) => {
        index = Math.max(0, Math.min(cards.length - 1, i));
        x = Math.min(index * step(), maxX());
        gsap.to(track, { x: -x, duration: 0.9, ease: "swiper" });
      };
      q("[data-slider-next]")?.addEventListener("click", () => go(index + 1));
      q("[data-slider-prev]")?.addEventListener("click", () => go(index - 1));
      slider.addEventListener("pointerdown", (e) => { dragging = true; startX = e.clientX; startPos = x; slider.setPointerCapture(e.pointerId); slider.classList.add("is-dragging"); });
      slider.addEventListener("pointermove", (e) => { if (!dragging) return; const nx = Math.max(-80, Math.min(maxX() + 80, startPos - (e.clientX - startX))); gsap.set(track, { x: -nx }); x = nx; });
      const end = () => { if (!dragging) return; dragging = false; slider.classList.remove("is-dragging"); go(Math.round(x / step())); };
      slider.addEventListener("pointerup", end);
      slider.addEventListener("pointercancel", end);
    }

    /* team dots on mobile */
    const drag = q("[data-drag]");
    if (drag) {
      const dts = qa(".meet_dots span");
      drag.addEventListener("scroll", () => {
        const i = Math.round(drag.scrollLeft / (drag.scrollWidth / dts.length));
        dts.forEach((d, n) => d.classList.toggle("is-active", n === i));
      }, { passive: true });
    }

    /* ---------- CTA rings ---------- */
    gsap.fromTo(".nh-cta_ring", { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.12, ease: "none", scrollTrigger: { trigger: ".nh-cta", start: "top 90%", end: "center center", scrub: true } });

    /* ---------- FOOTER REVEAL (ref: bottle frame sequence + video clip) ---------- */
    const rv = q("[data-reveal-section]");
    if (rv) {
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: rv, start: "top bottom", end: "bottom bottom", scrub: 0.5 } });
      tl.fromTo("[data-reveal-clip]", { clipPath: "inset(42% 38% 0% 38% round 999px 999px 0px 0px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px 0px 0px 0px)", duration: 1 }, 0)
        .fromTo("[data-reveal-img]", { scale: 1.35 }, { scale: 1, duration: 1 }, 0)
        .fromTo("[data-reveal-capsule]", { yPercent: 40, rotation: -8, autoAlpha: 1 }, { yPercent: -60, rotation: 6, autoAlpha: 0, duration: 0.8 }, 0);
    }
    const ft = q("[data-footer]");
    if (ft) {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ft, start: "clamp(top bottom)", end: "clamp(top top)", scrub: true, invalidateOnRefresh: true } });
      tl.from(q("[data-footer-inner]", ft), { yPercent: -25, ease: "none" }, 0).from(q("[data-footer-dark]", ft), { opacity: 0.5, ease: "none" }, 0);
      const nav = document.querySelector("[data-nav]");
      ScrollTrigger.create({ trigger: ft, start: "clamp(top bottom)", end: "clamp(top top)", onUpdate: (s) => nav?.classList.toggle("is-hidden", s.progress >= 0.85) });
    }
  }, root);

  const onLoad = () => ScrollTrigger.refresh();
  window.addEventListener("load", onLoad);
  document.fonts?.ready.then(() => ScrollTrigger.refresh());

  return () => {
    window.removeEventListener("load", onLoad);
    root.removeEventListener("click", onClick);
    mm.revert();
    ctx.revert();
    splits.forEach((s) => s.revert());
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}
