import Link from "next/link";
import { whatsAppHref } from "@/components/thop/WhatsAppButton";
import { FOOTER } from "./content";

export function NewFooter() {
  return (
    <div className="nh-foot" role="contentinfo">
      <div className="nh-wrap">
        <span className="nh-thop" aria-hidden="true">THOP</span>
        <div className="nh-fcols">
          <div className="nh-fbrand">
            <b>BIOVITY</b>
            <small className="nh-mono nh-ink3">BIOLOGICAL LONGEVITY CENTRE</small>
          </div>
          {FOOTER.groups.map(({ title, links }) => (
            <div key={title}>
              <h2>{title}</h2>
              <ul>
                {links.map(([href, label]) => (
                  <li key={href} style={{ padding: 0 }}>{href.startsWith("#") ? <a href={href}>{label}</a> : <Link href={href}>{label}</Link>}</li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2>Contact</h2>
            <ul>
              {FOOTER.contact.map((line) => <li key={line}>{line}</li>)}
              <li style={{ padding: 0 }}><a href={whatsAppHref()} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            </ul>
          </div>
        </div>
        <div className="nh-legal">
          <nav aria-label="Policies" className="nh-mono">
            {FOOTER.policies.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
          <p>{FOOTER.disclaimer}</p>
          <span className="nh-mono">{FOOTER.line}</span>
        </div>
      </div>
    </div>
  );
}
