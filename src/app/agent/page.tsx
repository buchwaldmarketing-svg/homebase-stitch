"use client";
import Link from "next/link";
import { Bell, TrendingUp, TrendingDown } from "lucide-react";
import { config } from "@/lib/config";

const P = config.primaryColor;
const PL = config.primaryLight;

const METRICS = [
  { icon: "👥", label: "ACTIVE CLIENTS", value: "42", delta: "+5%", up: true  },
  { icon: "📥", label: "IMPORTS",        value: "128", delta: "-2%", up: false },
  { icon: "⚡", label: "READINESS",      value: "74%", delta: "+12%", up: true  },
];

const CLIENTS = [
  { id: "1", name: "Sarah Jenkins",  img: "https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=80&h=80&fit=crop&crop=face", status: "Pre-Approved", budget: "$850k",  readiness: 85 },
  { id: "2", name: "Michael Chen",   img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face", status: "Searching",    budget: "$1.2M",  readiness: 45 },
  { id: "3", name: "Aisha Thompson", img: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=80&h=80&fit=crop&crop=face", status: "Onboarding",   budget: "$475k",  readiness: 20 },
];

const ACTIVITY = [
  { id: "1", name: "Sarah Jenkins",  action: "favorited", target: "45 Oakwood Dr.",   time: "2 minutes ago",  color: P },
  { id: "2", name: "Michael Chen",   action: "imported",  target: "3 new listings",   time: "1 hour ago",     color: "#f59e0b" },
  { id: "3", name: "Emily Watson",   action: "moved to",  target: "Offer Pending",    time: "4 hours ago",    color: "#22c55e" },
];

const statusStyle = (s: string) =>
  s === "Pre-Approved"
    ? { bg: "#f0fdf4", text: "#16a34a" }
    : s === "Searching"
    ? { bg: PL, text: P }
    : { bg: "#f5f5f7", text: "#8e8e9a" };

export default function AgentDashboard() {
  return (
    <div className="min-h-full bg-white">

      {/* Top bar */}
      <div className="flex items-center justify-between px-5 pt-12 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg" style={{ background: PL }}>
            🏢
          </div>
          <div>
            <p className="text-sm font-bold text-[#1a1a2e] leading-none">Agent Portal</p>
            <p className="text-xs text-[#8e8e9a] mt-0.5">{config.agentName} · {config.brokerage}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "#f5f5f7" }}>
            <Bell size={18} color="#1a1a2e" strokeWidth={1.8} />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={config.agentPhoto}
            alt={config.agentName}
            className="w-9 h-9 rounded-full object-cover"
          />
        </div>
      </div>

      {/* Metric tiles */}
      <div className="px-5 grid grid-cols-3 gap-2 mb-7">
        {METRICS.map(m => (
          <div key={m.label} className="rounded-2xl p-3" style={{ background: "#f5f5f7" }}>
            <span className="text-xl">{m.icon}</span>
            <p className="text-xl font-extrabold text-[#1a1a2e] mt-1.5 leading-none">{m.value}</p>
            <p className="text-[9px] font-bold tracking-widest uppercase text-[#8e8e9a] mt-1 leading-tight">{m.label}</p>
            <div className={`flex items-center gap-0.5 mt-1 text-[11px] font-bold ${m.up ? "text-green-600" : "text-red-500"}`}>
              {m.up ? <TrendingUp size={10}/> : <TrendingDown size={10}/>}
              {m.delta}
            </div>
          </div>
        ))}
      </div>

      {/* Active Buyers */}
      <div className="px-5 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-extrabold text-[#1a1a2e]">Active Buyers</h2>
          <Link href="/agent/clients" className="text-sm font-bold" style={{ color: P }}>View All</Link>
        </div>
        <div className="flex flex-col gap-3">
          {CLIENTS.map(c => {
            const ss = statusStyle(c.status);
            return (
              <Link key={c.id} href={`/agent/clients/${c.id}`}>
                <div className="rounded-2xl p-4 active:scale-[0.98] transition-transform" style={{ border: "1px solid rgba(0,0,0,0.07)" }}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={c.img} alt={c.name} className="w-10 h-10 rounded-full object-cover" />
                      <div>
                        <p className="text-sm font-bold text-[#1a1a2e]">{c.name}</p>
                        <span
                          className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                          style={{ background: ss.bg, color: ss.text }}
                        >
                          {c.status}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] font-bold uppercase tracking-widest text-[#8e8e9a]">BUDGET</p>
                      <p className="text-sm font-extrabold" style={{ color: P }}>{c.budget}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#8e8e9a] shrink-0">Readiness Score</p>
                    <div className="flex-1 h-1.5 bg-[#f5f5f7] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${c.readiness}%`, background: P }}
                      />
                    </div>
                    <p className="text-xs font-bold shrink-0" style={{ color: P }}>{c.readiness}%</p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="px-5 pb-6">
        <h2 className="text-lg font-extrabold text-[#1a1a2e] mb-3">Recent Activity</h2>
        <div className="flex flex-col gap-3">
          {ACTIVITY.map((a, i) => (
            <div key={i} className="flex items-center gap-3 p-3.5 rounded-2xl" style={{ background: "#f5f5f7" }}>
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
                style={{ background: a.color }}
              >
                {a.name.charAt(0)}
              </div>
              <p className="text-sm text-[#1a1a2e] flex-1">
                <span className="font-bold">{a.name}</span>{" "}
                {a.action}{" "}
                <span className="font-bold" style={{ color: a.color }}>{a.target}</span>
              </p>
              <p className="text-[10px] text-[#8e8e9a] shrink-0">{a.time}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
