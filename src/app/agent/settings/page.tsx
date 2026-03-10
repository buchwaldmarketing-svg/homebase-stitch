"use client";
import { config } from "@/lib/config";

const P = config.primaryColor;

export default function AgentSettingsPage() {
  return (
    <div className="min-h-full bg-surface px-5 pt-14">
      <h1 className="text-3xl font-extrabold text-ink tracking-tight mb-1">Settings</h1>
      <p className="text-sm text-muted mb-6">Manage your HomeBase account.</p>
      <div className="bg-card rounded-2xl overflow-hidden shadow-sm border border-black/5">
        {["Edit Profile", "Branding", "Notification Preferences", "Privacy & Data"].map((item, i, arr) => (
          <button
            key={item}
            className="w-full flex items-center justify-between px-4 py-3.5 text-sm font-semibold text-ink active:bg-surface transition-colors"
            style={{ borderBottom: i < arr.length - 1 ? "0.5px solid rgba(0,0,0,0.07)" : "none" }}
          >
            {item}
            <span style={{ color: P }}>→</span>
          </button>
        ))}
      </div>
    </div>
  );
}
