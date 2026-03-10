"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowLeft, Check } from "lucide-react";
import { config } from "@/lib/config";

const P = config.primaryColor;
const PL = config.primaryLight;

const VALUE_PROPS = [
  {
    icon: "🤝",
    title: "Your Guide",
    body: `${config.agentFirstName} is your dedicated partner from search to close — always in your corner.`,
  },
  {
    icon: "🗺️",
    title: "Smart Discovery",
    body: "Explore DFW neighborhoods, filter by what matters, and find homes that fit your life.",
  },
  {
    icon: "💬",
    title: "Real Collaboration",
    body: "Rate homes, leave notes, and share your reactions with Cathy in real time.",
  },
];

const BUDGETS = [
  "Under $300K", "$300K–$450K", "$450K–$600K",
  "$600K–$800K", "$800K–$1M", "$1M+",
];

const TIMELINES = [
  "ASAP (0–3 months)", "3–6 months", "6–12 months", "Just exploring",
];

const SITUATIONS = [
  "Renting", "Own — selling first", "Own — keeping it", "Living with family",
];

const DFW_AREAS = [
  "Frisco", "Prosper", "McKinney", "Allen", "Plano",
  "Celina", "Flower Mound", "Southlake", "Keller", "Denton",
  "Richardson", "Garland", "Irving", "Dallas", "Fort Worth", "Arlington",
];

export default function OnboardingPage() {
  const router = useRouter();
  const [slide, setSlide] = useState(0); // 0-2 = value props, 3+ = profile steps
  const [name, setName] = useState("");
  const [budget, setBudget] = useState("");
  const [areas, setAreas] = useState<string[]>([]);
  const [beds, setBeds] = useState(0);
  const [timeline, setTimeline] = useState("");
  const [situation, setSituation] = useState("");

  const totalSlides = 3; // value props
  const profileSteps = 5; // name, budget, areas, beds, timeline+situation
  const isValueProp = slide < totalSlides;
  const profileStep = slide - totalSlides; // 0-indexed

  const toggleArea = (a: string) =>
    setAreas((prev) => prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]);

  const canNext = () => {
    if (isValueProp) return true;
    if (profileStep === 0) return name.trim().length > 0;
    if (profileStep === 1) return budget !== "";
    if (profileStep === 2) return areas.length > 0;
    if (profileStep === 3) return beds > 0;
    if (profileStep === 4) return timeline !== "" && situation !== "";
    return true;
  };

  const next = () => {
    const total = totalSlides + profileSteps;
    if (slide < total - 1) setSlide((s) => s + 1);
    else router.push("/dashboard");
  };

  const back = () => {
    if (slide > 0) setSlide((s) => s - 1);
  };

  // Progress: only show during profile steps
  const progressPct = isValueProp ? 0 : Math.round(((profileStep + 1) / profileSteps) * 100);

  return (
    <div className="flex min-h-screen items-center justify-center bg-black">
      <div className="w-full max-w-[430px] min-h-screen flex flex-col bg-surface">

        {/* Top nav */}
        <div className="flex items-center justify-between px-5 pt-14 pb-4">
          {slide > 0 ? (
            <button onClick={back} className="flex items-center gap-1 text-sm font-semibold" style={{ color: P }}>
              <ArrowLeft size={16} /> Back
            </button>
          ) : (
            <div />
          )}
          {!isValueProp && (
            <button onClick={() => router.push("/dashboard")} className="text-sm text-muted font-medium">
              Skip
            </button>
          )}
          {isValueProp && slide < totalSlides - 1 && (
            <button onClick={() => setSlide(totalSlides)} className="text-sm text-muted font-medium">
              Skip intro
            </button>
          )}
        </div>

        {/* Progress bar — profile steps only */}
        {!isValueProp && (
          <div className="px-5 mb-6">
            <div className="h-1.5 bg-black/8 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${progressPct}%`, background: P }}
              />
            </div>
            <p className="text-xs text-muted mt-2 font-medium">Step {profileStep + 1} of {profileSteps}</p>
          </div>
        )}

        {/* Content */}
        <div className="flex-1 flex flex-col px-5 pb-8">

          {/* ── VALUE PROP SLIDES ── */}
          {isValueProp && (
            <div className="flex flex-col flex-1">
              {/* Slide dots */}
              <div className="flex gap-1.5 justify-center mb-10">
                {VALUE_PROPS.map((_, i) => (
                  <div
                    key={i}
                    className="h-1 rounded-full transition-all duration-300"
                    style={{
                      width: i === slide ? 24 : 6,
                      background: i === slide ? P : "#D1D1D6",
                    }}
                  />
                ))}
              </div>

              <div className="flex flex-col flex-1 justify-center">
                <div
                  className="text-6xl mb-8 text-center"
                  style={{ filter: "drop-shadow(0 4px 16px rgba(200,162,200,0.4))" }}
                >
                  {VALUE_PROPS[slide].icon}
                </div>
                <h1 className="text-3xl font-extrabold text-ink text-center mb-4 tracking-tight">
                  {VALUE_PROPS[slide].title}
                </h1>
                <p className="text-base text-muted text-center leading-relaxed">
                  {VALUE_PROPS[slide].body}
                </p>
              </div>

              <button
                onClick={next}
                className="w-full py-4 rounded-2xl text-white text-base font-bold mt-auto flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform"
                style={{ background: P }}
              >
                {slide === totalSlides - 1 ? "Get Started" : "Next"}
                <ArrowRight size={18} />
              </button>
            </div>
          )}

          {/* ── PROFILE STEP 0: Name ── */}
          {!isValueProp && profileStep === 0 && (
            <div className="flex flex-col flex-1">
              <span className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: P }}>
                Welcome
              </span>
              <h2 className="text-3xl font-extrabold text-ink mb-2 tracking-tight">
                What&apos;s your name?
              </h2>
              <p className="text-sm text-muted mb-8">So Cathy knows who she&apos;s working with.</p>
              <div className="bg-card rounded-2xl px-4 py-3 shadow-sm border border-black/5 mb-4">
                <label className="text-xs font-bold uppercase tracking-widest text-muted block mb-1">
                  First name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Sarah"
                  className="w-full text-lg font-semibold text-ink bg-transparent outline-none placeholder:text-[#C7C7CC]"
                  autoFocus
                />
              </div>
            </div>
          )}

          {/* ── PROFILE STEP 1: Budget ── */}
          {!isValueProp && profileStep === 1 && (
            <div className="flex flex-col flex-1">
              <span className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: P }}>
                Budget
              </span>
              <h2 className="text-3xl font-extrabold text-ink mb-2 tracking-tight">
                What&apos;s your price range?
              </h2>
              <p className="text-sm text-muted mb-8">Ballpark is fine. We&apos;ll refine as we go.</p>
              <div className="flex flex-col gap-3">
                {BUDGETS.map((b) => (
                  <button
                    key={b}
                    onClick={() => setBudget(b)}
                    className="w-full py-4 px-5 rounded-2xl text-left font-semibold text-sm transition-all active:scale-95 border"
                    style={
                      budget === b
                        ? { background: PL, borderColor: P, color: P }
                        : { background: "#fff", borderColor: "rgba(0,0,0,0.08)", color: "#1a1a1a" }
                    }
                  >
                    <div className="flex items-center justify-between">
                      {b}
                      {budget === b && <Check size={16} />}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ── PROFILE STEP 2: Areas ── */}
          {!isValueProp && profileStep === 2 && (
            <div className="flex flex-col flex-1">
              <span className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: P }}>
                Location
              </span>
              <h2 className="text-3xl font-extrabold text-ink mb-2 tracking-tight">
                Where in DFW?
              </h2>
              <p className="text-sm text-muted mb-6">Pick everything that interests you.</p>
              <div className="flex flex-wrap gap-2">
                {DFW_AREAS.map((a) => {
                  const sel = areas.includes(a);
                  return (
                    <button
                      key={a}
                      onClick={() => toggleArea(a)}
                      className="px-4 py-2.5 rounded-full text-sm font-semibold transition-all active:scale-95 border"
                      style={
                        sel
                          ? { background: P, borderColor: P, color: "#fff" }
                          : { background: "#fff", borderColor: "rgba(0,0,0,0.1)", color: "#3a3a3c" }
                      }
                    >
                      {a}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ── PROFILE STEP 3: Bedrooms ── */}
          {!isValueProp && profileStep === 3 && (
            <div className="flex flex-col flex-1">
              <span className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: P }}>
                Home Size
              </span>
              <h2 className="text-3xl font-extrabold text-ink mb-2 tracking-tight">
                Minimum bedrooms?
              </h2>
              <p className="text-sm text-muted mb-8">We&apos;ll filter out anything smaller.</p>
              <div className="grid grid-cols-5 gap-2 mb-4">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    onClick={() => setBeds(n)}
                    className="py-5 rounded-2xl font-bold text-lg transition-all active:scale-95 border"
                    style={
                      beds === n
                        ? { background: P, borderColor: P, color: "#fff" }
                        : { background: "#fff", borderColor: "rgba(0,0,0,0.08)", color: "#1a1a1a" }
                    }
                  >
                    {n}+
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ── PROFILE STEP 4: Timeline + Situation ── */}
          {!isValueProp && profileStep === 4 && (
            <div className="flex flex-col flex-1">
              <span className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: P }}>
                Final Step
              </span>
              <h2 className="text-3xl font-extrabold text-ink mb-2 tracking-tight">
                A couple quick things
              </h2>
              <p className="text-sm text-muted mb-6">Helps Cathy prioritize for you.</p>

              <p className="text-sm font-bold text-ink mb-3">When do you want to move?</p>
              <div className="bg-card rounded-2xl overflow-hidden border border-black/5 shadow-sm mb-6">
                {TIMELINES.map((t, i) => (
                  <button
                    key={t}
                    onClick={() => setTimeline(t)}
                    className="w-full flex items-center justify-between px-4 py-3.5 text-sm font-semibold text-ink transition-colors"
                    style={{
                      borderBottom: i < TIMELINES.length - 1 ? "0.5px solid rgba(0,0,0,0.08)" : "none",
                      background: timeline === t ? PL : "transparent",
                      color: timeline === t ? P : "#1a1a1a",
                    }}
                  >
                    {t}
                    {timeline === t && <Check size={15} />}
                  </button>
                ))}
              </div>

              <p className="text-sm font-bold text-ink mb-3">Current living situation?</p>
              <div className="grid grid-cols-2 gap-2">
                {SITUATIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSituation(s)}
                    className="py-3.5 px-3 rounded-2xl text-xs font-semibold text-center transition-all active:scale-95 border"
                    style={
                      situation === s
                        ? { background: PL, borderColor: P, color: P }
                        : { background: "#fff", borderColor: "rgba(0,0,0,0.08)", color: "#1a1a1a" }
                    }
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* CTA button — profile steps */}
          {!isValueProp && (
            <button
              onClick={next}
              disabled={!canNext()}
              className="w-full py-4 rounded-2xl text-white text-base font-bold mt-8 flex items-center justify-center gap-2 shadow-lg transition-all active:scale-95 disabled:opacity-40"
              style={{ background: P }}
            >
              {profileStep === profileSteps - 1 ? "Take me to my dashboard" : "Continue"}
              <ArrowRight size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
