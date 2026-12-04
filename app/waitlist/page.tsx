import type { Metadata } from "next";
import Image from "next/image";
import { WaitlistForm } from "./WaitlistForm";
import styles from "./waitlist.module.css";

export const metadata: Metadata = {
  title: "BIOVITY | Request early access",
  description: "Request early access to BIOVITY and THOP, The Human Optimisation Protocol.",
};

export default function WaitlistPage() {
  return (
    <div className={styles.page}>
      <div className={styles.header} role="banner">
        <Image className={styles.thop} src="/waitlist/thop_logo.svg" width={340} height={108} alt="THOP" priority />
        <Image className={styles.biovity} src="/waitlist/biovity_logo.svg" width={838} height={107} alt="BIOVITY" priority />
      </div>
      <main className={styles.layout}>
        <section className={styles.copy} aria-labelledby="waitlist-title">
          <h1 id="waitlist-title">Your body is the answer. Are you ready to look closer?</h1>
          <p>What you see, feel or measure is only part of the picture. Your biology holds deeper insights that can open new possibilities for personalised health and longevity.</p>
          <p>Introducing BIOVITY, India&apos;s First Biological Longevity Centre, home to THOP (The Human Optimisation Protocol), a proprietary five-step journey integrating biological assessment, personalised optimisation and continued clinical care.</p>
          <p className={styles.tagline}>More life in your years.<br />More years in your life.</p>
        </section>
        <WaitlistForm />
      </main>
    </div>
  );
}
