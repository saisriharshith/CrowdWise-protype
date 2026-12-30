import { useEffect, useRef, useState } from "react";
import { words as w } from "./content";
import { Icon, type Translate } from "./ui";
import { createVenueRenderer, defaultCamera, project, venuePoint } from "./venue3d";
const locations = [
  {
    x: 88,
    y: 29,
    name: w("Side exit", "పక్క నిష్క్రమణ"),
    note: w(
      "A marked side exit. Check that it is open and follow staff directions.",
      "గుర్తించిన పక్క నిష్క్రమణ. తెరిచి ఉందో చూసి సిబ్బంది సూచనలు పాటించండి.",
    ),
  },
  {
    x: 50,
    y: 77,
    name: w("Entrance", "ప్రవేశం"),
    note: w(
      "Barriers narrow the path here. Watch for people arriving faster than they can move through.",
      "అడ్డంకులతో దారి ఇరుకవుతుంది. ప్రవాహం కంటే వేగంగా జనం వస్తున్నారేమో చూడండి.",
    ),
  },
  {
    x: 42,
    y: 38,
    name: w("Front rows", "ముందు వరుసలు"),
    note: w(
      "Watch the gaps near the stage. Can people still choose where to move?",
      "వేదిక దగ్గర ఖాళీ గమనించండి. ప్రజలు స్వేచ్ఛగా కదలగలరా?",
    ),
  },
  {
    x: 18,
    y: 66,
    name: w("Barriers", "అడ్డంకులు"),
    note: w(
      "A fixed barrier limits the directions people can move.",
      "అడ్డంకులు కదిలే దిశలను పరిమితం చేస్తాయి.",
    ),
  },
];
// Both views use the same authored positions and density for each stage.
function arrange(stage: number) {
  let seed = 197;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const people: { x: number; y: number; shade: string; size: number }[] = [];
  function group(count: number, x: number, y: number, width: number, height: number) {
    for (let i = 0; i < count; i++) {
      const angle = rand() * Math.PI * 2,
        r = Math.sqrt(rand()),
        px = x + Math.cos(angle) * width * r,
        py = y + Math.sin(angle) * height * r;
      people.push({
        x: px,
        y: py,
        size: (0.65 + py / 500) * (0.9 + 0.22 * rand()),
        shade: [
          "#547799",
          "#ca7a37",
          "#927399",
          "#7c929d",
          "#456e82",
          "#e2b87c",
          "#854538",
          "#476461",
          "#7892ae",
        ][Math.floor(rand() * 9)],
      });
    }
  }
  group(90, 356, 163, 174, 46);
  group(53, 357, 211, 237, 60);
  group(16, 359, 306, 31, 55);
  if (stage >= 1) {
    group(115, 342, 154, 147, 41);
    group(42, 357, 273, 48, 42);
  }
  if (stage >= 2) {
    group(132, 306, 148, 91, 32);
    group(88, 362, 312, 29, 45);
  }
  if (stage === 3) group(36, 364, 358, 19, 38);
  return people.sort((a, b) => a.y - b.y);
}
const crowds = [0, 1, 2, 3].map(arrange);
const origin = defaultCamera;
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
export default function Venue({
  stage,
  t,
  map,
  toggle,
  onInspect,
  inspected,
}: {
  stage: number;
  t: Translate;
  map: boolean;
  toggle: (map: boolean) => void;
  onInspect: (i: number) => void;
  inspected: number[];
}) {
  const [camera, set] = useState(origin),
    [spot, select] = useState<number>(),
    [failed, fail] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const renderer = useRef<ReturnType<typeof createVenueRenderer> | null>(null);
  const [viewport, setViewport] = useState({ width: 16, height: 9 });
  const aspect = viewport.width / viewport.height;
  const flat = map || failed;
  useEffect(() => {
    const element = canvas.current;
    if (flat || !element) return;
    let view: ReturnType<typeof createVenueRenderer>;
    try {
      view = createVenueRenderer(element);
    } catch {
      fail(true);
      return;
    }
    renderer.current = view;
    const lost = () => fail(true);
    const resize = new ResizeObserver(() => {
      if (element.clientHeight > 0) setViewport({ width: element.clientWidth, height: element.clientHeight });
    });
    resize.observe(element);
    element.addEventListener("webglcontextlost", lost);
    return () => {
      element.removeEventListener("webglcontextlost", lost);
      resize.disconnect();
      renderer.current = null;
      view.dispose();
    };
  }, [flat]);
  useEffect(() => {
    if (flat) return;
    try {
      renderer.current?.draw(stage, crowds[stage], camera);
    } catch {
      fail(true);
    }
  }, [flat, stage, camera, viewport]);
  function zoom(d: number) {
    set((previous) => ({ ...previous, distance: clamp(previous.distance + d, 16, 65) }));
  }
  function orbit(yaw: number, pitch: number) {
    set((previous) => ({
      ...previous,
      yaw: (previous.yaw + yaw) % (2 * Math.PI),
      pitch: clamp(previous.pitch + pitch, .22, 1.4),
    }));
  }
  function inspect(i: number) {
    select(i);
    onInspect(i);
  }
  const controls = [
    ["−", w("Zoom out", "తగ్గించు"), () => zoom(5), camera.distance >= 65],
    ["+", w("Zoom in", "పెంచు"), () => zoom(-5), camera.distance <= 16],
    ["↶", w("Orbit left", "ఎడమకు తిప్పు"), () => orbit(-.29, 0), false],
    ["↷", w("Orbit right", "కుడికి తిప్పు"), () => orbit(.29, 0), false],
    ["↑", w("Raise camera", "కెమెరా పైకి"), () => orbit(0, .17), false],
    ["↓", w("Lower camera", "కెమెరా కిందికి"), () => orbit(0, -.17), false],
    [t(w("Reset", "రీసెట్")), w("Reset view", "మొదటి దృశ్యం"), () => set(origin), false],
  ] as const;
  return (
    <div className="rounded-2xl overflow-hidden bg-ink text-white min-w-0">
      <div className="flex justify-between items-center gap-2 p-3 flex-wrap">
        <div className="flex bg-[#081321] rounded-lg p-1 text-sm font-semibold">
          {[w("3D venue", "3D ప్రాంగణం"), w("2D map", "2D పటం")].map((label, i) => (
            <button
              key={i}
              aria-pressed={Number(flat) === i}
              disabled={!i && failed}
              onClick={() => {
                toggle(!!i);
                set(origin);
              }}
              className="min-h-11 px-3 rounded-md aria-pressed:bg-navy disabled:opacity-50"
            >
              {t(label)}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 text-sm font-semibold px-2">
          <span
            className={`size-2.5 rounded-full ${stage === 0 ? "bg-emerald-400" : stage === 1 ? "bg-amber" : "bg-red-400"}`}
          />
          {t(
            [
              w("Room to move", "ఖాళీ ఉంది"),
              w("Density rising", "రద్దీ పెరుగుతోంది"),
              w("High density", "అధిక రద్దీ"),
              w("Restricted flow", "పరిమిత కదలిక"),
            ][stage],
          )}
        </div>
      </div>
      {failed && (
        <p role="alert" className="p-3 bg-navy">
          {t(
            w("3D graphics are unavailable on this device. Continue on the 2D map.", "ఈ పరికరంలో 3D దృశ్యం అందుబాటులో లేదు. 2D పటంలో కొనసాగించండి."),
          )}
        </p>
      )}
      <div
        role="group"
        tabIndex={flat ? undefined : 0}
        aria-label={t(
          w(
            "Concert venue. In 3D, drag or use the arrow keys to orbit.",
            "కచేరీ ప్రాంగణం. 3Dలో చుట్టూ చూడటానికి లాగండి లేదా బాణం కీలను వాడండి.",
          ),
        )}
        className={`relative aspect-video overflow-hidden bg-[#111a2b] focus-visible:outline-amber ${flat ? "" : "touch-none cursor-grab active:cursor-grabbing"}`}
        onKeyDown={(e) => {
          const step = {
            ArrowLeft: [-.14, 0],
            ArrowRight: [.14, 0],
            ArrowUp: [0, .12],
            ArrowDown: [0, -.12],
          }[e.key];
          if (step && !flat && e.target === e.currentTarget) {
            e.preventDefault();
            orbit(step[0], step[1]);
          }
        }}
        onPointerDown={(e) => {
          if (flat || e.button !== 0 || drag.current || (e.target instanceof Element && e.target.closest("button")))
            return;
          drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const previous = drag.current;
          if (!previous || previous.id !== e.pointerId || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
          orbit((previous.x - e.clientX) * .009, (e.clientY - previous.y) * .009);
          drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
        }}
        onLostPointerCapture={() => (drag.current = null)}
      >
        <div className="absolute inset-0">
          {!flat && <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full" />}
          {flat && <svg
            viewBox="0 0 720 405"
            aria-hidden="true"
            className="size-full absolute pointer-events-none"
          >
                <path
                  d="M130 55H595L615 95M650 150L710 249L392 336V405H328V336L10 249Z"
                  fill="#2a4056"
                  stroke="#a5b6c6"
                  strokeWidth="5"
                />
                <path d="M608 85L650 150" stroke="#4dc8a6" strokeWidth="13" />
                <rect x="214" y="24" width="292" height="65" rx="6" fill="#efa631" />
                <text x="360" y="65" textAnchor="middle" fontSize="23" fontWeight="bold">
                  {t(w("Stage", "వేదిక"))}
                </text>
            <g key={stage}>
              {crowds[stage].map(({ x, y }, i) => (
                  <circle
                    key={i}
                    cx={x}
                    cy={y}
                    r="3.6"
                    fill={i % 5 === 0 ? "#fdbb50" : "#d6e4ec"}
                  />
              ))}
            </g>
            {stage > 0 && (
              <ellipse
                cx="354"
                cy={stage > 1 ? 312 : 155}
                rx={stage > 1 ? 55 : 145}
                ry="48"
                stroke="#ffe2ab"
                strokeWidth="2"
                strokeDasharray="7 5"
                fill="#f6a51b33"
              />
            )}
            {[
              [275, 275, 36],
              [443, 275, -36],
              [360, 385, 0],
            ].map(([x, y, a], i) => (
              <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}>
                <path
                  d="M0 0V-34m-10 10 10-10 10 10"
                  className={stage < 3 ? "flow-arrow" : ""}
                  fill="none"
                  stroke="#fff4cd"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </g>
            ))}
          </svg>}
          {locations.map((loc, i) => {
            const p = flat ? { x: loc.x, y: loc.y, depth: 1 } : project(
              venuePoint(i === 0 ? 693 : loc.x * 7.2, i === 0 ? 117 : loc.y * 4.05, i <= 1 ? 3.15 : 2.3), camera, aspect,
            );
            if (p.depth <= 0 || p.x < 4 || p.x > 96 || p.y < 6 || p.y > 94) return null;
            return (
            <button
              key={i}
              className="marker"
              style={{
                left: p.x + "%",
                top: p.y + "%",
              }}
              aria-label={`${i + 1}. ${t(loc.name)}`}
              aria-pressed={spot === i}
              onClick={() => inspect(i)}
            >
              {i + 1}
            </button>
          )})}
        </div>
      </div>
      {!flat && <div className="flex flex-wrap gap-2 items-center justify-between px-4 py-3 border-b border-slate-600">
        <div className="flex flex-wrap gap-1">
          {controls.map(([text, name, click, disabled]) => (
            <button
              key={text}
              className="bg-navy rounded-md min-w-11 h-11 px-2 text-xl font-bold last:text-sm disabled:opacity-40 hover:enabled:bg-slate-600"
              disabled={disabled}
              aria-label={t(name)}
              title={t(name)}
              onClick={click}
            >
              {text}
            </button>
          ))}
        </div>
        <span className="text-sm text-slate-300">
          {t(w("Drag to orbit, or use the camera controls.", "చుట్టూ చూడటానికి లాగండి లేదా కెమెరా బటన్లు వాడండి."))}
        </span>
      </div>}
      <div className="p-4">
        <div className="flex gap-2 flex-wrap">
          {locations.map((loc, i) => (
            <button
              key={i}
              onClick={() => inspect(i)}
              className="flex items-center gap-1.5 px-2 min-h-11 text-sm rounded-lg hover:bg-navy aria-pressed:bg-navy"
              aria-pressed={spot === i}
            >
              <span className="text-amber">
                {inspected.includes(i) ? <Icon name="check" size={15} /> : i + 1}
              </span>
              {t(loc.name)}
            </button>
          ))}
        </div>
        <p className="text-sm text-slate-200 p-2" role="status">
          {spot === undefined
            ? t(
                w(
                  "Select a numbered point to inspect the venue.",
                  "ప్రాంగణాన్ని పరిశీలించడానికి గుర్తును ఎంచుకోండి.",
                ),
              )
            : t(locations[spot].note)}
        </p>
      </div>
    </div>
  );
}
