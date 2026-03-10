"use client";
import { useState } from "react";
import Link from "next/link";
import { Search, ChevronRight } from "lucide-react";
import { config } from "@/lib/config";

const P = config.primaryColor;
const PL = config.primaryLight;

const CLIENTS = [
  { id: "1", name: "Sarah Jenkins",  status: "Pre-Approved", readiness: 85, budget: "$850K",  lastActive: "2h ago",  areas: ["Bishop Arts", "Uptown"],    phase: "Property Tour" },
  { id: "2", name: "Michael Chen",   status: "Searching",    readiness: 45, budget: "$1.2M",  lastActive: "1d ago",  areas: ["Frisco", "Prosper"],        phase: "Pre-Approval" },
  { id: "3", name: "Aisha Thompson", status: "Onboarding",   readiness: 20, budget: "$475K",  lastActive: "3h ago",  areas: ["McKinney", "Allen"],        phase: "Initial Consult" },
  { id: "4", name: "James Kowalski", status: "Pre-Approved", readiness: 90, budget: "$650K",  lastActive: "30m ago", areas: ["Plano"],                    phase: "First Offer" },
  { id: "5", name: "Natalie Brooks", status: "Searching",    readiness: 60, budget: "$520K",  lastActive: "2d ago",  areas: ["Keller", "Southlake"],      phase: "Pre-Approval" },
];

const readinessColor = (n: number) =>
  n >= 75 ? "#16a34a" : n >= 50 ? P : "#d97706";

const statusColor = (s: string) => {
  if (s === "Pre-Approved") return { bg: "#f0fdf4", text: "#16a34a" };
  if (s === "Searching") return { bg: PL, text: P };
  return { bg: "#fafafa", text: "#8e8e93" };
};

export default function ClientsPage() {
  const [query, setQuery] = useState("");

  const filtered = CLIENTS.filter((c) =>
    c.name.toLowerCase().includes(query.toLowerCase()) ||
    c.areas.some((a) => a.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="min-h-full bg-surface">

      {/* Header */}
      <div className="px-5 pt-14 pb-4">
        <h1 className="text-3xl font-extrabold text-ink tracking-tight">Clients</h1>
        <p className="text-sm text-muted mt-0.5">{CLIENTS.length} active buyers</p>
      </div>

      {/* Search */}
      <div className="mx-5 mb-4">
        <div className="bg-card rounded-2xl flex items-center gap-3 px-4 py-3 shadow-sm border border-black/5">
          <Search size={16} color="#C7C7CC" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search clients or areas..."
            className="flex-1 text-sm font-medium text-ink bg-transparent outline-none placeholder:text-[#C7C7CC]"
          />
        </div>
      </div>

      {/* Stats strip */}
      <div className="mx-5 mb-5">
        <div className="bg-card rounded-2xl flex overflow-hidden shadow-sm border border-black/5">
          {[
            { label: "Pre-Approved", count: CLIENTS.filter((c) => c.status === "Pre-Approved").length },
            { label: "Searching",    count: CLIENTS.filter((c) => c.status === "Searching").length },
            { label: "Onboarding",   count: CLIENTS.filter((c) => c.status === "Onboarding").length },
          ].map((s, i) => (
            <div
              key={s.label}
              className="flex-1 py-3 text-center"
              style={{ borderRight: i < 2 ? "0.5px solid rgba(0,0,0,0.07)" : "none" }}
            >
              <p className="text-xl font-extrabold text-ink">{s.count}</p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Client list */}
      <div className="px-5 flex flex-col gap-3 pb-6">
        {filtered.map((c) => {
          const sc = statusColor(c.status);
          return (
            <Link key={c.id} href={`/agent/clients/${c.id}`}>
              <div className="bg-card rounded-2xl p-4 shadow-sm border border-black/5 active:scale-[0.98] transition-transform">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-extrabold text-white shrink-0"
                      style={{ background: `linear-gradient(135deg, ${P}, ${config.primaryDark})` }}
                    >
                      {c.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-ink">{c.name}</p>
                      <p className="text-xs text-muted">{c.budget} · {c.areas.slice(0, 2).join(", ")}</p>
                    </div>
                  </div>
                  <span
                    className="text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0"
                    style={{ background: sc.bg, color: sc.text }}
                  >
                    {c.status}
                  </span>
                </div>

                <div className="flex items-center gap-2 mb-1">
                  <div className="flex-1 h-1.5 bg-black/8 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${c.readiness}%`, background: readinessColor(c.readiness) }}
                    />
                  </div>
                  <span className="text-xs font-bold" style={{ color: readinessColor(c.readiness) }}>
                    {c.readiness}%
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted">{c.phase} · {c.lastActive}</p>
                  <ChevronRight size={14} color="#C7C7CC" />
                </div>
              </div>
            </Link>
          );
        })}

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted text-sm">No clients found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
