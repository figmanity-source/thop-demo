"use client";
import { useEffect, useRef, useState } from "react";
import { NAV } from "./content";
import { JourneyButton } from "./ui";

/** Builds one SVG outline of pills joined by curved "necks" — same geometry as the reference nav_menu-bg path. */
function gooPath(bounds: number[], W: number, H = 42) {
  const r = H / 2;
  const y0 = 0.5, y1 = H - 0.5, mid = H / 2;
  const neckTop = (c: number) =>
    `L${c - 26} ${y0} C${c - 18.75} ${y0} ${c - 12.38} ${y0 + 3.77} ${c - 8.73} ${y0 + 9.45} C${c - 6.8} ${y0 + 12.46} ${c - 3.72} ${mid - 5.5} ${c} ${mid - 5.5} C${c + 3.72} ${mid - 5.5} ${c + 6.8} ${y0 + 12.46} ${c + 8.73} ${y0 + 9.45} C${c + 12.38} ${y0 + 3.77} ${c + 18.75} ${y0} ${c + 26} ${y0}`;
  const neckBot = (c: number) =>
    `L${c + 26} ${y1} C${c + 18.75} ${y1} ${c + 12.38} ${y1 - 3.77} ${c + 8.73} ${y1 - 9.45} C${c + 6.8} ${y1 - 12.46} ${c + 3.72} ${mid + 5.5} ${c} ${mid + 5.5} C${c - 3.72} ${mid + 5.5} ${c - 6.8} ${y1 - 12.46} ${c - 8.73} ${y1 - 9.45} C${c - 12.38} ${y1 - 3.77} ${c - 18.75} ${y1} ${c - 26} ${y1}`;
  let d = `M${r} ${y0}`;
  bounds.forEach((c) => (d += neckTop(c)));
  d += `L${W - r} ${y0} A${r - 0.5} ${r - 0.5} 0 0 1 ${W - r} ${y1}`;
  [...bounds].reverse().forEach((c) => (d += neckBot(c)));
  d += `L${r} ${y1} A${r - 0.5} ${r - 0.5} 0 0 1 ${r} ${y0} Z`;
  return d;
}

export default function Header() {
  const menuRef = useRef<HTMLDivElement>(null);
  const [shape, setShape] = useState({ d: "", w: 600 });
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);

  useEffect(() => {
    const el = menuRef.current;
    if (!el) return;
    const measure = () => {
      const links = Array.from(el.querySelectorAll<HTMLElement>(".nav_link"));
      if (!links.length) return;
      const base = el.getBoundingClientRect().left;
      const W = el.getBoundingClientRect().width;
      const bounds: number[] = [];
      for (let i = 0; i < links.length - 1; i++) {
        const a = links[i].getBoundingClientRect();
        const b = links[i + 1].getBoundingClientRect();
        bounds.push((a.right + b.left) / 2 - base);
      }
      setShape({ d: gooPath(bounds, W), w: W });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("nhd-menu-open", open);
  }, [open]);

  return (
    <div role="banner" className={`nav ${open ? "nh-open" : ""}`} data-nav>
      <a href="/" className="nav_brand" aria-label="BIOVITY home">
        <img src="/waitlist/biovity.png" alt="BIOVITY" width={216} height={49} />
        <span className="nav_brand-sub">Biological Longevity Centre</span>
      </a>
      <div className="nav_links">
        <div className="nav_menu" ref={menuRef}>
          <div className="nav_menu-blur" style={{ clipPath: shape.d ? `path('${shape.d}')` : undefined }} />
          <svg className="nav_menu-bg" viewBox={`0 0 ${shape.w} 42`} preserveAspectRatio="none" aria-hidden>
            <path d={shape.d} className="nav_menu-shape" />
          </svg>
          {NAV.links.map((l) =>
            l.drop ? (
              <div key={l.label} className={`nav_drop ${drop ? "nh-open" : ""}`} onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}>
                <a href={l.href} className="nav_link is-drop" onClick={(e) => { e.preventDefault(); setDrop((v) => !v); }}>
                  {l.label}
                  <svg width="9" height="9" viewBox="0 0 10 10" aria-hidden><path d="M2 3.5 5 6.5 8 3.5" stroke="currentColor" fill="none" strokeWidth="1.2" /></svg>
                </a>
                <div className="nav_dropdown">
                  {l.drop.map((d) => (
                    <a key={d.label} href={d.href} className="nav_dropdown-link">{d.label}</a>
                  ))}
                </div>
              </div>
            ) : (
              <a key={l.label} href={l.href} className="nav_link">{l.label}</a>
            )
          )}
        </div>
        <JourneyButton className="nav_cta">{NAV.cta}</JourneyButton>
      </div>
      <button className="nav_burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        <span /><span /><span />
      </button>
      <div className="nav_mobile" aria-hidden={!open}>
        {NAV.links.map((l, i) => (
          <a key={l.label} href={l.href} onClick={() => setOpen(false)} style={{ transitionDelay: `${0.05 * i + 0.1}s` }}>{l.label}</a>
        ))}
        <JourneyButton className="nav_mobile-cta" onOpen={() => setOpen(false)}>{NAV.cta}</JourneyButton>
      </div>
    </div>
  );
}
