import { FOOTER } from "./content";

export default function Footer() {
  return (
    <div className="footer-wrap" data-footer>
      <div role="contentinfo" className="footer" data-footer-inner>
        <div className="container footer_grid">
          <div className="footer_left">
            <img className="footer_logo" src="/waitlist/thop.png" alt="THOP" width={278} height={91} />
            <div className="footer_deco" aria-hidden>
              <span className="footer_sq"><i /></span>
              <span className="footer_ci" />
            </div>
          </div>
          <div className="footer_right">
            <div className="footer_office">
              <p className="b-l">{FOOTER.officeTitle}</p>
              {FOOTER.office.map((l) => <p className="b-s muted" key={l}>{l}</p>)}
            </div>
            <div className="footer_links">
              <span className="footer_hr" />
              <div className="footer_main">
                {FOOTER.main.map(([h, t]) => <a key={t} href={h} className="footer_link">{t}</a>)}
              </div>
              <div className="footer_small">
                {FOOTER.small.map(([h, t]) => <a key={t} href={h} className="footer_link is-small">{t}</a>)}
              </div>
            </div>
            <p className="caption footer_disc">{FOOTER.disclaimer}</p>
            <div className="footer_bottom b-s">
              <span>{FOOTER.copy}</span>
              <span className="muted">BIOVITY · Biological Longevity Centre · Mumbai, India</span>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-dark" data-footer-dark />
    </div>
  );
}
