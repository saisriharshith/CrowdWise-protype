import { useState, type Dispatch, type SetStateAction } from "react";
import { words as w, type Text, games } from "./content";
import { initial, pages, type Page, type Progress, type Repeat } from "./progress";
export { completed, totalSteps, ready, nextStep } from "./progress";
const paths = {
  home: "m3 10 9-7 9 7v10h-6v-6H9v6H3z",
  profile: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM15.5 9a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0ZM5.5 19a6.5 4.5 0 0 1 13 0",
  shield: "M12 22s7-3.5 7-9V5l-7-3-7 3v8c0 5.5 7 9 7 9Z M9 12l2 2 4-4",
  arrow: "M4 12h15m-6-6 6 6-6 6",
  back: "M20 12H5m6 6-6-6 6-6",
  down: "m6 9 6 6 6-6",
  book: "M12 6v15M3 4h5a4 4 0 0 1 4 3 4 4 0 0 1 4-3h5v15h-5a4 4 0 0 0-4 2 4 4 0 0 0-4-2H3Z",
  game: "M7 7h10c3 0 4 3 5 8 .6 3-1 4-3 3l-3-3H8l-3 3c-2 1-3.6 0-3-3 1-5 2-8 5-8Zm0 2v6m-3-3h6m6-1h.01m3 2h.01",
  layers: "m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5",
  chart: "M4 4v16h17M9 15v-3m5 3V8m5 7V5",
  eye: "M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  compass: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-6-4-2 6-6 2 2-6 6-2Z",
  heart:
    "M20.8 5.6a5 5 0 0 0-7 0L12 7.4l-1.8-1.8a5 5 0 0 0-7 7L12 21l8.8-8.4a5 5 0 0 0 0-7ZM3 12h5l2-3 3 6 2-3h6",
  globe:
    "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2a16 16 0 0 1 0 20 16 16 0 0 1 0-20Z",
  user: "M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2",
  menu: "M4 6h16M4 12h16M4 18h16",
  close: "m6 6 12 12M6 18 18 6",
  check: "m4 12 5 5L20 6",
  play: "m8 5 12 7-12 7V5Z",
  flag: "M5 22V3m0 1c7-5 7 5 15 0v11c-8 5-8-5-15 0",
  alert:
    "M10.3 4.5 2.8 18a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.5a2 2 0 0 0-3.4 0ZM12 9v4m0 4h.01",
  award: "M19 9A7 7 0 1 1 5 9a7 7 0 0 1 14 0Zm-3.5 6 2 7-5.5-2-5.5 2 2-7",
  target: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-5 0a5 5 0 1 1-10 0 5 5 0 0 1 10 0Zm-5 0h.01",
} as const;
type IconName = keyof typeof paths;
function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      <path d={paths[name]} />
    </svg>
  );
}

const nav = [
  w("Home", "హోమ్"),
  w("Learn", "నేర్చుకోండి"),
  w("Interactive Games", "ఇంటరాక్టివ్ ఆటలు"),
  w("Real-Life Simulation", "వాస్తవ పరిస్థితుల అనుకరణ"),
  w("Profile", "ప్రొఫైల్"),
];
export const navIcons = ["home", "book", "game", "layers", "profile"] as const;
type Route = Page | "privacy";
const getPage = (): Page => pages.find((p) => `#${p}` === window.location.hash) ?? "home";
const getRoute = (): Route => (window.location.hash === "#privacy" ? "privacy" : getPage());
const wrap = "mx-auto w-full max-w-[1328px] px-5 sm:px-9 lg:px-12";
const card = "rounded-2xl border border-line bg-white shadow-[0_3px_10px_#101c2c04]";
const button =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg px-5 py-3 text-center text-sm font-bold transition-colors active:brightness-95 disabled:cursor-not-allowed disabled:opacity-50";
const primary = `${button} bg-amber text-ink hover:bg-amber-hover`;
const secondary = `${button} border border-slate-300 bg-white text-ink hover:bg-mist`;
const label = "text-xs font-bold uppercase tracking-[.15em]";
type Translate = (value: Readonly<Text>) => string;
const percent = (n: number, d: number) => Math.round((n / d) * 100);

function ProgressBar({ value, text }: { value: number; text: string }) {
  return (
    <div
      role="progressbar"
      aria-label={text}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      className="h-2 overflow-hidden rounded-full bg-mist"
    >
      <div
        className="h-full rounded-full bg-[#bd7607] transition-[width]"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

export type Context = {
  t: Translate;
  go: (page: Page, activity?: number) => void;
  progress: Progress;
  setProgress: Dispatch<SetStateAction<Progress>>;
};
export {
  Icon,
  pages,
  nav,
  getPage,
  getRoute,
  wrap,
  card,
  button,
  primary,
  secondary,
  label,
  games,
  initial,
  percent,
  ProgressBar,
};
export type { Page, Route, IconName, Progress, Translate, Repeat };
export function top() {
  document.querySelector("main")?.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}
export function focusActivity(id: string) {
  window.setTimeout(() => document.getElementById(id)?.focus(), 0);
}
export function Heading({
  title,
  text,
  kicker,
}: {
  title: string;
  text?: string;
  kicker?: string;
}) {
  return (
    <div className="mb-7 pt-9 sm:pt-11">
      {kicker && <div className="eyebrow mb-3">{kicker}</div>}
      <h1 className="text-[32px] sm:text-[42px] font-extrabold tracking-[-.04em] leading-tight">
        {title}
      </h1>
      {text && <p className="mt-2 text-muted leading-relaxed">{text}</p>}
    </div>
  );
}
export function Feedback({ ok, note, t }: { ok: boolean; note: string; t: Translate }) {
  return (
    <div
      role="status"
      className={`flex items-start gap-3 p-4 rounded-xl text-sm leading-relaxed ${ok ? "bg-emerald-50 text-safe" : "bg-orange-50 text-[#854005]"}`}
    >
      <Icon name={ok ? "check" : "alert"} size={20} />
      <div>
        <strong className="block mb-1">
          {ok
            ? t(w("Correct", "సరైన సమాధానం"))
            : t(w("Not quite. Here’s why.", "సరైన సమాధానం కాదు. కారణం:"))}
        </strong>
        {note}
      </div>
    </div>
  );
}
export function Art({
  src,
  alt,
  style = "",
  lazy = false,
  children,
}: {
  src: string;
  alt: string;
  style?: string;
  lazy?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className={"relative overflow-hidden bg-navy " + style}>
      <ArtImage key={src} src={src} alt={alt} lazy={lazy} />
      {children}
    </div>
  );
}
function ArtImage({ src, alt, lazy }: { src: string; alt: string; lazy: boolean }) {
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  if (state === "failed") {
    return (
      <div className="absolute inset-0 grid place-content-center p-4 text-center text-sm text-white">
        {alt || <Icon name="eye" size={28} />}
      </div>
    );
  }
  return (
    <>
      {state === "loading" && <div aria-hidden="true" className="absolute inset-0 bg-linear-to-br from-navy to-ink" />}
      <img
        onLoad={() => setState("ready")}
        onError={() => setState("failed")}
        className="absolute inset-0 size-full object-cover"
        src={`/${src}.webp`}
        alt={alt}
        decoding="async"
        loading={lazy ? "lazy" : "eager"}
      />
    </>
  );
}
export function Options({
  choices,
  selected,
  correct,
  pick,
  t,
}: {
  choices: Text[];
  selected?: number;
  correct: number;
  pick: (i: number) => void;
  t: Translate;
}) {
  return (
    <div className="grid gap-2.5">
      {choices.map((choice, i) => (
        <button
          key={i}
          id={`answer-option-${i}`}
          disabled={selected !== undefined && selected !== i}
          aria-disabled={selected === i || undefined}
          aria-pressed={selected === i}
          className={`option ${selected === undefined ? "" : i === correct ? "good" : selected === i ? "bad" : ""}`}
          onClick={() => {
            if (selected === undefined) pick(i);
          }}
        >
          <span className="size-7 shrink-0 grid place-items-center rounded-md border border-current text-xs">
            {selected !== undefined && i === correct ? (
              <Icon name="check" size={17} />
            ) : (
              String.fromCharCode(65 + i)
            )}
          </span>
          {t(choice)}
        </button>
      ))}
    </div>
  );
}
