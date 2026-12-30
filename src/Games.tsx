import { useState } from "react";
import { hotspots, quiz, stages, myths, words as w, type Question } from "./content";
import {
  Icon,
  wrap,
  primary,
  secondary,
  card,
  nav,
  games,
  Heading,
  Art,
  ProgressBar,
  Options,
  Feedback,
  top,
  focusActivity,
  type Context,
  type Translate,
  type Repeat,
} from "./ui";
const images = ["spot", "choices", "myths"];
const instructions = [
  w(
    "Select three warning signs in the illustration. Each one is worth a point. One marker is not a hazard. Use a hint if you need it.",
    "చిత్రంలో మూడు హెచ్చరిక గుర్తులు ఎంచుకోండి. ప్రతిదానికి ఒక పాయింట్. ఒక గుర్తు ప్రమాదం కాదు. అవసరమైతే సూచన చూడండి.",
  ),
  w(
    "Your route through the festival depends on your decisions. Choose one response at each stop and see what happens next.",
    "మీ నిర్ణయాలపై మీ దారి ఆధారపడుతుంది. ప్రతి దశలో ఒక స్పందన ఎంచుకుని ఫలితం చూడండి.",
  ),
  w(
    "Read each statement and decide if it is a myth or a fact. You get one point per correct answer.",
    "ప్రతి ప్రకటన చదివి అపోహా నిజమా నిర్ణయించండి. సరైన జవాబుకు ఒక పాయింట్.",
  ),
];
type Play = { t: Translate; finish: (r: Repeat) => void };
function Spot({ t, finish }: Play) {
  const [found, setFound] = useState<number[]>([]),
    [active, setActive] = useState<number>(),
    [hint, setHint] = useState(false);
  const score = found.filter((i) => i !== 3).length;
  const hints = [
    w("Look between the orange columns.", "నారింజ స్తంభాల మధ్య చూడండి."),
    w("Where is personal space disappearing?", "ఖాళీ ఎక్కడ తగ్గుతోంది?"),
    w("Look where the lines join at the lower left.", "ఎడమవైపు కింద వరుసలు కలిసే చోట చూడండి."),
  ];
  function inspect(i: number) {
    setActive(i);
    setHint(false);
    setFound((previous) => previous.includes(i) ? previous : [...previous, i]);
  }
  return (
    <div className="grid lg:grid-cols-[2fr_1fr] items-start gap-6">
      <Art
        src="spot"
        style="aspect-[760/422] rounded-2xl"
        alt={t(
          w(
            "Festival entrance with barriers, merging queues and a side exit.",
            "అడ్డంకులు, కలిసే వరుసలు, పక్క దారి ఉన్న ప్రవేశం.",
          ),
        )}
      >
        {hotspots.map((s, i) => (
          <button
            key={i}
            className={`marker ${found.includes(i) && i === 3 ? "bg-navy text-white" : ""}`}
            style={{ left: `${s.x}%`, top: `${s.y}%` }}
            aria-label={`${i + 1}. ${t(s.title)}`}
            aria-pressed={active === i}
            onClick={() => inspect(i)}
          >
            {found.includes(i) ? <Icon name={i === 3 ? "close" : "check"} /> : i + 1}
          </button>
        ))}
      </Art>
      <aside className="panel space-y-5">
        <h2 id="spot-heading" tabIndex={-1} className="subhead scroll-mt-24">
          {t(w("Signs found", "గుర్తించిన సంకేతాలు"))} · {score}/3
        </h2>
        <ProgressBar text={t(games[0].title)} value={Math.round((score * 100) / 3)} />
        <div className="grid grid-cols-2 gap-2">
          {hotspots.map((spot, i) => (
            <button
              key={i}
              className={`${secondary} aria-pressed:border-[#ad6d0a] aria-pressed:bg-amber/15`}
              aria-label={`${t(w("Inspect marker", "గుర్తును చూడండి"))} ${i + 1}: ${t(spot.title)}`}
              aria-pressed={active === i}
              onClick={() => inspect(i)}
            >
              {t(w("Marker", "గుర్తు"))} {i + 1}
              {found.includes(i) && <Icon name={i === 3 ? "close" : "check"} size={16} />}
            </button>
          ))}
        </div>
        {active === undefined ? (
          <p className="text-muted">{t(instructions[0])}</p>
        ) : (
          <Feedback
            t={t}
            ok={active !== 3}
            note={`${t(hotspots[active].title)}. ${t(hotspots[active].note)}`}
          />
        )}
        {score === 3 ? (
          <button id="spot-results" className={primary} onClick={() => finish({ score, answers: found })}>
            {t(w("View results", "ఫలితాలు"))}
            <Icon name="arrow" size={18} />
          </button>
        ) : (
          <>
            <button className={secondary} onClick={() => setHint(!hint)} aria-expanded={hint}>
              <Icon name="eye" size={18} />
              {t(hint ? w("Hide hint", "సూచన దాచండి") : w("Show hint", "సూచన చూడండి"))}
            </button>
            {hint && <p role="status">{t(hints[hints.findIndex((_, i) => !found.includes(i))])}</p>}
          </>
        )}
      </aside>
    </div>
  );
}
const meet: Question = {
  prompt: w(
    "A friend suggests meeting at the busy entrance. What do you suggest?",
    "స్నేహితుడు రద్దీ ప్రవేశం వద్ద కలుద్దామంటున్నారు. మీరు ఏం చెబుతారు?",
  ),
  choices: [
    w("Wait across the doorway", "ద్వారం అడ్డంగా నిలబడటం"),
    w("Choose an open meeting point away from walkways", "దారికి దూరంగా ఖాళీ ప్రదేశంలో కలవడం"),
    w("Stand on the steps", "మెట్ల మీద నిలబడటం"),
  ],
  correct: 1,
  note: w(
    "You can meet without blocking a route other people need.",
    "ఇతరుల దారికి అడ్డులేకుండా కలుసుకోవచ్చు.",
  ),
};
function route(answers: number[]) {
  return [quiz[1], answers[0] === quiz[1].correct ? meet : stages[2].question, quiz[2]];
}
function Challenge({ t, finish, myth }: Play & { myth: boolean }) {
  const [index, next] = useState(0),
    [answers, save] = useState<number[]>([]);
  const qs = myth ? myths : route(answers),
    q = qs[index],
    selected = answers[index],
    checked = selected !== undefined;
  const score = answers.filter((a, i) => a === qs[i].correct).length;
  const setting =
    index === 0
      ? w("Arrival · Main gate", "ప్రవేశం · ప్రధాన గేటు")
      : index === 2
        ? w("Later · First aid point", "తర్వాత · ప్రథమ చికిత్స కేంద్రం")
        : qs[1] === meet
          ? w("You reach the open side path.", "మీరు ఖాళీ పక్క దారికి వచ్చారు.")
          : w("Near the gate, you can no longer choose your pace.", "గేటు దగ్గర మీ వేగంతో కదలలేరు.");
  const pick = (i: number) => save((previous) => previous.length === index ? [...previous, i] : previous);
  return (
    <div
      className={`${card} max-w-5xl mx-auto overflow-hidden ${myth ? "max-w-3xl" : "grid md:grid-cols-[.85fr_1fr]"}`}
    >
      {!myth && (
        <Art
          src={
            index === 0
              ? "choices"
              : index === 2
                ? "module5"
                : qs[1] === meet
                  ? "module4"
                  : "module2"
          }
          style="min-h-52"
          alt={t(setting)}
        />
      )}
      <div className="p-5 sm:p-8 space-y-5">
        <div className="flex justify-between text-sm font-bold">
          <span>
            {t(myth ? w("Statement", "ప్రకటన") : w("Decision", "నిర్ణయం"))} {index + 1}/3
          </span>
          <span>
            {t(w("Score", "స్కోరు"))}: {score}
          </span>
        </div>
        <ProgressBar
          text={t(w("Progress", "పురోగతి"))}
          value={Math.round((answers.length / 3) * 100)}
        />
        {myth ? (
          <>
            <div className="bg-ink text-center text-white p-7 sm:p-10 rounded-xl">
              <p className="text-amber text-xs uppercase font-bold tracking-widest mb-5">
                {t(games[2].title)}
              </p>
              <h2 id="game-question" tabIndex={-1} className="scroll-mt-24 text-2xl sm:text-4xl font-extrabold leading-tight">
                “{t(q.prompt)}”
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {q.choices.map((c, i) => (
                <button
                  key={i}
                  disabled={checked && i !== selected}
                  aria-disabled={i === selected || undefined}
                  aria-pressed={i === selected}
                  className={`${i ? primary : secondary} text-lg min-h-16 disabled:opacity-100 ${checked && i === q.correct ? "ring-2 ring-safe" : checked ? "line-through" : ""}`}
                  onClick={() => pick(i)}
                >
                  <Icon name={i ? "check" : "close"} />
                  {t(c)}
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <p className="eyebrow">{t(setting)}</p>
            <h2 id="game-question" tabIndex={-1} className="subhead scroll-mt-24">{t(q.prompt)}</h2>
            <Options
              choices={q.choices}
              t={t}
              selected={selected}
              pick={pick}
              correct={q.correct}
            />
          </>
        )}
        {checked && (
          <>
            <Feedback
              t={t}
              ok={selected === q.correct}
              note={`${t(q.choices[q.correct])}. ${t(q.note)}`}
            />
            <button
              className={primary}
              onClick={() => {
                if (index === 2) finish({ answers, score });
                else {
                  next(index + 1);
                  focusActivity("game-question");
                }
              }}
            >
              {t(index === 2 ? w("View results", "ఫలితాలు") : w("Continue", "కొనసాగించండి"))}
              <Icon name="arrow" size={18} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
export default function Games({ t, go, progress: p, setProgress: update, start }: Context & { start?: number }) {
  const [id, choose] = useState(start ?? -1),
    [mode, set] = useState<"intro" | "play" | "result">("intro");
  const g = games[id],
    result = p.results[id];
  function open(i: number) {
    choose(i);
    set("intro");
    top();
  }
  function play() {
    set("play");
    top();
    focusActivity(id === 0 ? "spot-heading" : "game-question");
  }
  function finish(r: Repeat) {
    update((prev) => ({ ...prev, results: { ...prev.results, [id]: r } }));
    set("result");
    top();
    focusActivity("game-result");
  }
  if (!g)
    return (
      <div className={`${wrap} pb-16`}>
        <Heading
          title={t(nav[2])}
          text={t(
            w(
              "Look for warning signs, make decisions and challenge common myths.",
              "హెచ్చరికలను గుర్తించండి, నిర్ణయాలు తీసుకోండి, అపోహలు పరీక్షించండి.",
            ),
          )}
        />
        <div className="grid gap-5 md:grid-cols-3">
          {games.map((game, i) => (
            <article key={i} className={`${card} overflow-hidden flex flex-col`}>
              <Art src={images[i]} alt={t(game.title)} style="aspect-video" />
              <div className="p-5 lg:p-7 flex flex-col items-start flex-1">
                <p className="eyebrow">
                  {t(w("Game", "ఆట"))} 0{i + 1}
                </p>
                <h2 className="text-2xl font-extrabold mt-3 tracking-tight">{t(game.title)}</h2>
                <p className="text-muted mt-2 mb-5 flex-1 leading-relaxed">{t(game.text)}</p>
                {p.results[i] && (
                  <p className="text-safe font-bold text-sm mb-4">
                    {t(w("Last score", "చివరి స్కోరు"))}: {p.results[i].score}/3
                  </p>
                )}
                <button className={primary} onClick={() => open(i)}>
                  {t(w("Play game", "ఆడండి"))}
                  <Icon name="arrow" size={18} />
                </button>
              </div>
            </article>
          ))}
        </div>
        <button className={`${secondary} mt-7`} onClick={() => go("simulation")}>
          {t(w("Continue to simulation", "అనుకరణకు వెళ్లండి"))}
          <Icon name="arrow" size={18} />
        </button>
      </div>
    );
  return (
    <div className={`${wrap} py-10`}>
      <button
        className="flex min-h-11 items-center gap-2 font-bold text-sm text-muted hover:text-ink"
        onClick={() => open(-1)}
      >
        <Icon name="back" size={18} />
        {t(w("Back to games", "ఆటలకు తిరిగి వెళ్లండి"))}
      </button>
      <h1 className="text-3xl font-extrabold mt-3 mb-6">{t(g.title)}</h1>
      {mode === "intro" ? (
        <div className="grid md:grid-cols-2 rounded-2xl overflow-hidden bg-ink text-white">
          <Art src={images[id]} alt={t(g.title)} style="min-h-48 sm:min-h-80" />
          <div className="p-7 sm:p-12 self-center">
            <span className="text-amber">
              <Icon name={g.icon} size={35} />
            </span>
            <h2 className="my-4 text-2xl font-extrabold">{t(w("How to play", "ఆడే విధానం"))}</h2>
            <p className="leading-relaxed text-slate-200 mb-6">{t(instructions[id])}</p>
            <button className={primary} onClick={play}>
              <Icon name="play" size={18} />
              {t(w("Start game", "ఆట ప్రారంభించండి"))}
            </button>
          </div>
        </div>
      ) : mode === "play" ? (
        id === 0 ? (
          <Spot t={t} finish={finish} />
        ) : (
          <Challenge myth={id === 2} t={t} finish={finish} />
        )
      ) : (
        <section className="panel max-w-2xl mx-auto">
          <p className="eyebrow">{t(w("Game complete", "ఆట పూర్తయింది"))}</p>
          <h2 id="game-result" tabIndex={-1} className="scroll-mt-24 text-4xl font-extrabold mt-3 mb-5">
            {result.score}/3 {t(w("points", "పాయింట్లు"))}
          </h2>
          {(id === 0 ? hotspots.slice(0, 3) : id === 1 ? route(result.answers) : myths).map(
            (item, i) => (
              <div className="flex gap-3 py-4 border-t border-slate-200" key={i}>
                <Icon
                  name={"correct" in item && item.correct !== result.answers[i] ? "close" : "check"}
                />
                <div>
                  <strong>{t("prompt" in item ? item.prompt : item.title)}</strong>
                  <p className="text-muted mt-1 text-sm">{t(item.note)}</p>
                </div>
              </div>
            ),
          )}
          <div className="flex flex-wrap gap-3 mt-5">
            <button className={secondary} onClick={play}>
              {t(w("Replay", "మళ్లీ ఆడండి"))}
            </button>
            <button
              className={primary}
              onClick={() => (id === 2 ? go("simulation") : open(id + 1))}
            >
              {t(id === 2 ? nav[3] : w("Next game", "తదుపరి ఆట"))}
              <Icon name="arrow" size={17} />
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
