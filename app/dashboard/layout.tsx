"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sparkles, LayoutDashboard, CalendarClock,
  Users, UserCircle, Scissors, Settings, ArrowLeft,
} from "lucide-react";

const NAV = [
  { href: "/dashboard",            label: "Overview",     icon: LayoutDashboard },
  { href: "/dashboard/appointments",label: "Appointments", icon: CalendarClock   },
  { href: "/dashboard/staff",      label: "Staff",        icon: Users           },
  { href: "/dashboard/clients",    label: "Clients",      icon: UserCircle      },
  { href: "/dashboard/services",   label: "Services",     icon: Scissors        },
  { href: "/dashboard/settings",   label: "Settings",     icon: Settings        },
];

export default function GlowDashboardLayout({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#FAF8F6", fontFamily: "Inter, sans-serif" }}>
      {/* ── Sidebar ── */}
      <aside style={{
        position: "fixed", inset: "0 auto 0 0", width: 228,
        background: "#1A1015", display: "flex", flexDirection: "column", zIndex: 40,
      }}>
        {/* Brand */}
        <div style={{ padding: "1.25rem 1.25rem 1rem", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
            <div style={{ width: 34, height: 34, background: "#C97B9A", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Sparkles size={15} color="#fff" />
            </div>
            <div>
              <div style={{ fontSize: "0.9rem", fontWeight: 700, color: "#fff", fontFamily: "'Cormorant Garamond', Georgia, serif", letterSpacing: "-0.01em" }}>Glow & Co.</div>
              <div style={{ fontSize: "0.58rem", fontWeight: 700, color: "#C97B9A", textTransform: "uppercase", letterSpacing: "0.1em", marginTop: "0.1rem" }}>Owner Dashboard</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "1rem 0.75rem", display: "flex", flexDirection: "column", gap: "0.125rem" }}>
          <p style={{ fontSize: "0.58rem", fontWeight: 700, color: "rgba(255,255,255,0.2)", textTransform: "uppercase", letterSpacing: "0.14em", padding: "0 0.5rem", marginBottom: "0.5rem" }}>MANAGE</p>
          {NAV.map(({ href, label, icon: Icon }) => {
            const active = path === href;
            return (
              <Link key={href} href={href} style={{
                display: "flex", alignItems: "center", gap: "0.75rem",
                padding: "0.6rem 0.875rem", borderRadius: 10, textDecoration: "none",
                fontSize: "0.83rem", fontWeight: active ? 700 : 500,
                color: active ? "#C97B9A" : "rgba(255,255,255,0.42)",
                background: active ? "rgba(201,123,154,0.15)" : "transparent",
                transition: "all 0.15s",
              }}>
                <Icon size={16} />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Staff Online */}
        <div style={{ padding: "0.875rem 1.25rem", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ fontSize: "0.62rem", fontWeight: 700, color: "rgba(255,255,255,0.2)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.625rem" }}>Online Today</div>
          {[
            { initials: "RS", name: "Riya S.",  color: "#C97B9A" },
            { initials: "MP", name: "Meera P.", color: "#C9A46E" },
            { initials: "SK", name: "Sana K.",  color: "#5E8C61" },
            { initials: "PV", name: "Pooja V.", color: "#7C3AED" },
          ].map(s => (
            <div key={s.name} style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.375rem" }}>
              <div style={{ width: 22, height: 22, borderRadius: "50%", background: s.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.52rem", fontWeight: 800, color: "#fff" }}>{s.initials}</div>
              <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.45)", fontWeight: 500 }}>{s.name}</span>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#10B981", marginLeft: "auto" }} />
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div style={{ padding: "0.75rem", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <Link href="/" style={{
            display: "flex", alignItems: "center", gap: "0.625rem",
            padding: "0.6rem 0.875rem", borderRadius: 10, textDecoration: "none",
            fontSize: "0.8rem", color: "rgba(255,255,255,0.3)", fontWeight: 500,
          }}>
            <ArrowLeft size={15} /> Back to Site
          </Link>
        </div>
      </aside>

      <main style={{ marginLeft: 228, flex: 1 }}>{children}</main>
    </div>
  );
}
