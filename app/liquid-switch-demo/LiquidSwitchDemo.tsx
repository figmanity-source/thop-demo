"use client";

import { useState } from "react";
import { LiquidGlassSwitch } from "@/components/ui/LiquidGlassSwitch";
import styles from "./demo.module.css";

export function LiquidSwitchDemo() {
  const [dark, setDark] = useState(false);

  return (
    <main className={styles.page}>
      <section className={styles.hero} data-dark={dark ? "" : undefined}>
        <LiquidGlassSwitch size="xl" checked={dark} onChange={setDark} label="Theme" />
        <p className={styles.note}>Click, drag the lens, or use Space / Enter / arrow keys.</p>
      </section>

      <div className={styles.grid}>
        <section className={`${styles.stage} ${styles.paper}`}>
          <p className={styles.eyebrow}>On Paper</p>
          <div className={styles.row}>
            <LiquidGlassSwitch size="sm" label="Small" />
            <LiquidGlassSwitch size="md" defaultChecked label="Medium" />
            <LiquidGlassSwitch size="lg" label="Large" />
          </div>
        </section>
        <section className={`${styles.stage} ${styles.graphite}`}>
          <p className={styles.eyebrow}>On Graphite</p>
          <div className={styles.row}>
            <LiquidGlassSwitch size="sm" label="Small" />
            <LiquidGlassSwitch size="md" defaultChecked label="Medium" />
            <LiquidGlassSwitch size="lg" label="Large" />
          </div>
        </section>
      </div>
    </main>
  );
}
