import Link from "next/link";
import { hrefFor } from "./paths";
import type { Variant } from "./types";

export function Footer({ variant }: { variant: Variant }) {
  const href = (path: string) => hrefFor(path, variant);
  return (
    <footer>
      <strong>BIOVITY</strong>
      <div className="footer-links">
        <Link href={href("/")}>THOP</Link>
        <Link href="/home-v2">HOME V2</Link>
        <Link href={href("/bioblueprint")}>BIOBLUEPRINT</Link>
        <Link href={href("/science")}>SCIENCE</Link>
        <Link href={href("/your-journey")}>YOUR JOURNEY</Link>
        <Link href={href("/about")}>ABOUT</Link>
        <Link href={href("/members")}>MEMBER LOGIN</Link>
      </div>
      <div>
        Concept preview · Illustrative visuals and sample data
        <br />
        This website is for general information. It does not replace advice from a registered doctor.
      </div>
    </footer>
  );
}
