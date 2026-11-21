import Link from "next/link";
import { hrefFor } from "./paths";
import type { Variant } from "./types";
import { whatsAppHref } from "./WhatsAppButton";

const groups = [
  { title: "THOP", links: [
    ["/#discover", "Discover"], ["/#bioblueprint", "BIOBLUEPRINT"], ["/#dox", "DOX"],
    ["/#cellution", "CELLUTION"], ["/#continuum", "CONTINUUM"],
  ] },
  { title: "Pathways", links: [
    ["/pathways/longevity", "Longevity"], ["/pathways/performance", "High performance"],
    ["/pathways/metabolic", "Metabolic health"], ["/pathways/fertility", "Fertility"],
    ["/pathways/joints", "Joints and recovery"], ["/pathways/executive", "The busy executive"],
  ] },
  { title: "Explore", links: [
    ["/science", "Science"], ["/your-journey", "Your Journey"], ["/centre", "The BIOVITY Centre"],
    ["/ethics-committee", "Ethics Committee"], ["/home-v2", "Home V2"],
  ] },
] as const;

const policies = [
  ["/privacy", "Privacy Policy"],
  ["/terms", "Terms of Use"],
  ["/medical-disclaimer", "Medical Disclaimer"],
  ["/cookies", "Cookie Policy"],
] as const;

export function Footer({ variant }: { variant: Variant }) {
  return (
    <footer className="site-footer">
      <strong>BIOVITY</strong>
      <div className="footer-groups">
        {groups.map(({ title, links }) => (
          <div className="footer-group" key={title}>
            <h2>{title}</h2>
            <ul>
              {links.map(([path, label]) => <li key={path}><Link href={hrefFor(path, variant)}>{label}</Link></li>)}
            </ul>
          </div>
        ))}
        <div className="footer-group">
          <h2>Contact</h2>
          <ul>
            <li>Address [to be supplied]</li>
            <li>Phone [to be supplied]</li>
            <li>Email [to be supplied]</li>
            <li>Hours [to be supplied]</li>
            <li><a href={whatsAppHref()} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-meta">
        <div className="footer-links">
          {policies.map(([path, label]) => <Link key={path} href={hrefFor(path, variant)}>{label}</Link>)}
        </div>
        <p>This website is for general information. It does not replace advice from a registered doctor. All medical decisions at BIOVITY are made by registered medical practitioners.</p>
        <p>BIOVITY · BIOLOGICAL LONGEVITY CENTRE · Mumbai, India</p>
      </div>
    </footer>
  );
}
