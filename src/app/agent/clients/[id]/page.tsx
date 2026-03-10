"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Phone, Mail, MapPin, CheckCircle, Circle, Lock, Star } from "lucide-react";
import { config } from "@/lib/config";

const P = config.primaryColor;
const PL = config.primaryLight;

const CLIENTS: Record<string, {
  name: string; status: string; readiness: number; budget: string;
  areas: string[]; timeline: string; preApproved: boolean; lender: string; approved: string;
  email: string; phone: string; phase: string; lastActive: string; beds: number;
  steps: { label: string; done: boolean; current?: boolean; date?: string }[];
  homes: { address: string; city: string; price: number; reaction: string; comment: string; img: string }[];
  notes: string;
}> = {
  "1": {
    name: "Sarah Jenkins", status: "Pre-Approved", readiness: 85, budget: "$850K",
    areas: ["Bishop Arts", "Uptown"], timeline: "3 months", preApproved: true,
    lender: "Chase", approved: "$850,000", email: "sarah@email.com", phone: "(214) 555-0847",
    phase: "Property Tour", lastActive: "2 hours ago", beds: 3,
    steps: [
      { label: "Initial Consultation", done: true, date: "Oct 12" },
      { label: "Mortgage Pre-Approval", done: true, date: "Oct 18" },
      { label: "Curated Property Tour", done: false, current: true },
      { label: "Make Your First Offer", done: false },
    ],
    homes: [
      { address: "4821 Elm Ridge Dr", city: "Frisco, TX", price: 485000, reaction: "Love it", comment: "Love the rooftop terrace", img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=200&h=140&fit=crop" },
      { address: "1102 Oakmont Blvd", city: "Prosper, TX", price: 625000, reaction: "Maybe", comment: "Worried about commute noise", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=200&h=140&fit=crop" },
    ],
    notes: "Very motivated buyer. Wants to close before the holidays. Prefers walkable neighborhoods.",
  },
  "2": {
    name: "Michael Chen", status: "Searching", readiness: 45, budget: "$1.2M",
    areas: ["Frisco", "Prosper"], timeline: "6 months", preApproved: false,
    lender: "", approved: "", email: "mchen@email.com", phone: "(972) 555-0214",
    phase: "Pre-Approval", lastActive: "1 day ago", beds: 4,
    steps: [
      { label: "Initial Consultation", done: true, date: "Oct 5" },
      { label: "Mortgage Pre-Approval", done: false, current: true },
      { label: "Curated Property Tour", done: false },
      { label: "Make Your First Offer", done: false },
    ],
    homes: [
      { address: "738 Pecan Valley Ln", city: "McKinney, TX", price: 372000, reaction: "Maybe", comment: "Not sure about the area", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=200&h=140&fit=crop" },
    ],
    notes: "Needs pre-approval first. Referred by the Johnsons.",
  },
};

const fmt = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

const readinessColor = (n: number) =>
  n >= 75 ? "#16a34a" : n >= 50 ? P : "#d97706";

const reactionStyle = (r: string) => {
  if (r === "Love it") return { bg: "#f0fdf4", text: "#16a34a" };
  if (r === "Maybe") return { bg: "#fffbeb", text: "#d97706" };
  return { bg: "#fef2f2", text: "#dc2626" };
};

export default function ClientDetailPage() {
  const { id } = useParams<{ id: string }>();
  const client = CLIENTS[id];

  if (!client) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-muted">Client not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-full bg-surface">

      {/* Header */}
      <div
        className="px-5 pt-12 pb-6"
        style={{ background: `linear-gradient(160deg, ${PL} 0%, #fff 100%)` }}
      >
        <Link
          href="/agent/clients"
          className="flex items-center gap-1.5 text-sm font-semibold mb-5"
          style={{ color: P }}
        >
          <ArrowLeft size={16} />
          All Clients
        </Link>

        <div className="flex items-start gap-4">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-extrabold text-white shrink-0"
            style={{ background: `linear-gradient(135deg, ${P}, ${config.primaryDark})` }}
          >
            {client.name.charAt(0)}
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-extrabold text-ink">{client.name}</h1>
            <p className="text-xs text-muted">{client.budget} · {client.areas.join(", ")}</p>
            <p className="text-xs text-muted mt-0.5">Last active {client.lastActive}</p>
          </div>
          <span
            className="text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0"
            style={{ background: PL, color: P }}
          >
            {client.status}
          </span>
        </div>

        {/* Readiness */}
        <div className="mt-4">
          <div className="flex items-center justify-between mb-1.5">
            <p className="text-xs font-bold uppercase tracking-widest text-muted">Readiness</p>
            <p className="text-xs font-bold" style={{ color: readinessColor(client.readiness) }}>
              {client.readiness}%
            </p>
          </div>
          <div className="h-2 bg-black/10 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{ width: `${client.readiness}%`, background: readinessColor(client.readiness) }}
            />
          </div>
        </div>
      </div>

      {/* Pre-approval */}
      {client.preApproved && (
        <div className="mx-5 mb-5 -mt-3">
          <div className="rounded-2xl p-4 flex items-center justify-between shadow-sm border" style={{ background: "#f0fdf4", borderColor: "#bbf7d0" }}>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-green-700 mb-0.5">Pre-Approved ✓</p>
              <p className="text-sm font-bold text-ink">{client.approved} via {client.lender}</p>
            </div>
            <span className="text-xl">🏦</span>
          </div>
        </div>
      )}

      {/* Journey steps */}
      <div className="mx-5 mb-5">
        <p className="text-xs font-bold uppercase tracking-widest text-muted mb-3">Journey</p>
        <div className="bg-card rounded-2xl overflow-hidden shadow-sm border border-black/5">
          {client.steps.map((step, i) => (
            <div
              key={step.label}
              className="flex items-center gap-3 px-4 py-3.5"
              style={{ borderBottom: i < client.steps.length - 1 ? "0.5px solid rgba(0,0,0,0.07)" : "none" }}
            >
              {step.done ? (
                <CheckCircle size={20} style={{ color: P }} fill={PL} />
              ) : step.current ? (
                <Circle size={20} style={{ color: P }} strokeWidth={2.5} />
              ) : (
                <Lock size={18} color="#C7C7CC" />
              )}
              <div className="flex-1">
                <p className="text-sm font-semibold" style={{ color: step.current || step.done ? "#1a1a1a" : "#C7C7CC" }}>
                  {step.label}
                </p>
                {step.done && step.date && <p className="text-xs text-muted">Completed {step.date}</p>}
                {step.current && <p className="text-xs font-semibold" style={{ color: P }}>In progress →</p>}
              </div>
              {step.current && (
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full" style={{ background: PL, color: P }}>Now</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Liked homes */}
      <div className="mx-5 mb-5">
        <p className="text-xs font-bold uppercase tracking-widest text-muted mb-3">Saved Homes</p>
        <div className="flex flex-col gap-3">
          {client.homes.map((h, i) => {
            const rs = reactionStyle(h.reaction);
            return (
              <div key={i} className="bg-card rounded-2xl overflow-hidden shadow-sm border border-black/5 flex">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={h.img} alt={h.address} className="w-24 h-24 object-cover shrink-0" />
                <div className="flex-1 p-3">
                  <p className="text-sm font-extrabold text-ink">{fmt(h.price)}</p>
                  <div className="flex items-center gap-1 text-[11px] text-muted mb-1.5">
                    <MapPin size={9} />
                    {h.address}
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: rs.bg, color: rs.text }}>
                    {h.reaction}
                  </span>
                  {h.comment && (
                    <p className="text-[11px] text-muted italic mt-1.5">"{h.comment}"</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Agent notes */}
      <div className="mx-5 mb-5">
        <p className="text-xs font-bold uppercase tracking-widest text-muted mb-3">Your Notes</p>
        <div className="bg-card rounded-2xl p-4 shadow-sm border border-black/5">
          <div className="flex items-start gap-2 mb-3">
            <Star size={13} style={{ color: P }} fill={P} className="mt-0.5 shrink-0" />
            <p className="text-sm text-[#48484A] leading-relaxed">{client.notes}</p>
          </div>
          <textarea
            placeholder="Add a note..."
            className="w-full text-sm text-ink bg-surface rounded-xl px-3 py-2.5 border border-black/6 outline-none resize-none min-h-16 placeholder:text-[#C7C7CC]"
          />
        </div>
      </div>

      {/* Contact */}
      <div className="mx-5 mb-6">
        <p className="text-xs font-bold uppercase tracking-widest text-muted mb-3">Contact</p>
        <div className="flex flex-col gap-2">
          <a
            href={`tel:${client.phone}`}
            className="flex items-center gap-3 py-3 px-4 rounded-xl text-sm font-semibold"
            style={{ background: PL, color: P }}
          >
            <Phone size={15} />
            {client.phone}
          </a>
          <a
            href={`mailto:${client.email}`}
            className="flex items-center gap-3 py-3 px-4 rounded-xl text-sm font-semibold bg-surface text-muted border border-black/6"
          >
            <Mail size={15} />
            {client.email}
          </a>
        </div>
      </div>
    </div>
  );
}
