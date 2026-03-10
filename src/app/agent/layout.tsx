"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, Settings } from "lucide-react";
import { config } from "@/lib/config";

const P = config.primaryColor;

const NAV = [
  { href: "/agent",         label: "Dashboard", Icon: LayoutDashboard },
  { href: "/agent/clients", label: "Clients",   Icon: Users },
  { href: "/agent/settings",label: "Settings",  Icon: Settings },
];

export default function AgentLayout({ children }: { children: React.ReactNode }) {
  const path = usePathname();

  return (
    <div className="flex min-h-screen items-center justify-center bg-black">
      <div className="w-full max-w-[430px] min-h-screen flex flex-col bg-surface relative">
        <main className="flex-1 overflow-y-auto no-scrollbar pb-24">
          {children}
        </main>

        <nav
          className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-50"
          style={{
            background: "rgba(248,245,248,0.94)",
            backdropFilter: "blur(40px)",
            WebkitBackdropFilter: "blur(40px)",
            borderTop: "0.5px solid rgba(0,0,0,0.09)",
          }}
        >
          <div className="flex pb-safe">
            {NAV.map(({ href, label, Icon }) => {
              const active = path === href || (href !== "/agent" && path.startsWith(href));
              return (
                <Link
                  key={href}
                  href={href}
                  className="flex-1 flex flex-col items-center justify-center py-2.5 gap-1 transition-opacity active:opacity-60"
                >
                  <Icon
                    size={22}
                    strokeWidth={active ? 2.2 : 1.6}
                    color={active ? P : "#8e8e93"}
                  />
                  <span
                    className="text-[10px] font-semibold tracking-wide"
                    style={{ color: active ? P : "#8e8e93" }}
                  >
                    {label}
                  </span>
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
