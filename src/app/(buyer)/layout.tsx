"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Heart, CheckCircle, User } from "lucide-react";
import { config } from "@/lib/config";

const P = config.primaryColor;

const NAV = [
  { href: "/dashboard", label: "Home",      Icon: Home },
  { href: "/homes",     label: "Saved",     Icon: Heart },
  { href: "/checklist", label: "Readiness", Icon: CheckCircle },
  { href: "/profile",   label: "Profile",   Icon: User },
];

export default function BuyerLayout({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return (
    <div className="flex min-h-screen items-center justify-center bg-black">
      <div className="w-full max-w-[390px] min-h-screen flex flex-col bg-white relative">
        <main className="flex-1 overflow-y-auto no-scrollbar pb-20">{children}</main>
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] z-50 bg-white border-t border-black/8">
          <div className="flex">
            {NAV.map(({ href, label, Icon }) => {
              const active = path === href;
              return (
                <Link key={href} href={href} className="flex-1 flex flex-col items-center py-2 gap-0.5 active:opacity-60">
                  <Icon size={22} strokeWidth={active ? 2 : 1.6} color={active ? P : "#8e8e9a"} />
                  <span className="text-[10px] font-semibold" style={{ color: active ? P : "#8e8e9a" }}>{label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
