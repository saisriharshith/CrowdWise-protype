import { useEffect, useRef, useState } from "react";
import {
  type Translate,
  type Repeat,
  primary,
  secondary,
  Icon,
  card,
  ProgressBar,
  percent,
  focusActivity,
} from "./ui";
import { words as w, type Question } from "./content";
export default function Assessment({
  qs,
  t,
  onComplete,
  onExit,
  onFinish,
  onRetry,
  finishLabel,
  title,
}: {
  qs: Question[];
  t: Translate;
  onComplete: (result: Repeat) => void;
  onExit: () => void;
  onFinish: () => void;
  onRetry: () => void;
  finishLabel: string;
  title: string;
}) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(-1);
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<Repeat>();
  const [imageFailed, setImageFailed] = useState(false);
  const ref = useRef<HTMLHeadingElement>(null);
  const checked = index < answers.length;
  const q = qs[index];
  const current = checked ? answers[index] : selected;
  const headingFocus = () => window.setTimeout(() => ref.current?.focus(), 0);
  useEffect(() => {
    ref.current?.focus();
  }, []);
  function advance() {
    if (index < qs.length - 1) {
      setSelected(-1);
      setIndex(index + 1);
      setImageFailed(false);
      headingFocus();
      return;
    }
    const next = { answers, score: answers.filter((a, i) => a === qs[i].correct).length };
    setResult(next);
    onComplete(next);
    headingFocus();
  }
  if (result)
    return (
      <div className={`${card} mx-auto max-w-2xl p-6 text-center sm:p-12`}>
        <span className="mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl bg-amber/25 text-ink">
          <Icon name="award" size={31} />
        </span>
        <h2 ref={ref} tabIndex={-1} className="text-3xl font-extrabold">
          {t(w("Activity complete", "కార్యకలాపం పూర్తయింది"))}
        </h2>
        <p className="my-4 font-display text-5xl font-extrabold">
          {result.score}/{qs.length}
        </p>
        <p className="mb-6 text-muted">
          {t(w("Review your answers and explanations below.", "మీ జవాబులు, వివరణలు చూడండి."))}
        </p>
        <div className="mb-6 text-left">
          {qs.map((item, i) => (
            <details key={i} className="border-t border-slate-200 text-sm py-3">
              <summary className="min-h-11 font-semibold">
                <span className={item.correct === answers[i] ? "text-safe" : "text-danger"}>
                  {t(item.correct === answers[i] ? w("Correct", "సరైనది") : w("Review", "సమీక్ష"))}
                </span>{" "}
                · {t(item.prompt)}
              </summary>
              <p className="mt-2">
                {t(w("Your answer", "మీ సమాధానం"))}: {t(item.choices[answers[i]])}
              </p>
              <p className="text-muted mt-2">
                {t(item.choices[item.correct])}. {t(item.note)}
              </p>
            </details>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <button className={secondary} onClick={onExit}>{t(w("Review learning content", "అభ్యాస విషయాలను సమీక్షించండి"))}</button>
          <button className={secondary} onClick={onRetry}>{t(w("Try again", "మళ్లీ ప్రయత్నించండి"))}</button>
          <button className={primary} onClick={onFinish}>{finishLabel}<Icon name="arrow" size={18} /></button>
        </div>
      </div>
    );
  return (
    <div className={`${card} mx-auto max-w-4xl overflow-hidden`}>
      <div className="p-5 sm:p-9">
        <div className="mb-3 flex flex-wrap justify-between gap-2 text-sm font-bold text-muted">
          <span>{title}</span>
          <span>
            {t(w("Question", "ప్రశ్న"))} {index + 1} / {qs.length}
          </span>
        </div>
        <ProgressBar
          value={percent(answers.length, qs.length)}
          text={t(w("Activity progress", "కార్యకలాప పురోగతి"))}
        />
        <h2 ref={ref} tabIndex={-1} className="my-6 text-2xl font-extrabold sm:text-3xl">
          {t(q.prompt)}
        </h2>
        {q.visual && (
          <figure className="mb-5 overflow-hidden rounded-xl bg-mist">
            {imageFailed ? (
              <p className="p-4 text-sm">{t(q.visual.alt)}</p>
            ) : (
              <img className="w-full" src={q.visual.src} alt={t(q.visual.alt)} onError={() => setImageFailed(true)} />
            )}
          </figure>
        )}
        <fieldset className={`grid gap-3 ${q.choices.length === 2 ? "sm:grid-cols-2" : ""}`}>
          <legend className="sr-only">{t(w("Choose an answer", "సమాధానాన్ని ఎంచుకోండి"))}</legend>
          {q.choices.map((choice, i) => (
            <label
              key={i}
              className={`flex min-h-14 items-center gap-3 rounded-xl border px-4 py-3 text-sm font-semibold ${checked && i === q.correct ? "border-safe bg-emerald-50 text-safe" : checked && i === current ? "border-danger bg-red-50 text-danger" : i === current ? "border-[#ad6d0a] bg-amber/15" : "border-slate-200 bg-white"} ${checked ? "" : "cursor-pointer hover:border-[#ad6d0a]"}`}
            >
              <input
                type="radio"
                name="choice"
                className="size-4 shrink-0 accent-[#85530a]"
                checked={current === i}
                disabled={checked}
                onChange={() => setSelected(i)}
              />
              <span className="flex-1">{t(choice)}</span>
              {checked && i === q.correct && <Icon name="check" size={19} />}
              {checked && i === current && i !== q.correct && <Icon name="close" size={18} />}
            </label>
          ))}
        </fieldset>
        {checked && (
          <div
            role="status"
            className={`mt-5 rounded-xl border p-4 text-sm leading-relaxed ${current === q.correct ? "border-emerald-200 bg-emerald-50 text-safe" : "border-amber-300 bg-[#fff6e5] text-[#673e08]"}`}
          >
            <strong className="block">
              {current === q.correct
                ? t(w("Correct", "సరైన సమాధానం"))
                : t(w("A safer way to think about it", "ఇంకా సురక్షితంగా ఆలోచించే విధానం"))}
            </strong>
            <p className="mb-1">{t(w("Correct answer", "సరైన సమాధానం"))}: {t(q.choices[q.correct])}</p>
            <p>{t(q.note)}</p>
          </div>
        )}
        <div className="mt-6 flex flex-wrap justify-between gap-3">
          <button
            className={secondary}
            onClick={() => {
              if (!index) onExit();
              else {
                setIndex(index - 1);
                setSelected(-1);
                setImageFailed(false);
                headingFocus();
              }
            }}
          >
            <Icon name="back" size={18} />
            {t(w("Back", "వెనక్కి"))}
          </button>
          {checked ? (
            <button id="assessment-next" className={primary} onClick={advance}>
              {index === qs.length - 1 ? t(w("View score", "స్కోరు చూడండి")) : t(w("Next", "తదుపరి"))}
              <Icon name="arrow" size={18} />
            </button>
          ) : (
            <button
              className={primary}
              disabled={selected < 0}
              onClick={() => {
                setAnswers([...answers, selected]);
                focusActivity("assessment-next");
              }}
            >
              {t(w("Submit answer", "సమాధానం పంపండి"))}
              <Icon name="arrow" size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
