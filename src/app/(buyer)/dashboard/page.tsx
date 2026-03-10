"use client";
import Link from "next/link";
import { Bell, Plus, Phone } from "lucide-react";
import { config } from "@/lib/config";

const P = config.primaryColor;
const PL = config.primaryLight;

const METRICS = [
  { emoji: "🏠", value: "12", label: "ACTIVE LISTINGS" },
  { emoji: "❤️", value: "5", label: "SAVED HOMES" },
];

const CHECKLIST = [
  { id: "1", label: "Get Pre-Approved",             done: true  },
  { id: "2", label: "Complete profile details",     done: true  },
  { id: "3", label: "Upload a profile photo",       done: false },
  { id: "4", label: "Set neighborhood preferences", done: false },
  { id: "5", label: "Import your first listing",    done: false },
];

const JOURNEY_STEPS = [
  { label: "Searching",    active: true  },
  { label: "Pre-Approved", active: false },
  { label: "Touring",      active: false },
  { label: "Offer Made",   active: false },
  { label: "Closing",      active: false },
];

const pct = Math.round((CHECKLIST.filter(i => i.done).length / CHECKLIST.length) * 100);

export default function DashboardPage() {
  return (
    <div className="min-h-full bg-white">

      {/* Top bar */}
      <div className="flex items-center justify-between px-5 pt-12 pb-6">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
            style={{ background: PL }}
          >
            🏡
          </div>
          <div>
            <p className="text-sm font-bold text-[#1a1a2e] leading-none">{config.appName}</p>
            <p className="text-xs text-[#8e8e9a] mt-0.5">Premium Access</p>
          </div>
        </div>
        <button
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: "#f5f5f7" }}
        >
          <Bell size={18} color="#1a1a2e" strokeWidth={1.8} />
        </button>
      </div>

      {/* Welcome */}
      <div className="px-5 mb-6">
        <h1 className="text-4xl font-extrabold text-[#1a1a2e] leading-tight tracking-tight">
          Hello,<br />welcome back
        </h1>
        <p className="text-sm text-[#8e8e9a] mt-2">Here is what is happening today.</p>
      </div>

      {/* Metric tiles */}
      <div className="px-5 grid grid-cols-2 gap-3 mb-6">
        {METRICS.map(m => (
          <div key={m.label} className="rounded-2xl p-4" style={{ background: "#f5f5f7" }}>
            <span className="text-2xl">{m.emoji}</span>
            <p className="text-2xl font-extrabold text-[#1a1a2e] mt-2 leading-none">{m.value}</p>
            <p className="text-[10px] font-bold tracking-widest uppercase text-[#8e8e9a] mt-1">{m.label}</p>
          </div>
        ))}
      </div>

      {/* Journey Timeline */}
      <div className="px-5 mb-6">
        <p className="text-xs font-bold uppercase tracking-widest text-[#8e8e9a] mb-3">Your Journey</p>
        <div className="rounded-2xl p-4" style={{ background: "#f5f5f7" }}>
          <div className="flex items-center gap-1">
            {JOURNEY_STEPS.map((step, i) => (
              <div key={step.label} className="flex items-center flex-1 min-w-0">
                <div className="flex flex-col items-center flex-1 min-w-0">
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mb-1"
                    style={{
                      background: step.active ? P : "rgba(0,0,0,0.08)",
                    }}
                  >
                    {step.active && (
                      <div className="w-2.5 h-2.5 rounded-full bg-white" />
                    )}
                  </div>
                  <p
                    className="text-[9px] font-bold text-center leading-tight truncate w-full"
                    style={{ color: step.active ? P : "#8e8e9a" }}
                  >
                    {step.label}
                  </p>
                </div>
                {i < JOURNEY_STEPS.length - 1 && (
                  <div
                    className="h-px flex-1 mx-1 mb-4 shrink-0"
                    style={{ background: "rgba(0,0,0,0.1)", minWidth: 8 }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mortgage Snapshot */}
      <div className="px-5 mb-6">
        <p className="text-xs font-bold uppercase tracking-widest text-[#8e8e9a] mb-3">Mortgage Snapshot</p>
        <div className="rounded-2xl p-4" style={{ border: "1px solid rgba(0,0,0,0.07)" }}>
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="text-xs text-[#8e8e9a] font-medium mb-0.5">Est. monthly payment</p>
              <p className="text-2xl font-extrabold text-[#1a1a2e]">$2,847</p>
              <p className="text-xs text-[#8e8e9a] mt-0.5">on $560K · 30yr fixed · 7.1%</p>
            </div>
            <span className="text-3xl">🏦</span>
          </div>
          <a
            href={`tel:${config.agentPhone}`}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold"
            style={{ background: PL, color: P }}
          >
            <Phone size={14} /> Talk to {config.agentFirstName} about lenders
          </a>
        </div>
      </div>

      {/* Neighborhood Spotlight */}
      <div className="px-5 mb-6">
        <p className="text-xs font-bold uppercase tracking-widest text-[#8e8e9a] mb-3">Neighborhood Spotlight</p>
        <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(0,0,0,0.07)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=700&h=250&fit=crop"
            alt="Frisco TX"
            className="w-full h-32 object-cover"
          />
          <div className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-base font-extrabold text-[#1a1a2e]">Frisco, TX</p>
                <p className="text-xs text-[#8e8e9a] mt-0.5">One of your top picks</p>
              </div>
              <span
                className="text-[10px] font-bold px-2.5 py-1 rounded-full"
                style={{ background: "#f0fdf4", color: "#16a34a" }}
              >
                Top Rated
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "Median Price", value: "$580K" },
                { label: "Schools", value: "9/10 ⭐" },
                { label: "Drive to DFW", value: "35 min" },
              ].map(s => (
                <div key={s.label} className="rounded-xl p-2.5 text-center" style={{ background: "#f5f5f7" }}>
                  <p className="text-sm font-extrabold text-[#1a1a2e]">{s.value}</p>
                  <p className="text-[9px] font-bold uppercase tracking-widest text-[#8e8e9a] mt-0.5 leading-tight">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Readiness Checklist */}
      <div className="px-5 pb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-extrabold text-[#1a1a2e]">Readiness Checklist</h2>
          <span
            className="text-xs font-bold px-3 py-1 rounded-full"
            style={{ background: PL, color: P }}
          >
            {pct}% Complete
          </span>
        </div>

        <div className="flex flex-col gap-2">
          {CHECKLIST.map(item => (
            <div
              key={item.id}
              className="flex items-center gap-3 p-3.5 rounded-xl"
              style={{ border: "1px solid rgba(0,0,0,0.07)" }}
            >
              <div
                className="w-5 h-5 rounded-md flex items-center justify-center shrink-0"
                style={{
                  background: item.done ? P : "transparent",
                  border: item.done ? "none" : "1.5px solid #d1d1db",
                }}
              >
                {item.done && (
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </div>
              <p
                className="text-sm font-semibold"
                style={{
                  color: item.done ? "#8e8e9a" : "#1a1a2e",
                  textDecoration: item.done ? "line-through" : "none",
                }}
              >
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* FAB */}
      <Link
        href="/homes"
        className="fixed bottom-24 right-1/2 translate-x-[155px] w-14 h-14 rounded-full flex items-center justify-center shadow-xl active:scale-90 transition-transform"
        style={{ background: P }}
      >
        <Plus size={26} color="#fff" strokeWidth={2.5} />
      </Link>
    </div>
  );
}
