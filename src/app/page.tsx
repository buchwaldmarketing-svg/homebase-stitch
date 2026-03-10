"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { config } from "@/lib/config";

const P = config.primaryColor;
const PL = config.primaryLight;

export default function LandingPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black">
      <div className="w-full max-w-[390px] min-h-screen flex flex-col bg-white">

        {/* Top */}
        <div className="flex items-center justify-between px-5 pt-12">
          <span className="text-xs font-bold uppercase tracking-widest" style={{ color: P }}>{config.brokerage}</span>
          <Link href="/agent" className="text-xs font-semibold text-[#8e8e9a]">Agent login →</Link>
        </div>

        {/* Hero */}
        <div className="flex-1 flex flex-col justify-center px-5 py-10">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-8" style={{ background: PL }}>🏡</div>
          <h1 className="text-5xl font-extrabold text-[#1a1a2e] tracking-tight leading-tight mb-4">{config.appName}</h1>
          <p className="text-lg text-[#8e8e9a] mb-2 font-medium">with {config.agentName}</p>
          <p className="text-sm text-[#8e8e9a] mb-10 leading-relaxed">{config.tagline}</p>
          <div className="flex flex-col gap-4 mb-10">
            {[
              { emoji: "🤝", text: `${config.agentFirstName} is your dedicated buying partner` },
              { emoji: "🗺️", text: `Explore ${config.city} neighborhoods` },
              { emoji: "✅", text: "Track your readiness step by step" },
              { emoji: "❤️", text: "Rate homes and share notes with your agent" },
            ].map(f => (
              <div key={f.text} className="flex items-center gap-3">
                <span className="text-xl w-8">{f.emoji}</span>
                <span className="text-sm font-semibold text-[#1a1a2e]">{f.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTAs */}
        <div className="px-5 pb-12 flex flex-col gap-3">
          <Link href="/onboarding" className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl text-white font-bold shadow-lg active:scale-95 transition-transform" style={{ background: P }}>
            Get Started <ArrowRight size={18}/>
          </Link>
          <Link href="/dashboard" className="w-full flex items-center justify-center py-4 rounded-2xl text-sm font-semibold text-[#8e8e9a]" style={{ background: "#f5f5f7" }}>
            I already have an account
          </Link>
        </div>
      </div>
    </div>
  );
}
