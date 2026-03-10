"use client";
import { useState } from "react";
import { ArrowLeft, ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";
import { config } from "@/lib/config";

const P = config.primaryColor;
const PL = config.primaryLight;

interface Item { id: string; title: string; desc: string; done: boolean; }
interface Section { id: string; icon: string; label: string; items: Item[]; }

const SECTIONS: Section[] = [
  {
    id: "financial", icon: "💳", label: "Financial Preparation",
    items: [
      { id: "f1", title: "Mortgage Pre-approval", desc: "Get an official letter from a lender stating how much they are willing to lend you.", done: true },
      { id: "f2", title: "Down Payment Savings", desc: "Ensure you have 3.5%–20% saved for your initial payment.", done: false },
      { id: "f3", title: "Credit Score Check", desc: "Review your credit report and resolve any discrepancies.", done: false },
    ],
  },
  {
    id: "market", icon: "🔍", label: "Market Research",
    items: [
      { id: "m1", title: "Research Neighborhoods", desc: "Compare school ratings, commute times, and local amenities.", done: false },
      { id: "m2", title: "Understand Market Trends", desc: "Know if it's a buyer's or seller's market in your target areas.", done: false },
    ],
  },
  {
    id: "team", icon: "👥", label: "Finding Your Team",
    items: [
      { id: "t1", title: "Choose Your Agent", desc: "Work with an agent who knows your target neighborhoods.", done: true },
      { id: "t2", title: "Select a Lender", desc: "Compare rates from at least 3 lenders before committing.", done: true },
      { id: "t3", title: "Find a Home Inspector", desc: "Line up a certified inspector before you make an offer.", done: false },
    ],
  },
  {
    id: "docs", icon: "📁", label: "Document Vault",
    items: [
      { id: "d1", title: "W2s Ready", desc: "Have your last 2 years of W2 forms organized and accessible.", done: false },
      { id: "d2", title: "Bank Statements", desc: "Gather 2–3 months of bank statements for all accounts.", done: false },
      { id: "d3", title: "Tax Returns", desc: "Last 2 years of federal tax returns — lenders will request these.", done: false },
      { id: "d4", title: "Photo ID Copy", desc: "Government-issued ID ready for lender and title company.", done: false },
      { id: "d5", title: "Proof of Insurance", desc: "Renter's insurance documentation if currently renting.", done: false },
    ],
  },
  {
    id: "offer", icon: "✍️", label: "Offer Prep",
    items: [
      { id: "o1", title: "Understand Contingencies", desc: "Know what inspection, financing, and appraisal contingencies mean for your offer.", done: false },
      { id: "o2", title: "Know Your Max Offer", desc: "Decide the highest you'd go on each home before emotions take over.", done: false },
      { id: "o3", title: "Escalation Clause Decision", desc: "Discuss with your agent whether to include an escalation clause.", done: false },
      { id: "o4", title: "Inspection Timeline Planned", desc: "Know your preferred inspector's availability — you'll have a tight window.", done: false },
    ],
  },
];

export default function ChecklistPage() {
  const [items, setItems] = useState<Record<string, boolean>>(() => {
    const m: Record<string, boolean> = {};
    SECTIONS.forEach(s => s.items.forEach(i => (m[i.id] = i.done)));
    return m;
  });
  const [expanded, setExpanded] = useState<string>("financial");

  const totalDone = Object.values(items).filter(Boolean).length;
  const totalItems = SECTIONS.flatMap(s => s.items).length;
  const pct = Math.round((totalDone / totalItems) * 100);

  const toggle = (id: string) => setItems(prev => ({ ...prev, [id]: !prev[id] }));
  const toggleSection = (id: string) => setExpanded(prev => prev === id ? "" : id);

  const milestone = pct >= 75 ? "Almost done!" : pct >= 50 ? "Halfway there!" : pct >= 25 ? "Good start!" : "Just getting started";

  return (
    <div className="min-h-full bg-white">

      {/* Header */}
      <div className="flex items-center gap-3 px-5 pt-12 pb-4">
        <Link href="/dashboard">
          <ArrowLeft size={22} color="#1a1a2e" strokeWidth={2} />
        </Link>
        <h1 className="text-lg font-extrabold text-[#1a1a2e]">Home Buying Readiness</h1>
      </div>

      {/* Progress */}
      <div className="px-5 mb-6">
        <p className="text-xs font-bold uppercase tracking-widest text-[#8e8e9a] mb-2">Your Progress</p>
        <div className="flex items-center gap-3 mb-3">
          <p className="text-3xl font-extrabold text-[#1a1a2e]">{pct}% Complete</p>
          <span
            className="text-xs font-bold px-3 py-1 rounded-full"
            style={{ background: PL, color: P }}
          >
            {milestone}
          </span>
        </div>
        <div className="h-2 bg-[#f5f5f7] rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{ width: `${pct}%`, background: P }}
          />
        </div>
        <p className="text-xs text-[#8e8e9a] mt-2">
          Complete {totalItems - totalDone} more task{totalItems - totalDone !== 1 ? "s" : ""} to reach the next milestone.
        </p>
      </div>

      {/* Sections */}
      <div className="px-5 flex flex-col gap-3 pb-6">
        {SECTIONS.map(section => {
          const doneCnt = section.items.filter(i => items[i.id]).length;
          const isOpen = expanded === section.id;
          return (
            <div key={section.id} className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(0,0,0,0.07)" }}>
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full flex items-center gap-3 p-4 bg-white"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
                  style={{ background: "#f5f5f7" }}
                >
                  {section.icon}
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm font-bold text-[#1a1a2e]">{section.label}</p>
                  <p className="text-xs text-[#8e8e9a]">{doneCnt} of {section.items.length} completed</p>
                </div>
                {isOpen
                  ? <ChevronUp size={18} color="#8e8e9a" />
                  : <ChevronDown size={18} color="#8e8e9a" />
                }
              </button>

              {isOpen && (
                <div className="border-t border-[rgba(0,0,0,0.06)]">
                  {section.items.map((item, i) => (
                    <div
                      key={item.id}
                      className="flex gap-3 p-4"
                      style={{ borderTop: i > 0 ? "1px solid rgba(0,0,0,0.05)" : "none" }}
                    >
                      <button
                        onClick={() => toggle(item.id)}
                        className="shrink-0 mt-0.5 w-5 h-5 rounded-md flex items-center justify-center transition-all active:scale-90"
                        style={{
                          background: items[item.id] ? P : "transparent",
                          border: items[item.id] ? "none" : "1.5px solid #d1d1db",
                        }}
                      >
                        {items[item.id] && (
                          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                            <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        )}
                      </button>
                      <div>
                        <p className="text-sm font-bold text-[#1a1a2e] mb-0.5">{item.title}</p>
                        <p className="text-xs text-[#8e8e9a] leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
