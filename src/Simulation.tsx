import { useState } from "react";
import { words as w, stages, quiz, lessons, type Question } from "./content";
import {
  Icon,
  Heading,
  nav,
  wrap,
  primary,
  secondary,
  Feedback,
  Options,
  top,
  focusActivity,
  ready,
  type Context,
} from "./ui";
import Venue from "./Venue";
const timeline = [
  w("Environment", "ప్రాంగణం"),
  w("Crowd development", "రద్దీ పెరుగుదల"),
  w("Warning signs", "హెచ్చరికలు"),
  w("Decision", "నిర్ణయం"),
];
const situations = [
  stages[0].desc,
  w(
    "The opening act begins. More fans arrive and gaps near the stage start to close.",
    "కచేరీ మొదలైంది. జనం వస్తున్నారు, వేదిక దగ్గర ఖాళీ తగ్గుతోంది.",
  ),
  w(
    "At the entrance, movement stops and starts. People keep arriving from behind.",
    "ప్రవేశం వద్ద కదలిక ఆగుతూ సాగుతోంది. వెనుక నుంచి ఇంకా జనం వస్తున్నారు.",
  ),
  stages[3].desc,
];
const questions: Question[] = [
  stages[0].question,
  quiz[0],
  {
    prompt: w("Which location is becoming a bottleneck?", "ఏ ప్రదేశంలో రద్దీ పెరుగుతోంది?"),
    choices: [
      w("The empty side exit", "ఖాళీ పక్క దారి"),
      w("The stage roof", "వేదిక పైకప్పు"),
      w("The entrance between the barriers", "అడ్డంకుల మధ్య ప్రవేశం"),
    ],
    correct: 2,
    note: w(
      "Arrivals are building up at a narrow point. If you can do so safely, alert a steward rather than entering the queue.",
      "ఇరుకైన చోట రద్దీ పెరుగుతోంది. వీలైతే వరుసలోకి వెళ్లకుండా సిబ్బందిని హెచ్చరించండి.",
    ),
  },
  quiz[2],
];
const review = [3, 2, 1, 4];
export default function Simulation({ progress: p, t, go, setProgress: update }: Context) {
  const [index, set] = useState(-1),
    [answers, save] = useState<number[]>([]),
    [visited, inspect] = useState<number[]>([]);
  const [map, toggle] = useState(() =>
    Boolean(
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData,
    ),
  );
  const stage = Math.max(index, 0),
    q = questions[stage],
    selected = answers[index];
  const final = index === 4,
    score = answers.filter((a, i) => a === questions[i].correct).length;
  function start(i: number) {
    set(i);
    top();
    focusActivity(i === questions.length ? "simulation-result" : "simulation-stage");
  }
  function advance() {
    if (index === 3) update((prev) => ({ ...prev, simulation: { score, answers } }));
    start(index + 1);
  }
  return (
    <div className={`${wrap} pb-14`}>
      <Heading
        title={final ? t(w("Simulation review", "అనుకరణ సమీక్ష")) : t(nav[3])}
        kicker={t(w("Outdoor concert", "బహిరంగ సంగీత కార్యక్రమం"))}
      />
      {final ? (
        <section className="max-w-4xl mx-auto">
          <div className="rounded-2xl p-7 bg-ink text-white">
            <p className="text-amber text-sm font-bold">{t(w("Decision score", "నిర్ణయాల స్కోరు"))}</p>
            <h2 id="simulation-result" tabIndex={-1} className="scroll-mt-24 text-5xl font-extrabold my-3">{score}/4</h2>
            <p>
              {t(w("Venue points explored", "పరిశీలించిన ప్రదేశాలు"))}: {visited.length}/4
            </p>
          </div>
          <div className="grid gap-4 mt-5 sm:grid-cols-2">
            {questions.map((item, i) => (
              <div className="panel" key={i}>
                <p
                  className={`text-sm font-bold ${answers[i] === item.correct ? "text-safe" : "text-danger"}`}
                >
                  {t(
                    answers[i] === item.correct
                      ? w("Recognised", "గుర్తించారు")
                      : w("Missed observation", "గమనించనిది"),
                  )}
                </p>
                <h3 className="subhead my-2">
                  0{i + 1} · {t(timeline[i])}
                </h3>
                <p className="text-sm mb-2">
                  {t(w("Your choice", "మీ ఎంపిక"))}: {t(item.choices[answers[i]])}
                </p>
                <p className="text-muted text-sm leading-relaxed">{t(item.note)}</p>
                {answers[i] !== item.correct && (
                  <button
                    className="min-h-11 mt-2 underline text-sm text-left font-bold"
                    onClick={() => go("learning", review[i])}
                  >
                    {t(lessons[review[i]].title)}
                  </button>
                )}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 mt-6">
            <button
              className={secondary}
              onClick={() => {
                save([]);
                inspect([]);
                start(0);
              }}
            >
              {t(w("Replay scenario", "మళ్లీ ఆడండి"))}
            </button>
            {ready(p) && (
              <button className={secondary} onClick={() => go("learning", 5)}>
                {t(w("Final assessment", "తుది పరీక్ష"))}
              </button>
            )}
            <button className={primary} onClick={() => go("dashboard")}>
              {t(w("View profile", "ప్రొఫైల్ చూడండి"))}
              <Icon name="arrow" />
            </button>
          </div>
        </section>
      ) : (
        <>
          <ol className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-5">
            {timeline.map((name, i) => (
              <li key={i}>
                <button
                  disabled={i > answers.length || index < 0}
                  aria-current={stage === i ? "step" : undefined}
                  className={`flex gap-2 w-full text-left items-center min-h-14 border-b-[3px] pb-2 text-sm font-semibold ${stage === i ? "border-amber" : i < answers.length ? "border-safe" : "border-slate-200 text-muted"}`}
                  onClick={() => start(i)}
                >
                  <span
                    className={`round size-8 text-xs font-bold ${i === stage ? "bg-amber text-ink" : i < answers.length ? "bg-safe text-white" : "bg-slate-200 text-navy"}`}
                  >
                    {i < answers.length ? <Icon name="check" size={16} /> : `0${i + 1}`}
                  </span>
                  {t(name)}
                </button>
              </li>
            ))}
          </ol>
          <div className="grid gap-5 items-start lg:grid-cols-[1.95fr_1fr]">
            <Venue
              stage={stage}
              map={map}
              toggle={toggle}
              t={t}
              inspected={visited}
              onInspect={(i) => {
                inspect((previous) => previous.includes(i) ? previous : [...previous, i]);
              }}
            />
            {index === -1 ? (
              <aside className="panel">
                <div className="eyebrow">{t(w("Venue overview", "ప్రాంగణ పరిచయం"))}</div>
                <h2 id="simulation-stage" tabIndex={-1} className="scroll-mt-24 text-3xl font-extrabold mt-4 tracking-tight">
                  {t(w("Before the surge", "ఒత్తిడి పెరగకముందు"))}
                </h2>
                <p className="my-4 text-muted leading-relaxed">
                  {t(
                    w(
                      "You arrive just before the first act. Explore the venue and follow the crowd through four changes. Each stage asks you to make one decision.",
                      "కచేరీ మొదలయ్యే ముందు మీరు వచ్చారు. ప్రాంగణం చూడండి, నాలుగు మార్పులు గమనించి ప్రతి దశలో నిర్ణయం తీసుకోండి.",
                    ),
                  )}
                </p>
                <p className="text-muted text-sm mb-6">
                  {t(
                    w(
                      "No time limit. Orbit the 3D venue or switch to the 2D map. Both views share the same locations and decisions.",
                      "సమయ పరిమితి లేదు. 3D ప్రాంగణాన్ని చుట్టూ చూడండి లేదా 2D పటానికి మారండి. రెండింటిలో ప్రదేశాలు, నిర్ణయాలు ఒకటే.",
                    ),
                  )}
                </p>
                <button className={`${primary} w-full`} onClick={() => start(0)}>
                  <Icon name="play" size={18} />
                  {t(
                    p.simulation
                      ? w("Replay scenario", "మళ్లీ ఆడండి")
                      : w("Begin simulation", "అనుకరణ ప్రారంభించండి"),
                  )}
                </button>
                {p.simulation && (
                  <button className={`${secondary} mt-3 w-full`} onClick={() => go("dashboard")}>
                    {t(w("View profile", "ప్రొఫైల్ చూడండి"))}
                  </button>
                )}
              </aside>
            ) : (
              <aside className="panel space-y-4">
                <div className="eyebrow">
                  {t(w("Stage", "దశ"))} 0{index + 1} / 04
                </div>
                <h2 id="simulation-stage" tabIndex={-1} className="subhead scroll-mt-24">{t(stages[index].title)}</h2>
                <p className="text-muted leading-relaxed text-sm">{t(situations[index])}</p>
                <p className="font-bold">{t(q.prompt)}</p>
                <Options
                  choices={q.choices}
                  t={t}
                  selected={selected}
                  correct={q.correct}
                  pick={(i) => save((previous) => previous.length === index ? [...previous, i] : previous)}
                />
                {selected !== undefined && (
                  <Feedback t={t} ok={q.correct === selected} note={t(q.note)} />
                )}
                <div className="flex flex-wrap gap-3">
                  <button
                    className={secondary}
                    aria-label={t(w("Back", "వెనక్కి"))}
                    onClick={() => start(index - 1)}
                  >
                    <Icon name="back" size={18} />
                  </button>
                  <button
                    disabled={selected === undefined}
                    className={`${primary} flex-1`}
                    onClick={advance}
                  >
                    {t(
                      index === 3 ? w("Review decisions", "సమీక్షించండి") : w("Next stage", "తదుపరి దశ"),
                    )}
                    <Icon name="arrow" size={18} />
                  </button>
                </div>
              </aside>
            )}
          </div>
        </>
      )}
      <p className="mt-6 text-muted text-sm leading-relaxed flex gap-2">
        <Icon name="shield" size={19} />
        {t(
          w(
            "Educational 3D scenario. Crowd placements are staged examples, not a physics model or a prediction of real crowd behaviour.",
            "ఇది విద్య కోసం రూపొందించిన 3D దృశ్యం. జనసందోహ అమరికలు ఉదాహరణలు మాత్రమే; ఇవి భౌతిక నమూనా లేదా నిజమైన ప్రవర్తన అంచనా కావు.",
          ),
        )}
      </p>
    </div>
  );
}
