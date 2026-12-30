import { lazy, Suspense, useState, useRef, useEffect } from "react";
import { words as w } from "./content";
import { Icon, nav, navIcons, pages, wrap, getPage, initial, top, secondary, type Context, type Translate, type Page } from "./ui";
import Home from "./Home";
import Learning from "./Learning";
import Games from "./Games";
import Dashboard from "./Dashboard";
function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5 sm:gap-2">
      <img
        src={inverse ? "/crowdwise-white.svg" : "/crowdwise-black.svg"}
        alt=""
        width="44"
        height="44"
        className="size-9 shrink-0 sm:size-11"
      />
      <span className={`font-display text-xl leading-none font-extrabold tracking-[-.045em] sm:text-2xl ${inverse ? "text-white" : "text-ink"}`}>
        CrowdWise
      </span>
    </span>
  );
}
const Simulation = lazy(() =>
  import("./Simulation").catch(() => ({
    default: ({ t, go }: Pick<Context, "t" | "go">) => (
      <div className={`${wrap} py-10`}>
        <section className="panel">
          <h1 className="subhead">{t(nav[3])}</h1>
          <p role="alert" className="my-4 text-muted">
            {t(w(
              "The simulation could not load. You can still review your progress without reloading. Reloading clears this session.",
              "అనుకరణ లోడ్ కాలేదు. రీలోడ్ చేయకుండా మీ పురోగతిని చూడవచ్చు. రీలోడ్ చేస్తే ఈ సెషన్ తొలగిపోతుంది.",
            ))}
          </p>
          <button className={secondary} onClick={() => go("dashboard")}>{t(nav[4])}</button>
        </section>
      </div>
    ),
  })),
);
function App() {
  const [language, setLanguage] = useState(0);
  const t: Translate = (value) => value[language];
  const [page, setPage] = useState<Page>(getPage);
  const [menu, setMenu] = useState(false);
  const [progress, setProgress] = useState(initial);
  const [start, setStart] = useState<number>();
  const [visit, setVisit] = useState(0);
  const main = useRef<HTMLElement>(null),
    menuButton = useRef<HTMLButtonElement>(null);
  function go(p: Page, activity?: number) {
    if (location.hash !== "#" + p) history.pushState(null, "", "#" + p);
    setPage(p);
    setMenu(false);
    setStart(activity);
    setVisit((v) => v + 1);
    top();
  }
  useEffect(() => {
    function change() {
      setPage(getPage());
      setStart(undefined);
      setMenu(false);
      setVisit((v) => v + 1);
      top();
    }
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => {
    document.documentElement.lang = language ? "te" : "en";
  }, [language]);
  const context = { t, go, progress, setProgress };
  return (
    <div className="min-h-screen">
      <a
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          main.current?.focus();
        }}
        className="sr-only z-50 bg-amber px-4 py-3 text-ink focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        {t(w("Skip to content", "విషయానికి వెళ్లండి"))}
      </a>
      <header
        className="sticky top-0 z-30 border-b border-slate-200 bg-white text-ink"
        onKeyDown={(e) => {
          if (e.key === "Escape" && menu) {
            setMenu(false);
            menuButton.current?.focus();
          }
        }}
      >
        <div
          className={`${wrap} max-sm:px-3 flex min-h-[76px] items-center justify-between gap-1 sm:gap-3`}
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              go("home");
            }}
            className="flex min-h-12 shrink-0 items-center"
          >
            <Brand />
          </a>
          <nav
            aria-label={t(w("Primary navigation", "ప్రధాన నావిగేషన్"))}
            className="hidden min-h-[76px] items-stretch gap-3 xl:flex 2xl:gap-5"
          >
            {pages.map((p, i) => (
              <a
                href={`#${p}`}
                key={p}
                aria-current={page === p ? "page" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  go(p);
                }}
                className={`flex items-center gap-2 border-b-[3px] px-1 pt-[3px] text-sm font-semibold transition-colors active:bg-mist ${page === p ? "border-amber text-ink" : "border-transparent text-muted hover:border-amber/55 hover:text-ink"}`}
              >
                <Icon name={navIcons[i]} size={18} />
                {t(nav[i])}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <label className="relative flex h-11 shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 text-sm font-semibold text-ink">
              <Icon name="globe" size={17} />
              <select
                aria-label={t(w("Language", "భాష"))}
                value={language}
                onChange={(e) => setLanguage(Number(e.target.value))}
                className="h-full cursor-pointer appearance-none bg-transparent pr-4"
              >
                <option value={0}>English</option>
                <option value={1} lang="te">
                  తెలుగు
                </option>
              </select>
              <span className="pointer-events-none absolute right-2">
                <Icon name="down" size={13} />
              </span>
            </label>
            <button
              ref={menuButton}
              type="button"
              aria-label={menu ? t(w("Close menu", "మెనూ మూసివేయండి")) : t(w("Open menu", "మెనూ తెరవండి"))}
              aria-expanded={menu}
              aria-controls="mobile-menu"
              onClick={() => setMenu(!menu)}
              className="grid size-11 place-items-center rounded-lg border border-slate-200 xl:hidden"
            >
              <Icon name={menu ? "close" : "menu"} />
            </button>
          </div>
        </div>
        <nav
          id="mobile-menu"
          hidden={!menu}
          aria-label={t(w("Mobile navigation", "మొబైల్ నావిగేషన్"))}
          className="max-h-[calc(100dvh-73px)] overflow-auto border-t border-slate-200 bg-white p-3 xl:hidden"
        >
          {pages.map((p, i) => (
            <a
              href={`#${p}`}
              key={p}
              aria-current={page === p ? "page" : undefined}
              onClick={(e) => {
                e.preventDefault();
                go(p);
              }}
              className={`flex min-h-12 items-center gap-2 rounded-lg px-4 text-sm font-bold ${page === p ? "bg-amber/20" : "hover:bg-mist"}`}
            >
              <Icon name={navIcons[i]} size={18} />
              {t(nav[i])}
            </a>
          ))}
        </nav>
      </header>
      <main id="main-content" tabIndex={-1} ref={main} className="min-h-[62vh] focus:outline-none">
        <div key={visit}>
          {page === "home" && <Home {...context} />}
          {page === "learning" && <Learning {...context} start={start ?? 0} />}
          {page === "games" && <Games {...context} start={start} />}
          {page === "simulation" && (
            <Suspense
              fallback={
                <div role="status" className={`${wrap} py-10`}>
                  <p className="mb-4 font-semibold">{t(w("Loading concert venue…", "కచేరీ ప్రాంగణం లోడ్ అవుతోంది…"))}</p>
                  <div aria-hidden="true" className="grid gap-5 lg:grid-cols-[1.95fr_1fr]">
                    <div className="relative grid aspect-video place-items-center rounded-2xl border border-line bg-mist">
                      <div className="h-2/3 w-3/4 rounded-b-[30%] rounded-t-xl border-2 border-line bg-white">
                        <div className="mx-auto h-1/5 w-1/2 rounded-b-lg bg-line" />
                      </div>
                    </div>
                    <div className="panel hidden space-y-4 lg:block">
                      <div className="h-5 w-2/3 rounded bg-mist" />
                      <div className="h-16 rounded-lg bg-mist" />
                      <div className="h-12 rounded-lg bg-mist" />
                    </div>
                  </div>
                </div>
              }
            >
              <Simulation {...context} />
            </Suspense>
          )}
          {page === "dashboard" && <Dashboard {...context} />}
        </div>
      </main>
      <footer className="bg-ink text-slate-300 text-sm border-t border-slate-700">
        <div className={`${wrap} py-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_.72fr]`}>
          <div>
            <Brand inverse />
            <p className="text-amber my-2">
              {t(w("Before the Crowd Turns Deadly.", "జనసందోహం ప్రాణాంతకం కాకముందే."))}
            </p>
            <button className="block min-h-11 hover:text-white" onClick={() => go("learning")}>
              {t(nav[1])}
            </button>
            <button className="block min-h-11 hover:text-white" onClick={() => go("dashboard")}>
              {t(nav[4])}
            </button>
          </div>
          <div className="leading-relaxed">
            <h2 className="font-bold text-white mb-2">
              {t(w("About CrowdWise", "CrowdWise గురించి"))}
            </h2>
            {t(
              w(
                "Visual lessons and interactive practice for anyone attending a busy event.",
                "రద్దీ కార్యక్రమాలకు హాజరయ్యే అందరికీ దృశ్య పాఠాలు, సాధన.",
              ),
            )}
            <h2 className="font-bold text-white mb-2 mt-4">
              {t(w("Safety disclaimer", "భద్రతా ప్రకటన"))}
            </h2>
            {t(
              w(
                "For awareness only. Follow local authorities and event staff. In an emergency, contact local emergency services as soon as it is safe.",
                "అవగాహన కోసం మాత్రమే. అధికారుల సూచనలు పాటించండి. అత్యవసరంలో సురక్షితమైన వెంటనే స్థానిక అత్యవసర సేవలను సంప్రదించండి.",
              ),
            )}
          </div>
          <div className="leading-relaxed">
            <h2 className="font-bold text-white mb-2">{t(w("Contact", "సంప్రదించండి"))}</h2>
            {t(
              w(
                "For venue-specific questions, contact the event organiser. CrowdWise cannot dispatch help.",
                "ప్రాంగణ ప్రశ్నలకు నిర్వాహకులను సంప్రదించండి. CrowdWise సహాయం పంపలేదు.",
              ),
            )}
            <h2 className="font-bold text-white mt-4 mb-2">{t(w("Privacy", "గోప్యత"))}</h2>
            {t(
              w(
                "Your name and results are cleared when this preview reloads.",
                "రీలోడ్ చేస్తే పేరు, ఫలితాలు తొలగిపోతాయి.",
              ),
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
export default App;
