"use client";

import { ArrowRight, ChevronDown, Layers, Mail, MapPin, MessageCircle, Pencil, Phone, UserRound } from "lucide-react";
import { useLenis } from "lenis/react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { useEnquiry } from "./EnquiryContext";
import { CloseIcon } from "./icons";
import { CONTACT_METHODS, EMPTY_ENQUIRY, INTERESTS, validateEnquiry, type EnquiryValues } from "./enquiry";

function utmFromLocation() {
  const params = new URLSearchParams(window.location.search);
  const utm: Record<string, string> = {};
  params.forEach((value, key) => {
    if (key.startsWith("utm_") && value.length <= 200) utm[key] = value;
  });
  return utm;
}

export function EnquiryModal() {
  const { isOpen, interest, closeEnquiry } = useEnquiry();
  const [values, setValues] = useState<EnquiryValues>(EMPTY_ENQUIRY);
  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryValues, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "held" | "failed">("idle");
  const dialogRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  lenisRef.current = lenis;
  const titleId = useId();
  const noteId = useId();
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMounted(true);
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }
    setVisible(false);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setMounted(false), reduce ? 0 : 360);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    setValues((current) => ({ ...current, interest }));
    setStatus("idle");
  }, [interest, isOpen]);

  useEffect(() => {
    if (!mounted) return;
    returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const scrollY = window.scrollY;
    lenisRef.current?.stop();
    document.documentElement.classList.add("enquiry-open");
    const body = document.body;
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeEnquiry();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const nodes = [...dialogRef.current.querySelectorAll<HTMLElement>("button, textarea, input, select, a[href]")].filter(
        (node) => !node.hasAttribute("disabled") && node.tabIndex !== -1,
      );
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("enquiry-open");
      body.style.position = "";
      body.style.top = "";
      body.style.left = "";
      body.style.right = "";
      body.style.width = "";
      window.scrollTo(0, scrollY);
      lenisRef.current?.resize();
      lenisRef.current?.start();
      lenisRef.current?.scrollTo(scrollY, { immediate: true, force: true });
      returnFocus.current?.focus();
    };
  }, [closeEnquiry, mounted]);

  useEffect(() => {
    if (!visible) return;
    const frame = requestAnimationFrame(() => nameRef.current?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(frame);
  }, [visible]);

  if (!mounted) return null;

  function update<K extends keyof EnquiryValues>(key: K, value: EnquiryValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const nextErrors = validateEnquiry(values);
    setErrors(nextErrors);
    const firstInvalid = (["name", "mobile", "email", "interest", "contact", "message", "consent"] as const).find((key) => nextErrors[key]);
    if (firstInvalid) {
      dialogRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          mobile: values.mobile.trim(),
          email: values.email.trim(),
          interest: values.interest,
          city: values.city.trim(),
          contact: values.contact,
          message: values.message.trim(),
          consent: values.consent,
          company: values.company,
          utm: utmFromLocation(),
        }),
      });
      const payload = (await response.json().catch(() => null)) as { ok?: boolean; code?: string } | null;
      if (payload?.ok) {
        setStatus("sent");
        setValues(EMPTY_ENQUIRY);
        return;
      }
      setStatus(payload?.code === "not_configured" ? "held" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className={visible ? "enquiry-backdrop is-open" : "enquiry-backdrop"} onClick={closeEnquiry}>
      <div
        className="enquiry-dialog enquiry-dialog-glass"
        data-lenis-prevent=""
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={status === "sent" ? undefined : noteId}
        ref={dialogRef}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="enquiry-head">
          <h2 id={titleId}>Let’s start with a conversation.</h2>
          <button className="enquiry-close" type="button" aria-label="Close enquiry" onClick={closeEnquiry}>
            <CloseIcon size={22} />
          </button>
        </div>
        {status === "sent" ? (
          <p className="enquiry-success">Thank you. Our patient coordinator will be in touch soon.</p>
        ) : (
          <form onSubmit={onSubmit} noValidate>
            <p className="enquiry-demo" id={noteId}>
              Wireframe demonstration only. No information will be submitted.
            </p>
            <div className="enquiry-field-row">
              <label>
                Full name
                <span className="enquiry-field">
                  <UserRound className="enquiry-field-icon" aria-hidden="true" size={19} />
                  <input
                    ref={nameRef}
                    name="name" placeholder="Enter your full name"
                    autoComplete="name"
                    value={values.name}
                    aria-invalid={errors.name ? true : undefined}
                    onChange={(event) => update("name", event.target.value)}
                  />
                </span>
                {errors.name ? <span className="field-error">{errors.name}</span> : null}
              </label>
              <label>
                Mobile number (with country code)
                <span className="enquiry-field">
                  <Phone className="enquiry-field-icon" aria-hidden="true" size={19} />
                  <input
                    name="mobile" placeholder="e.g. +91 98765 43210"
                    autoComplete="tel"
                    inputMode="tel"
                    value={values.mobile}
                    aria-invalid={errors.mobile ? true : undefined}
                    onChange={(event) => update("mobile", event.target.value)}
                  />
                </span>
                {errors.mobile ? <span className="field-error">{errors.mobile}</span> : null}
              </label>
            </div>
            <div className="enquiry-field-row">
              <label>
                Email
                <span className="enquiry-field">
                  <Mail className="enquiry-field-icon" aria-hidden="true" size={19} />
                  <input
                    name="email" placeholder="Enter your email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    aria-invalid={errors.email ? true : undefined}
                    onChange={(event) => update("email", event.target.value)}
                  />
                </span>
                {errors.email ? <span className="field-error">{errors.email}</span> : null}
              </label>
              <label>
                City
                <span className="enquiry-field">
                  <MapPin className="enquiry-field-icon" aria-hidden="true" size={19} />
                  <input name="city" placeholder="Enter your city" autoComplete="address-level2" value={values.city} onChange={(event) => update("city", event.target.value)} />
                </span>
              </label>
            </div>
            <label>
              I’m interested in
              <span className="enquiry-field">
                <Layers className="enquiry-field-icon" aria-hidden="true" size={19} />
                <select
                  name="interest"
                  value={values.interest}
                  aria-invalid={errors.interest ? true : undefined}
                  onChange={(event) => update("interest", event.target.value as EnquiryValues["interest"])}
                >
                  {INTERESTS.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
                <ChevronDown className="enquiry-select-arrow" aria-hidden="true" size={17} />
              </span>
              {errors.interest ? <span className="field-error">{errors.interest}</span> : null}
            </label>
            <label>
              Best way to reach you
              <span className="enquiry-field">
                <MessageCircle className="enquiry-field-icon" aria-hidden="true" size={19} />
                <select
                  name="contact"
                  value={values.contact}
                  aria-invalid={errors.contact ? true : undefined}
                  onChange={(event) => update("contact", event.target.value as EnquiryValues["contact"])}
                >
                  {CONTACT_METHODS.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
                <ChevronDown className="enquiry-select-arrow" aria-hidden="true" size={17} />
              </span>
              {errors.contact ? <span className="field-error">{errors.contact}</span> : null}
            </label>
            <label>
              Anything you’d like us to know (optional)
              <span className="enquiry-field enquiry-field-message">
                <Pencil className="enquiry-field-icon" aria-hidden="true" size={19} />
                <textarea name="message" placeholder="Share a few details (optional)" rows={3} value={values.message} onChange={(event) => update("message", event.target.value)} />
              </span>
              {errors.message ? <span className="field-error">{errors.message}</span> : null}
            </label>
            <label className="enquiry-consent">
              <input
                type="checkbox"
                name="consent"
                checked={values.consent}
                aria-invalid={errors.consent ? true : undefined}
                onChange={(event) => update("consent", event.target.checked)}
              />
              <span>I agree to be contacted and to the <a href="/privacy" target="_blank" rel="noopener noreferrer">privacy policy</a>.</span>
            </label>
            {errors.consent ? <p className="enquiry-error">{errors.consent}</p> : null}
            <p className="enquiry-privacy">Privacy wording and CRM integration to be approved before launch.</p>
            <p className="enquiry-hp" aria-hidden="true">
              <label>
                Company
                <input
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.company}
                  onChange={(event) => update("company", event.target.value)}
                />
              </label>
            </p>
            {status === "held" ? <p className="enquiry-status">Nothing was submitted. Your details stayed in this browser.</p> : null}
            {status === "failed" ? <p className="enquiry-status">This enquiry could not be sent. Please try again.</p> : null}
            <button className="enquiry-submit" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "SENDING…" : "SUBMIT ENQUIRY"} <ArrowRight aria-hidden="true" size={21} />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
