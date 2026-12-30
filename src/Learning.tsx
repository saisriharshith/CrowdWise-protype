import { useEffect, useState } from "react";
import Assessment from "./Assessment";
import { finalActivity, finishFinal, finishModule, finishReading, moduleCount } from "./progress";
import { lessons, words as w } from "./content";
import { curriculum, finalQuiz, flowDescription } from "./curriculum";
import {
  Icon,
  wrap,
  card,
  primary,
  secondary,
  nav,
  ProgressBar,
  Heading,
  Art,
  focusActivity,
  ready,
  type Context,
} from "./ui";
export default function Learning({
  t,
  go,
  progress: p,
  setProgress: update,
  start,
}: Context & { start: number }) {
  const [lesson, setLesson] = useState(Math.max(0, Math.min(start, lessons.length - 1)));
  const [test, setTest] = useState<"module" | "final">();
  const [attempt, retry] = useState(0);
  const [diagramFailed, setDiagramFailed] = useState(false);
  const [expanded, expand] = useState(false);
  const current = lessons[lesson];
  const unit = curriculum[lesson];
  const count = moduleCount(p);
  const unlocked = ready(p);
  useEffect(() => {
    if (test) return;
    update((old) =>
      old.visited.includes(lesson) ? old : { ...old, visited: [...old.visited, lesson] },
    );
  }, [lesson, update, test]);
  useEffect(() => {
    if (start === finalActivity) focusActivity("final-heading");
  }, [start]);
  function change(i: number) {
    setLesson(i);
    setTest(undefined);
    setDiagramFailed(false);
    expand(false);
    focusActivity("lesson-heading");
  }
  function continueJourney() {
    if (lesson < lessons.length - 1) {
      change(lesson + 1);
    } else {
      const first = lessons.findIndex((_, i) => !p.modules[i]);
      if (first >= 0) change(first);
      else {
        setTest(undefined);
        focusActivity("final-heading");
      }
    }
  }
  if (test) {
    const final = test === "final";
    return (
      <div className={`${wrap} pb-14`}>
        <Heading
          kicker={t(final ? w("Course review · Five topics", "కోర్సు సమీక్ష · ఐదు అంశాలు") : w("Module assessment", "పాఠం పరీక్ష"))}
          title={t(final ? w("Final comprehensive assessment", "తుది సమగ్ర పరీక్ష") : current.title)}
        />
        <Assessment
          key={`${test}-${lesson}-${attempt}`}
          qs={final ? finalQuiz : unit.assessment}
          title={final ? t(w("Final assessment", "తుది పరీక్ష")) : `${t(w("Module", "పాఠం"))} ${lesson + 1}`}
          t={t}
          onExit={() => {
            setTest(undefined);
            focusActivity(final ? "final-heading" : "lesson-heading");
          }}
          onFinish={final ? () => go("dashboard") : continueJourney}
          onRetry={() => retry((previous) => previous + 1)}
          finishLabel={t(final ? w("View dashboard", "డ్యాష్‌బోర్డ్ చూడండి") : lesson < lessons.length - 1
            ? w("Next module", "తదుపరి పాఠం")
            : unlocked ? w("Continue to final assessment", "తుది పరీక్షకు వెళ్లండి") : w("Continue learning", "అభ్యాసం కొనసాగించండి"))}
          onComplete={({ answers }) => update((prev) => final ? finishFinal(prev, answers) : finishModule(prev, lesson, answers))}
        />
      </div>
    );
  }
  return (
    <div className={`${wrap} pb-14`}>
      <Heading
        title={t(nav[1])}
        text={t(
          w(
            "Build practical crowd-safety knowledge, one illustrated module at a time.",
            "ఒక్కో సచిత్ర పాఠంతో జనసందోహ భద్రతపై ఆచరణాత్మక అవగాహన పెంచుకోండి.",
          ),
        )}
      />
      <div className="grid items-start gap-5 lg:gap-7 lg:grid-cols-[minmax(315px,29%)_1fr]">
        <aside className={`${card} lg:sticky lg:top-24`}>
          <div className="p-5">
            <button
              aria-expanded={expanded}
              aria-controls="module-list"
              onClick={() => expand(!expanded)}
              className="lg:hidden flex min-h-11 justify-between w-full items-center gap-2 mb-3 text-left"
            >
              <span className="subhead">
                {t(w("Learning modules", "పాఠాలు"))} · {count}/{lessons.length}
              </span>
              <Icon name={expanded ? "close" : "down"} />
            </button>
            <div className="hidden lg:flex justify-between items-center mb-4">
              <h2 className="subhead">{t(w("Learning modules", "పాఠాలు"))}</h2>
              <span className="text-sm font-semibold text-muted">{count}/{lessons.length}</span>
            </div>
            <ProgressBar
              value={(count / lessons.length) * 100}
              text={t(w("Modules completed", "పూర్తయిన పాఠాలు"))}
            />
          </div>
          <div
            id="module-list"
            className={`${expanded ? "grid" : "hidden"} lg:grid p-3 gap-1 border-t border-slate-200`}
          >
            {lessons.map((l, i) => {
              const finished = p.modules[i],
                visited = p.visited.includes(i);
              return (
                <button
                  key={i}
                  onClick={() => change(i)}
                  aria-current={lesson === i ? "step" : undefined}
                  className={`flex items-center gap-3 border rounded-xl p-3 text-left ${i === lesson ? "bg-[#fff6e6] border-amber" : "border-transparent hover:bg-mist"}`}
                >
                  <span
                    className={`round size-9 text-sm font-bold ${finished ? "bg-safe text-white" : i === lesson ? "bg-amber text-ink" : "bg-mist text-muted"}`}
                  >
                    {finished ? <Icon name="check" size={18} /> : `0${i + 1}`}
                  </span>
                  <span>
                    <span className="font-bold text-sm block">{t(l.title)}</span>
                    <span
                      className={`text-sm font-medium ${finished ? "text-safe" : "text-muted"}`}
                    >
                      {t(
                        finished
                          ? w("Completed", "పూర్తయింది")
                          : visited
                            ? w("In progress", "కొనసాగుతోంది")
                            : w("Not started", "ప్రారంభించలేదు"),
                      )}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </aside>
        <article id="lesson" className={`${card} overflow-hidden`}>
          <header className="bg-ink px-5 py-7 text-white sm:px-9 sm:py-9">
            <div className="flex flex-wrap items-center gap-3 text-sm font-bold">
              <span className="text-amber">{t(w("Module", "పాఠం"))} {String(lesson + 1).padStart(2, "0")} / {String(lessons.length).padStart(2, "0")}</span>
              <span className="rounded-full border border-slate-500 px-3 py-1">{unit.minutes} {t(w("min read", "నిమిషాల పఠనం"))}</span>
            </div>
            <h2 id="lesson-heading" tabIndex={-1} className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              {t(current.title)}
            </h2>
          </header>
          <div className="space-y-8 p-5 leading-relaxed sm:p-9">
            <section className="rounded-xl border border-line bg-canvas p-5">
              <h3 className="subhead mb-3">{t(w("What you’ll learn", "మీరు నేర్చుకునే విషయాలు"))}</h3>
              <ul className="space-y-2 text-muted">
                {unit.objectives.map((item) => <li className="flex gap-3" key={item[0]}><Icon name="target" size={20} />{t(item)}</li>)}
              </ul>
            </section>
            <section className="space-y-3">
              <p className="eyebrow">{t(w("01 · Understand", "01 · అర్థం చేసుకోండి"))}</p>
              <h3 className="subhead">{t(w("The essentials", "ప్రధాన విషయాలు"))}</h3>
              <p className="text-muted">{t(current.intro)}</p>
              <p className="text-muted">{t(unit.concept)}</p>
              <p className="rounded-xl border-l-4 border-amber bg-[#fff6e6] p-4"><strong className="block">{t(w("At a real event", "ఒక కార్యక్రమంలో"))}</strong>{t(unit.scenario)}</p>
              <p className="text-muted"><strong className="text-ink">{t(w("What you can do:", "మీరు చేయగలది:"))}</strong> {t(unit.action)}</p>
            </section>
            <section className="space-y-3">
              <p className="eyebrow">{t(w("02 · Visualise", "02 · దృశ్యాన్ని చూడండి"))}</p>
              <h3 className="subhead">{t(w("Look at the scene", "దృశ్యాన్ని గమనించండి"))}</h3>
              <figure className="overflow-hidden rounded-xl bg-ink text-white">
                <Art src={`module${lesson + 1}`} style="aspect-video sm:aspect-[2.4]" alt="" lazy />
                <figcaption className="px-4 py-4 text-sm">{t(current.example)}</figcaption>
              </figure>
              {unit.diagram && (
                <figure className="overflow-hidden rounded-xl border border-line bg-canvas">
                  {diagramFailed ? <p className="p-4 text-sm">{t(flowDescription)}</p> : <img className="w-full" src="/crowd-flow.svg" alt={t(flowDescription)} onError={() => setDiagramFailed(true)} />}
                  <figcaption className="p-4 text-sm text-muted">{t(w("A: Open flow. B: A bottleneck forms where the path narrows. Dots represent people; arrows show the direction of travel.", "A: స్వేచ్ఛా ప్రవాహం. B: దారి ఇరుకైన చోట రద్దీ. చుక్కలు ప్రజలను, బాణాలు కదలిక దిశను సూచిస్తాయి."))}</figcaption>
                </figure>
              )}
            </section>
            <section className="rounded-xl border border-line bg-mist p-5">
              <p className="eyebrow mb-2">{t(w("03 · Remember", "03 · గుర్తుంచుకోండి"))}</p>
              <h3 className="subhead mb-3">{t(w("Key takeaways", "ముఖ్య విషయాలు"))}</h3>
              <ul className="space-y-2 text-muted">
                {current.tips.map((tip) => <li className="flex gap-3" key={tip[0]}><span className="text-safe"><Icon name="check" size={20} /></span>{t(tip)}</li>)}
              </ul>
            </section>
            <div className="border-t border-line pt-6">
              <h3 className="subhead">{t(w("Ready to check your understanding?", "మీ అవగాహనను పరీక్షించడానికి సిద్ధమా?"))}</h3>
              <p className="mb-4 mt-1 text-muted">
                {p.modules[lesson]
                  ? `${t(w("Latest module score", "చివరి పాఠం స్కోరు"))}: ${p.modules[lesson].score}/${unit.assessment.length}`
                  : t(w("Once you have read this module, answer two questions based on what you just learned.", "ఈ పాఠం చదివిన తర్వాత మీరు నేర్చుకున్న అంశాలపై రెండు ప్రశ్నలకు జవాబివ్వండి."))}
              </p>
              <div className="flex flex-wrap gap-3">
                <button className={primary} onClick={() => {
                  update((old) => finishReading(old, lesson));
                  setTest("module");
                }}>
                  {t(p.modules[lesson] ? w("Retake module assessment", "పాఠం పరీక్ష మళ్లీ రాయండి") : w("I’ve read this · Start module assessment", "చదివాను · పాఠం పరీక్ష ప్రారంభించండి"))}
                  <Icon name="arrow" size={18} />
                </button>
                {p.modules[lesson] && <button className={secondary} onClick={continueJourney}>{t(lesson < lessons.length - 1 ? w("Next module", "తదుపరి పాఠం") : unlocked ? w("Go to final assessment", "తుది పరీక్షకు వెళ్లండి") : w("Continue learning", "అభ్యాసం కొనసాగించండి"))}</button>}
              </div>
            </div>
          </div>
        </article>
      </div>
      <section className="panel mt-7 border-t-4 border-t-amber">
        <p className="eyebrow mb-2">{t(unlocked ? w("Course review", "కోర్సు సమీక్ష") : w("Locked · End of course", "లాక్ చేయబడింది · కోర్సు చివర"))}</p>
        <h2 id="final-heading" tabIndex={-1} className="subhead">{t(w("Final comprehensive assessment", "తుది సమగ్ర పరీక్ష"))}</h2>
        <p className="text-muted mt-2">
          {t(unlocked
            ? w("Five questions covering all five modules. This is separate from your module scores.", "ఐదు పాఠాలపై ఐదు ప్రశ్నలు. ఇది మీ పాఠం స్కోర్లకు వేరు.")
            : w("Complete the reading and assessment in every module to unlock the final assessment.", "తుది పరీక్ష తెరవడానికి ప్రతి పాఠం చదివి, దాని పరీక్ష పూర్తి చేయండి."))}
        </p>
        <p className="my-3 text-sm font-bold">{count}/{lessons.length} {t(w("modules complete", "పాఠాలు పూర్తయ్యాయి"))}</p>
        {unlocked && <button className={primary} onClick={() => setTest("final")}>
          {t(p.post ? w("Retake final assessment", "తుది పరీక్ష మళ్లీ రాయండి") : w("Start final assessment", "తుది పరీక్ష ప్రారంభించండి"))}<Icon name="arrow" size={18} />
        </button>}
      </section>
    </div>
  );
}
