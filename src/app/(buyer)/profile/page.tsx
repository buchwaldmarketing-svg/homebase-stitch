"use client";
import Link from "next/link";
import { ChevronRight, Phone, Mail } from "lucide-react";
import { config } from "@/lib/config";

const P = config.primaryColor;
const PL = config.primaryLight;

const PREFS = [
  { label: "Budget",     value: "$450K – $600K" },
  { label: "Bedrooms",   value: "3+ min" },
  { label: "Areas",      value: "Frisco, Prosper, McKinney" },
  { label: "Timeline",   value: "3–6 months" },
  { label: "Situation",  value: "Renting" },
];

const SETTINGS = ["Edit Preferences", "Notifications", "Privacy & Data", "Help"];

export default function ProfilePage() {
  return (
    <div className="min-h-full bg-white pb-8">

      {/* Hero */}
      <div className="px-5 pt-12 pb-8" style={{ background: `linear-gradient(160deg, ${PL} 0%, #fff 70%)` }}>
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-extrabold text-white mb-4 overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${P}, ${config.primaryDark})` }}
        >
          S
        </div>
        <h1 className="text-2xl font-extrabold text-[#1a1a2e]">Sarah Jenkins</h1>
        <p className="text-sm text-[#8e8e9a] mt-0.5">Active Home Buyer</p>

        {/* Stats strip */}
        <div className="flex gap-6 mt-4">
          {[
            { label: "Saved Homes", value: "5" },
            { label: "Homes Toured", value: "3" },
            { label: "Readiness",    value: "65%" },
          ].map(s => (
            <div key={s.label} className="flex flex-col">
              <p className="text-lg font-extrabold text-[#1a1a2e] leading-none">{s.value}</p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#8e8e9a] mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Readiness bar */}
        <div className="mt-5">
          <div className="flex justify-between mb-1.5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#8e8e9a]">Buying Readiness</p>
            <p className="text-xs font-bold" style={{ color: P }}>65%</p>
          </div>
          <div className="h-2 bg-black/8 rounded-full overflow-hidden">
            <div className="h-full rounded-full" style={{ width: "65%", background: P }} />
          </div>
        </div>
      </div>

      {/* Pre-approval */}
      <div className="mx-5 mb-6 -mt-4">
        <div className="rounded-2xl p-4 flex items-center justify-between" style={{ background: "#f0fdf4", border: "1px solid #bbf7d0" }}>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-green-700 mb-0.5">Pre-Approved ✓</p>
            <p className="text-sm font-bold text-[#1a1a2e]">$560,000 via Chase Bank</p>
          </div>
          <span className="text-2xl">🏦</span>
        </div>
      </div>

      {/* Search Prefs */}
      <div className="px-5 mb-6">
        <p className="text-xs font-bold uppercase tracking-widest text-[#8e8e9a] mb-3">Search Preferences</p>
        <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(0,0,0,0.07)" }}>
          {PREFS.map((row, i) => (
            <div
              key={row.label}
              className="flex justify-between items-center px-4 py-3.5 bg-white"
              style={{ borderBottom: i < PREFS.length - 1 ? "1px solid rgba(0,0,0,0.06)" : "none" }}
            >
              <span className="text-sm text-[#8e8e9a] font-medium">{row.label}</span>
              <span className="text-sm font-bold text-[#1a1a2e]">{row.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Agent card */}
      <div className="px-5 mb-6">
        <p className="text-xs font-bold uppercase tracking-widest text-[#8e8e9a] mb-3">Your Agent</p>
        <div className="rounded-2xl p-4" style={{ border: "1px solid rgba(0,0,0,0.07)" }}>
          <div className="flex items-center gap-3 mb-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={config.agentPhoto}
              alt={config.agentName}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <p className="text-sm font-bold text-[#1a1a2e]">{config.agentName}</p>
              <p className="text-xs text-[#8e8e9a]">{config.brokerage}</p>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <a href={`tel:${config.agentPhone}`} className="flex items-center gap-3 py-3 px-4 rounded-xl text-sm font-semibold" style={{ background: PL, color: P }}>
              <Phone size={15}/>{config.agentPhone}
            </a>
            <a href={`mailto:${config.agentEmail}`} className="flex items-center gap-3 py-3 px-4 rounded-xl text-sm font-semibold text-[#8e8e9a]" style={{ background: "#f5f5f7" }}>
              <Mail size={15}/>{config.agentEmail}
            </a>
          </div>
        </div>
      </div>

      {/* Settings */}
      <div className="px-5 mb-4">
        <p className="text-xs font-bold uppercase tracking-widest text-[#8e8e9a] mb-3">Account</p>
        <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(0,0,0,0.07)" }}>
          {SETTINGS.map((s, i) => (
            <button
              key={s}
              className="w-full flex items-center justify-between px-4 py-3.5 bg-white text-sm font-semibold text-[#1a1a2e] active:bg-[#f5f5f7] transition-colors"
              style={{ borderBottom: i < SETTINGS.length - 1 ? "1px solid rgba(0,0,0,0.06)" : "none" }}
            >
              {s}
              <ChevronRight size={16} color="#d1d1db" />
            </button>
          ))}
        </div>
      </div>

      <div className="px-5">
        <Link href="/" className="w-full block text-center py-3.5 rounded-2xl text-sm font-bold text-red-500" style={{ background: "#fef2f2", border: "1px solid #fecaca" }}>
          Sign Out
        </Link>
      </div>
    </div>
  );
}
