"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, PointerEvent, ReactNode } from "react";
import { createLensMap, supportsBackdropSvgFilter, SWITCH_LENS_BLUR } from "./lensMap";
import styles from "./LiquidGlassSwitch.module.css";

type Size = "sm" | "md" | "lg" | "xl";

const TRACK_HEIGHT: Record<Size, number> = { sm: 28, md: 44, lg: 64, xl: 96 };
// Proportions measured from the shot video.
const KNOB_W = 1.47;
const KNOB_H = 1.84;
const TRACK_W = 2.78;

export type LiquidGlassSwitchProps = {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  size?: Size;
  /** Accessible name. Defaults to the visible state text. */
  label?: string;
  /** Visible text for [off, on]. Pass null to hide. */
  stateLabels?: [ReactNode, ReactNode] | null;
  /** Icons for [off, on]. Defaults to sun / moon. Pass null to hide. */
  icons?: [ReactNode, ReactNode] | null;
  disabled?: boolean;
  className?: string;
  id?: string;
  name?: string;
};

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="4.4" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <path d="M12 2.2v2.4M12 19.4v2.4M2.2 12h2.4M19.4 12h2.4M5.1 5.1l1.7 1.7M17.2 17.2l1.7 1.7M5.1 18.9l1.7-1.7M17.2 6.8l1.7-1.7" />
      </g>
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M19.6 14.9A7.6 7.6 0 0 1 9.1 4.4a.55.55 0 0 0-.75-.62A8.7 8.7 0 1 0 20.22 15.65a.55.55 0 0 0-.62-.75Z" />
    </svg>
  );
}

export function LiquidGlassSwitch({
  checked,
  defaultChecked = false,
  onChange,
  size = "md",
  label,
  stateLabels = ["Light", "Dark"],
  icons,
  disabled = false,
  className,
  id,
  name,
}: LiquidGlassSwitchProps) {
  const controlled = checked !== undefined;
  const [inner, setInner] = useState(defaultChecked);
  const isOn = controlled ? Boolean(checked) : inner;

  const h = TRACK_HEIGHT[size];
  const kw = Math.round(h * KNOB_W);
  const kh = Math.round(h * KNOB_H);
  const trackW = Math.round(h * TRACK_W);
  const travel = trackW - h;

  const filterId = `lgs-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [lens, setLens] = useState<{ url: string; scale: number } | null>(null);
  useEffect(() => {
    if (!supportsBackdropSvgFilter()) return;
    setLens(createLensMap(kw, kh));
  }, [kw, kh]);

  const [dragX, setDragX] = useState<number | null>(null);
  const drag = useRef<{ startX: number; startOffset: number; moved: boolean; pointerId: number } | null>(null);
  const suppressClick = useRef(false);
  const offset = dragX ?? (isOn ? travel : 0);

  const commit = useCallback(
    (next: boolean) => {
      if (disabled || next === isOn) return;
      if (!controlled) setInner(next);
      onChange?.(next);
    },
    [controlled, disabled, isOn, onChange],
  );

  const onPointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (disabled || event.button !== 0) return;
    drag.current = { startX: event.clientX, startOffset: isOn ? travel : 0, moved: false, pointerId: event.pointerId };
  };
  const onPointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    const state = drag.current;
    if (!state) return;
    const dx = event.clientX - state.startX;
    if (!state.moved && Math.abs(dx) < 4) return;
    if (!state.moved) {
      state.moved = true;
      event.currentTarget.setPointerCapture(state.pointerId);
    }
    setDragX(Math.min(Math.max(state.startOffset + dx, 0), travel));
  };
  const endDrag = (event: PointerEvent<HTMLButtonElement>) => {
    const state = drag.current;
    drag.current = null;
    if (!state?.moved) return;
    const finalX = dragX ?? state.startOffset;
    suppressClick.current = true;
    setDragX(null);
    commit(finalX > travel / 2);
    if (event.currentTarget.hasPointerCapture(state.pointerId)) event.currentTarget.releasePointerCapture(state.pointerId);
  };
  const onClick = () => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    commit(!isOn);
  };
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowRight") { event.preventDefault(); commit(true); }
    if (event.key === "ArrowLeft") { event.preventDefault(); commit(false); }
  };

  const [offIcon, onIcon] = icons === undefined ? [<SunIcon key="s" />, <MoonIcon key="m" />] : icons ?? [null, null];
  const texts = stateLabels ?? null;
  const accessibleName = label ?? (typeof texts?.[0] === "string" && typeof texts?.[1] === "string" ? `${texts[0]} / ${texts[1]}` : "Toggle");

  const style = {
    "--lgs-h": `${h}px`,
    "--lgs-kw": `${kw}px`,
    "--lgs-kh": `${kh}px`,
    "--lgs-track-w": `${trackW}px`,
    "--lgs-x": `${offset}px`,
    ...(lens ? { "--lgs-lens-filter": `url(#${filterId})` } : {}),
  } as CSSProperties;

  return (
    <button
      type="button"
      role="switch"
      id={id}
      name={name}
      aria-checked={isOn}
      aria-label={accessibleName}
      disabled={disabled}
      className={[styles.root, className].filter(Boolean).join(" ")}
      data-on={isOn ? "" : undefined}
      data-dragging={dragX !== null ? "" : undefined}
      style={style}
      onClick={onClick}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      {lens ? (
        <svg className={styles.defs} aria-hidden="true" focusable="false" width="0" height="0">
          <filter id={filterId} x="0" y="0" width={kw} height={kh} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feImage href={lens.url} x="0" y="0" width={kw} height={kh} preserveAspectRatio="none" result="raw" />
            <feGaussianBlur in="raw" stdDeviation={SWITCH_LENS_BLUR} result="map" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale={lens.scale} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
      ) : null}

      <span className={styles.track} aria-hidden="true">
        {texts ? (
          <>
            <span className={`${styles.text} ${styles.textOff}`}>{texts[0]}</span>
            <span className={`${styles.text} ${styles.textOn}`}>{texts[1]}</span>
          </>
        ) : null}
      </span>

      <span className={styles.knob} aria-hidden="true">
        <span className={styles.glass} />
        {offIcon || onIcon ? (
          <span className={styles.icons}>
            <span className={`${styles.icon} ${styles.iconOff}`}>{offIcon}</span>
            <span className={`${styles.icon} ${styles.iconOn}`}>{onIcon}</span>
          </span>
        ) : null}
        <span className={styles.rim} />
      </span>
    </button>
  );
}

export default LiquidGlassSwitch;
