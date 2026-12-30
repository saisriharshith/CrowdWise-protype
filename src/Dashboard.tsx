import {
  games,
  wrap,
  card,
  nav,
  primary,
  secondary,
  percent,
  Icon,
  ProgressBar,
  nextStep,
  Heading,
  type Context,
} from "./ui";
import { lessons, stages, words as w } from "./content";
import { curriculum, finalQuiz } from "./curriculum";
import { finalActivity, learningCompleted, learningSteps, moduleCount, ready } from "./progress";
export default function Dashboard({ progress, setProgress, go, t }: Context) {
  const badges = [
    {
      title: w("First Steps", "తొలి అడుగులు"),
      requirement: w("Complete a lesson", "ఒక పాఠాన్ని పూర్తి చేయండి"),
      earned: moduleCount(progress) > 0,
    },
    {
      title: w("Crowd Observer", "జనసందోహ పరిశీలకుడు"),
      requirement: w("Finish Spot the Danger", "ప్రమాదాన్ని గుర్తించే ఆట పూర్తి చేయండి"),
      earned: !!progress.results[0],
    },
    {
      title: w("Scenario Explorer", "పరిస్థితుల పరిశీలకుడు"),
      requirement: w("Finish the simulation", "అనుకరణను పూర్తి చేయండి"),
      earned: !!progress.simulation,
    },
  ];
  const count = learningCompleted(progress),
    pct = percent(count, learningSteps),
    next = nextStep(progress);
  const measured = progress.post;
  const missed = measured ? finalQuiz.flatMap((q, i) => q.correct === measured.answers[i] ? [] : [i]) : [];
  const revisit = missed[0];
  return (
    <div className={`${wrap} pb-14`}>
      <Heading
        title={t(nav[4])}
        text={t(
          w(
            "Track your learning and find your next activity. These results are not an emergency-response certification.",
            "మీ అభ్యాస పురోగతిని చూడండి. ఇవి అత్యవసర స్పందన ధ్రువీకరణ కాదు.",
          ),
        )}
      />
      <section className="rounded-2xl bg-ink text-white p-6 sm:p-8 grid md:grid-cols-2 items-center gap-8">
        <div className="flex gap-4 items-start min-w-0">
          <span className="round bg-amber text-ink size-13">
            <Icon name="user" size={26} />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-bold text-amber">{t(w("Guest session", "అతిథి సెషన్"))}</p>
            <h2 className="font-extrabold text-2xl break-words mt-1">
              {progress.name.trim()
                ? `${t(w("Welcome", "స్వాగతం"))}, ${progress.name}`
                : t(w("Welcome, learner", "అభ్యాసకుడికి స్వాగతం"))}
            </h2>
            <label className="block mt-3 text-sm text-slate-200">
              {t(w("Display name", "కనిపించే పేరు"))}
              <input
                className="block w-full max-w-72 mt-1 border border-slate-500 rounded-lg bg-navy text-white px-3 min-h-11"
                maxLength={40}
                value={progress.name}
                aria-describedby="session-note"
                onChange={(e) => {
                  const name = e.target.value;
                  setProgress((previous) => ({ ...previous, name }));
                }}
              />
            </label>
            <p id="session-note" className="mt-2 text-sm text-slate-200">
              {t(w("Optional. Your name and results clear on reload.", "ఐచ్ఛికం. రీలోడ్ చేస్తే పేరు, ఫలితాలు తొలగిపోతాయి."))}
            </p>
          </div>
        </div>
        <div className="flex gap-5 items-center">
          <div className="relative size-27 shrink-0 grid place-content-center">
            <svg viewBox="0 0 110 110" className="absolute inset-0 -rotate-90" aria-hidden="true">
              <circle cx="55" cy="55" r="48" stroke="#374c62" fill="none" strokeWidth="9" />
              <circle
                cx="55"
                cy="55"
                r="48"
                stroke="#f6a51b"
                fill="none"
                strokeWidth="9"
                strokeLinecap="round"
                pathLength="100"
                strokeDasharray={`${pct} 100`}
              />
            </svg>
            <strong className="text-2xl">{pct}%</strong>
          </div>
          <div>
            <h2 className="subhead">{t(w("Learning progress", "అభ్యాస పురోగతి"))}</h2>
            <p className="text-sm text-slate-200 my-2">
              {count}/{learningSteps} {t(w("course steps complete", "కోర్సు దశలు పూర్తయ్యాయి"))}
            </p>
            <p className="font-semibold text-amber">
              {moduleCount(progress)}/{lessons.length} {t(w("modules complete", "పాఠాలు పూర్తయ్యాయి"))}
            </p>
          </div>
        </div>
      </section>
      <section className="bg-[#fff3dd] border border-[#f4d5a5] rounded-2xl p-6 flex flex-wrap gap-4 items-center justify-between my-5">
        <div>
          <p className="eyebrow">
            {t(
              measured
                ? w("Journey complete", "అభ్యాసం పూర్తయింది")
                : w("Recommended next", "తదుపరి సూచన"),
            )}
          </p>
          <h2 className="subhead mt-2">
            {t(
              measured
                ? revisit === undefined
                  ? w("Review your modules", "పాఠాలు సమీక్షించండి")
                  : lessons[revisit].title
                : next[1] === finalActivity
                  ? w("Final comprehensive assessment", "తుది సమగ్ర పరీక్ష")
                  : lessons[next[1] ?? 0].title,
            )}
          </h2>
        </div>
        <button
          onClick={() => (measured ? go("learning", revisit ?? 0) : go(...next))}
          className={primary}
        >
          {t(measured ? w("Review a module", "పాఠాన్ని సమీక్షించండి") : w("Continue learning", "అభ్యాసం కొనసాగించండి"))}
          <Icon name="arrow" size={18} />
        </button>
      </section>
      <div className="grid gap-5 lg:grid-cols-2">
        <section className={`${card} p-5 sm:p-7`}>
          <p className="eyebrow mb-2">{t(w("Course result", "కోర్సు ఫలితం"))}</p>
          <h2 className="subhead">{t(w("Final comprehensive assessment", "తుది సమగ్ర పరీక్ష"))}</h2>
          <p className="my-4 text-muted">
            {measured ? `${t(w("Latest score", "చివరి స్కోరు"))}: ${measured.score}/${finalQuiz.length}`
              : t(ready(progress) ? w("Ready to take", "పరీక్షకు సిద్ధం") : w("Unlocks after all learning modules are complete.", "అన్ని పాఠాలు పూర్తయిన తర్వాత తెరుచుకుంటుంది."))}
          </p>
          {measured && <ProgressBar value={percent(measured.score, finalQuiz.length)} text={t(w("Final assessment score", "తుది పరీక్ష స్కోరు"))} />}
          {ready(progress) && <button className={`${secondary} mt-5`} onClick={() => go("learning", finalActivity)}>
            {t(measured ? w("Return to final assessment", "తుది పరీక్షకు తిరిగి వెళ్లండి") : w("Go to final assessment", "తుది పరీక్షకు వెళ్లండి"))}<Icon name="arrow" size={18} />
          </button>}
        </section>
        <section className={`${card} p-5 sm:p-7`}>
          <h2 className="subhead">{t(w("Topics to revisit", "తిరిగి చదవాల్సిన అంశాలు"))}</h2>
          {!missed.length ? <p className="mt-3 text-muted">{t(measured
            ? w("You answered every topic correctly on your latest final assessment.", "చివరి తుది పరీక్షలో అన్ని అంశాలకు సరైన జవాబులు ఇచ్చారు.")
            : w("Finish the final assessment to see which topics to revisit.", "తిరిగి చదవాల్సిన అంశాలను చూడటానికి తుది పరీక్ష పూర్తి చేయండి."))}</p>
            : <ul className="mt-3 divide-y divide-line">
              {missed.map((i) => <li key={i}><button className="flex min-h-11 w-full items-center justify-between gap-3 text-left text-sm font-bold hover:text-[#895008]" onClick={() => go("learning", i)}>{t(lessons[i].title)}<Icon name="arrow" size={16} /></button></li>)}
            </ul>}
        </section>
        <section className={`${card} p-5 sm:p-7`}>
          <h2 className="mb-4 text-xl font-extrabold">
            {t(w("Optional practice results", "ఐచ్ఛిక సాధన ఫలితాలు"))}
          </h2>
          <ul className="divide-y divide-slate-200">
            {[
              ...games.map((g, i) => ({ title: g.title, result: progress.results[i], max: 3, open: () => go("games", i) })),
              { title: nav[3], result: progress.simulation, max: stages.length, open: () => go("simulation") },
            ].map((g) => (
              <li key={g.title[0]}>
                <button className="flex min-h-12 w-full items-center justify-between gap-2 py-2 text-left text-sm hover:bg-mist" onClick={g.open}>
                  <span className="font-semibold">{t(g.title)}</span>
                  <span className="flex items-center gap-2 text-muted">
                    {g.result ? `${g.result.score}/${g.max}` : t(w("Not completed", "పూర్తి కాలేదు"))}
                    <Icon name="arrow" size={16} />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
        <section className={`${card} p-5 sm:p-7`}>
          <h2 className="mb-4 text-xl font-extrabold">
            {t(w("Badges & achievements", "బ్యాడ్జీలు, విజయాలు"))}
          </h2>
          <ul className="grid gap-2">
            {badges.map((b) => (
              <li
                key={b.title[0]}
                className="flex flex-wrap items-center gap-3 rounded-lg bg-mist p-3 text-sm"
              >
                <span className={b.earned ? "text-[#805006]" : "text-muted"}>
                  <Icon name="award" />
                </span>
                <div className="flex-1">
                  <strong>{t(b.title)}</strong>
                  <p className="text-muted">{t(b.requirement)}</p>
                </div>
                <span className={b.earned ? "font-bold text-safe" : "text-muted"}>
                  {b.earned ? t(w("Earned", "సాధించారు")) : t(w("Not earned", "ఇంకా సాధించలేదు"))}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="panel mt-5">
        <h2 className="subhead mb-4">
          {t(w("Module assessment results", "పాఠాల పరీక్ష ఫలితాలు"))} · {moduleCount(progress)}/{lessons.length}
        </h2>
        {lessons.map((l, i) => (
          <button
            key={i}
            className="flex items-center text-left text-sm font-semibold gap-3 min-h-14 w-full hover:bg-mist border-t border-slate-200"
            onClick={() => go("learning", i)}
          >
            <span className="size-7 grid place-items-center rounded-full bg-mist shrink-0">
              {progress.modules[i] ? <Icon name="check" size={17} /> : i + 1}
            </span>
            {t(l.title)}
            <span className="ml-auto flex items-center gap-2 text-muted">
              {progress.modules[i] ? `${progress.modules[i].score}/${curriculum[i].assessment.length}` : t(progress.visited.includes(i) ? w("In progress", "కొనసాగుతోంది") : w("Not started", "ప్రారంభించలేదు"))}
              <Icon name="arrow" size={17} />
            </span>
          </button>
        ))}
      </section>
      <section className="panel mt-5">
        <h2 className="subhead">{t(w("About guest progress", "అతిథి పురోగతి గురించి"))}</h2>
        <p className="text-muted my-3">
          {t(w("All activities are available without an account. This preview does not support sign-in or saving across devices.", "ఖాతా లేకుండానే అన్ని కార్యకలాపాలు అందుబాటులో ఉంటాయి. ఈ ప్రివ్యూలో సైన్ ఇన్ లేదా పరికరాల మధ్య పురోగతి నిల్వ లేదు."))}
        </p>
        <button className={secondary} onClick={() => go("home")}>{t(w("Back to Home", "హోమ్‌కు తిరిగి వెళ్లండి"))}</button>
      </section>
    </div>
  );
}
