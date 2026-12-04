"use client";

import { useRef, useState, type FormEvent } from "react";
import { RefractiveGlassButton } from "@/components/ui/RefractiveGlassButton";
import { parseWaitlistFields, waitlistLimits } from "./fields";
import styles from "./waitlist.module.css";

type Status = "idle" | "loading" | "success" | "error";

export function WaitlistForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const submitting = useRef(false);
  const attempt = useRef<{ body: string; key: string; accepted: boolean } | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const fields = parseWaitlistFields(Object.fromEntries(new FormData(event.currentTarget)));
    if (!fields) {
      setFeedback("Enter your name, a valid email address, and a valid phone number.");
      setStatus("error");
      return;
    }
    const body = JSON.stringify(fields);
    if (attempt.current?.body !== body) attempt.current = { body, key: crypto.randomUUID(), accepted: false };
    const submission = attempt.current;
    if (submission.accepted) return;
    submitting.current = true;
    setStatus("loading");
    setFeedback("Submitting your request…");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "content-type": "application/json", "idempotency-key": submission.key },
        body,
      });
      const result = await response.json();
      if (response.ok && result.ok === true) {
        submission.accepted = true;
        setFeedback("You’ve joined the waitlist.");
        setStatus("success");
      } else {
        setFeedback(result.code === "not_configured"
          ? "Waitlist submissions are temporarily unavailable."
          : "Your request couldn’t be submitted. Please try again.");
        setStatus("error");
      }
    } catch {
      setFeedback("Your request couldn’t be submitted. Please try again.");
      setStatus("error");
    } finally {
      submitting.current = false;
    }
  }

  return (
    <form className={styles.form} aria-labelledby="waitlist-contact" onSubmit={submit}>
      <h2 id="waitlist-contact">CONTACT</h2>
      <fieldset className={styles.fields} disabled={status === "loading" || status === "success"}>
        <label>
          Name
          <input name="name" autoComplete="name" maxLength={waitlistLimits.name} required />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" maxLength={waitlistLimits.email} required />
        </label>
        <label>
          Phone
          <input name="phone" type="tel" autoComplete="tel" maxLength={waitlistLimits.phone} required />
        </label>
        <RefractiveGlassButton type="submit">
          {status === "loading" ? "Submitting…" : "Request Early Access"}
        </RefractiveGlassButton>
      </fieldset>
      <p className={styles.feedback} data-error={status === "error"} role="status">{feedback}</p>
    </form>
  );
}
