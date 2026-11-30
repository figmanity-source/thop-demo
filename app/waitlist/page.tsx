import type { Metadata } from "next";
import Image from "next/image";
import { WaitlistForm } from "./WaitlistForm";
import styles from "./waitlist.module.css";

export const metadata: Metadata = {
  title: "BIOVITY | Join the waitlist",
  description: "Join the THOP waitlist.",
};

export default function WaitlistPage() {
  return (
    <main className={styles.page}>
      <section className={styles.intro} aria-labelledby="waitlist-title">
        <Image className={styles.thop} src="/waitlist/thop.png" width={278} height={91} alt="THOP" priority />
        <Image className={styles.biovity} src="/waitlist/biovity.png" width={216} height={49} alt="BIOVITY" priority />
        <div className={styles.copy}>
          <h1 id="waitlist-title">YOUR BIOLOGY IS YOUR GREATEST ASSET</h1>
          <p>Understand it. Invest in it.</p>
          <p>THOP is our five-step journey to help you live longer, and live well.<br />with you as you change</p>
        </div>
      </section>
      <WaitlistForm />
    </main>
  );
}
