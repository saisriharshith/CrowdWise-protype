import { useState } from "react";
import { lessons, words as w } from "./content";
import { Icon, Art, wrap, button, primary, secondary, card, nextStep, completed, type Context } from "./ui";
const intro = [
  [
    "book",
    w("Learn", "నేర్చుకోండి"),
    w("Explore five illustrated modules.", "ఐదు సచిత్ర పాఠాలను చదవండి."),
    "learning",
  ],
  [
    "game",
    w("Practise", "సాధన చేయండి"),
    w("Play three games and explore a venue.", "మూడు ఆటలు ఆడి ప్రాంగణాన్ని చూడండి."),
    "games",
  ],
  [
    "chart",
    w("Evaluate", "అంచనా వేయండి"),
    w("Compare your results and review gaps.", "మీ ఫలితాలను పోల్చి లోపాలు చూడండి."),
    "dashboard",
  ],
] as const;
const signs = [
  [
    2,
    w("Bottlenecks", "ఇరుకైన దారులు"),
    w(
      "More people are arriving than can pass through a narrow gate.",
      "ఇరుకైన గేటు దాటగలిగే వారి కంటే ఎక్కువ మంది వస్తున్నారు.",
    ),
  ],
  [
    3,
    w("Shrinking gaps", "తగ్గుతున్న ఖాళీలు"),
    w("Open spaces between people begin to disappear.", "మనుషుల మధ్య ఖాళీలు తగ్గడం మొదలవుతుంది."),
  ],
  [
    1,
    w("Restricted movement", "పరిమిత కదలిక"),
    w("You can no longer choose your pace or direction.", "మీ వేగం లేదా దిశను మీరు ఎంచుకోలేరు."),
  ],
] as const;
export default function Home({ t, go, progress: p }: Context) {
  const [image, setImage] = useState(0);
  const resume = !!(completed(p) || p.visited.length);
  const destination = nextStep(p);
  const begin = () => go(...destination);
  const startLabel = t(destination[0] === "dashboard"
    ? w("View your progress", "మీ పురోగతిని చూడండి")
    : resume
      ? w("Continue Learning", "అభ్యాసం కొనసాగించండి")
      : w("Start Learning", "అభ్యాసం ప్రారంభించండి"));
  const steps = [
    intro[0],
    intro[1],
    [
      "layers",
      w("Simulate", "అనుకరించండి"),
      w("Explore the concert in four stages.", "కచేరీని నాలుగు దశల్లో చూడండి."),
      "simulation",
    ] as const,
    intro[2],
  ];
  return (
    <>
      <section className="relative isolate bg-ink text-white">
        {image < 2 && <img
          key={image}
          src={image === 1 ? "/crowd-hero.png" : "/hero.webp"}
          srcSet={image === 0 ? "/hero-small.webp 960w, /hero.webp 1792w" : undefined}
          sizes="100vw"
          fetchPriority="high"
          onError={() => setImage((previous) => previous + 1)}
          alt={t(w("Concert audience under amber spotlights", "వేదిక వెలుగుల్లో ప్రేక్షకులు"))}
          className="absolute inset-0 size-full object-cover object-[65%_center] sm:object-center -z-20"
        />}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#071320f5_0%,#081422d9_30%,#0b162487_64%,#09152505_100%)] max-sm:bg-[linear-gradient(90deg,#081525ed,#09152673)]" />
        <div
          className={`${wrap} flex flex-col items-start justify-center min-h-[565px] sm:min-h-[clamp(560px,43vw,670px)] py-16`}
        >
          <div className="eyebrow text-amber mb-6">
            {t(w("Public safety education", "ప్రజా భద్రతా విద్య"))}
          </div>
          <h1 className="text-[clamp(2.5rem,4.8vw,4.45rem)] text-balance sm:text-wrap font-extrabold tracking-[-.05em] leading-[1.09]">
            {t(w("One Crowd.", "ఒక జనసమూహం."))}
            <br />
            {t(w("One Wrong Moment.", "ఒక తప్పు క్షణం."))}
            <br />
            <span className="text-amber">{t(w("Countless Consequences.", "లెక్కలేనన్ని పరిణామాలు."))}</span>
          </h1>
          <p className="mt-6 max-w-[525px] text-base sm:text-lg leading-[1.65] text-[#e0e6ec]">
            {t(
              w(
                "Learn to recognise the warning signs of a crowd crush, make safer decisions and respond when someone needs help.",
                "జనసందోహ ఒత్తిడి హెచ్చరిక సంకేతాలు గుర్తించడం, సురక్షిత నిర్ణయాలు తీసుకోవడం, అవసరమైన వారికి స్పందించడం నేర్చుకోండి.",
              ),
            )}
          </p>
          <div className="mt-8 flex gap-3.5 max-sm:w-full max-sm:flex-col">
            <button
              className={`${primary} px-6 min-h-[52px] text-[15px]`}
              onClick={begin}
            >
              {startLabel}
              <Icon name="arrow" size={19} />
            </button>
            <button
              className={`${button} min-h-[52px] text-[15px] px-6 border border-white/65 bg-ink/45 hover:bg-navy`}
              onClick={() => {
                const section = document.getElementById("experience");
                section?.focus({ preventScroll: true });
                section?.scrollIntoView({
                  behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                    ? "instant"
                    : "smooth",
                });
              }}
            >
              <span className="border-2 rounded-full p-0.5">
                <Icon name="play" size={14} />
              </span>
              {t(w("Explore the Experience", "అనుభవాన్ని అన్వేషించండి"))}
            </button>
          </div>
        </div>
      </section>
      <section
        className="bg-white border-b border-slate-200"
        aria-label={t(w("How CrowdWise works", "CrowdWise విధానం"))}
      >
        <div
          className={`${wrap} grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200 py-4 md:py-8`}
        >
          {intro.map(([icon, title, copy, page], i) => (
            <button
              onClick={() => go(page)}
              key={icon}
              className="group flex items-center gap-4 text-left py-4 md:py-1 md:px-5 xl:px-9 first:pl-0 last:pr-0"
            >
              <span className="round size-13 lg:size-15 rounded-2xl text-ink group-hover:bg-amber transition-colors">
                <Icon name={icon} size={27} />
              </span>
              <span>
                <span className="block font-display text-xl font-extrabold tracking-tight mb-1">
                  <span className="text-[#995906] text-xs font-bold tracking-wider mr-2">
                    0{i + 1}
                  </span>
                  {t(title)}
                </span>
                <span className="text-muted text-sm">{t(copy)}</span>
              </span>
            </button>
          ))}
        </div>
      </section>
      <section className={`${wrap} py-14 sm:py-20`}>
        <div className="grid gap-5 lg:grid-cols-2 items-end mb-9">
          <div>
            <div className="eyebrow mb-3">
              {t(w("Early warning signs", "ముందస్తు హెచ్చరిక సంకేతాలు"))}
            </div>
            <h2 className="text-3xl sm:text-[40px] leading-tight font-extrabold tracking-tight">
              {t(w("Why Crowd Safety Matters", "జనసందోహ భద్రత ఎందుకు ముఖ్యం"))}
            </h2>
          </div>
          <p className="leading-relaxed text-muted">
            {t(
              w(
                "Pressure can build even in a calm crowd. Noticing these changes early can give you more time to find space or alert event staff.",
                "ప్రశాంతమైన గుంపులో కూడా ఒత్తిడి పెరగవచ్చు. ఈ మార్పులను ముందుగానే గుర్తిస్తే ఖాళీ వెదకడానికి లేదా సిబ్బందిని హెచ్చరించడానికి సమయం ఉంటుంది.",
              ),
            )}
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {signs.map(([i, title, text]) => (
            <button
              onClick={() => go("learning", i - 1)}
              key={i}
              className="text-left group rounded-2xl border border-slate-200 bg-white overflow-hidden hover:border-amber"
            >
              <Art src={"module" + i} style="aspect-[2/1]" alt={t(title)} lazy />
              <div className="p-5 sm:p-6">
                <h3 className="subhead flex justify-between gap-2">
                  {t(title)}
                  <Icon name="arrow" />
                </h3>
                <p className="mt-2 leading-relaxed text-muted text-sm">{t(text)}</p>
              </div>
            </button>
          ))}
        </div>
      </section>
      <section className="bg-ink text-white py-14" id="experience" tabIndex={-1}>
        <div className={wrap}>
          <p className="eyebrow text-amber">{t(w("Explore CrowdWise", "CrowdWise అన్వేషించండి"))}</p>
          <h2 className="my-5 text-3xl sm:text-4xl font-extrabold">
            {t(w("Your Learning Journey", "మీ అభ్యాస ప్రయాణం"))}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([icon, title, text, page], i) => (
              <button
                className="bg-[#192b40] text-left p-6 rounded-xl hover:bg-navy"
                key={icon}
                onClick={() => go(page)}
              >
                <span className="flex items-center justify-between text-amber mb-5">
                  <Icon name={icon} size={28} />0{i + 1}
                </span>
                <span className="subhead flex justify-between items-center mb-2">
                  {t(title)}
                  <Icon name="arrow" size={18} />
                </span>
                <span className="text-slate-300 text-sm">{t(text)}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className={`${wrap} py-14 sm:py-20`} aria-labelledby="modules-title">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-3">{t(w("Five illustrated modules", "ఐదు సచిత్ర పాఠాలు"))}</p>
            <h2 id="modules-title" className="text-3xl font-extrabold tracking-tight sm:text-[2.5rem]">
              {t(w("What you’ll learn", "మీరు నేర్చుకునే విషయాలు"))}
            </h2>
          </div>
          <button className={secondary} onClick={() => go("learning")}>
            {t(w("Go to Learn", "అభ్యాసానికి వెళ్లండి"))}<Icon name="arrow" size={18} />
          </button>
        </div>
        <div className={`${card} grid overflow-hidden lg:grid-cols-[1fr_1.1fr]`}>
          <Art src="module1" alt={t(w("Concert audience gathering in front of the stage", "వేదిక ముందు చేరుతున్న సంగీత కార్యక్రమ ప్రేక్షకులు"))} style="aspect-[2/1] lg:aspect-auto" lazy />
          <ol className="divide-y divide-line px-4 py-2 sm:px-7">
            {lessons.map((lesson, i) => (
              <li key={lesson.title[0]}>
                <button onClick={() => go("learning", i)} className="group flex min-h-14 w-full items-center gap-3 rounded-md py-3 text-start text-sm font-bold hover:text-[#895008] sm:gap-4 sm:text-base">
                  <span className="round size-9 font-display text-sm">{String(i + 1).padStart(2, "0")}</span>
                  <span className="grow">{t(lesson.title)}</span>
                  <Icon name="arrow" size={17} />
                </button>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="border-t border-line bg-mist" aria-labelledby="home-next">
        <div className={`${wrap} grid items-stretch gap-5 py-12 md:grid-cols-[.9fr_1.1fr] sm:py-16`}>
          <article className={`${card} flex flex-col items-start justify-center p-6 sm:p-9`}>
            <span className="round mb-4"><Icon name="game" /></span>
            <h2 className="text-2xl font-extrabold">{t(w("Put what you know into practice", "మీరు నేర్చుకున్నది సాధన చేయండి"))}</h2>
            <p className="my-4 leading-relaxed text-muted">{t(w("Spot hazards, work through a decision, and test common crowd-safety myths in three short games.", "ప్రమాదాలను గుర్తించండి, నిర్ణయాలు తీసుకోండి, మూడు చిన్న ఆటల్లో జనసందోహ భద్రతపై అపోహలను పరీక్షించండి."))}</p>
            <button className={secondary} onClick={() => go("games")}>{t(w("Explore the games", "ఆటలను చూడండి"))}<Icon name="arrow" size={18} /></button>
          </article>
          <article className="relative isolate flex min-h-64 flex-col items-start justify-end overflow-hidden rounded-2xl bg-ink p-6 text-white sm:p-9">
            <div className="absolute inset-0 -z-20"><Art src="venue" alt="" style="h-full" lazy /></div>
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-ink from-10% via-ink/95 to-ink/15" />
            <p className="eyebrow mb-3 text-amber">{t(w("Interactive 3D simulation", "ఇంటరాక్టివ్ 3D అనుకరణ"))}</p>
            <h2 className="text-2xl font-extrabold">{t(w("Explore the concert venue", "సంగీత కార్యక్రమ ప్రాంగణాన్ని చూడండి"))}</h2>
            <p className="mb-5 mt-2 max-w-md text-white">{t(w("Inspect the venue, notice what changes, and review the decisions you make in four stages.", "ప్రాంగణాన్ని పరిశీలించండి, మార్పులను గమనించండి, నాలుగు దశల్లో మీ నిర్ణయాలను సమీక్షించండి."))}</p>
            <button className={primary} onClick={() => go("simulation")}>{t(w("Open simulation", "అనుకరణను తెరవండి"))}<Icon name="arrow" size={18} /></button>
          </article>
        </div>
        <div className={`${wrap} pb-12 sm:pb-16`}>
          <div className="flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-line bg-white p-6 sm:p-9">
            <div className="max-w-xl">
              <p className="eyebrow mb-3">{t(w("Your next step", "మీ తదుపరి అడుగు"))}</p>
              <h2 id="home-next" className="text-2xl font-extrabold">{t(w("Recognizing danger early can make a difference.", "ప్రమాదాన్ని ముందుగానే గుర్తించడం మార్పు తెస్తుంది."))}</h2>
              <p className="mt-2 text-muted">{t(w("Explore as a guest. No account is required.", "అతిథిగా అన్వేషించండి. ఖాతా అవసరం లేదు."))}</p>
            </div>
            <button className={primary} onClick={begin}>{startLabel}<Icon name="arrow" size={18} /></button>
          </div>
        </div>
      </section>
    </>
  );
}
