"use client";

import { useState } from "react";
import { TrendingUp, Users, CalendarCheck, Sparkles, Clock, Plus, ChevronRight, Star } from "lucide-react";

/* ── Mock Data ─────────────────────────────────────────────────────────── */
type AptStatus = "in-progress" | "confirmed" | "pending" | "done";
interface Appointment { id: number; client: string; service: string; stylist: string; time: string; duration: number; status: AptStatus; color: string; }

const APPOINTMENTS: Appointment[] = [
  { id: 1, client: "Shreya Kapoor",  service: "Balayage & Toning",  stylist: "Riya S.",  time: "10:00 AM", duration: 120, status: "done",        color: "#C97B9A" },
  { id: 2, client: "Tanvi Mehta",    service: "HydraFacial",         stylist: "Meera P.", time: "11:30 AM", duration: 60,  status: "in-progress",  color: "#C9A46E" },
  { id: 3, client: "Pallavi Joshi",  service: "Gel Nail Art",        stylist: "Sana K.",  time: "12:00 PM", duration: 45,  status: "confirmed",    color: "#5E8C61" },
  { id: 4, client: "Ananya Rao",     service: "Bridal Trial",        stylist: "Riya S.",  time: "2:00 PM",  duration: 120, status: "confirmed",    color: "#C97B9A" },
  { id: 5, client: "Divya Nair",     service: "Deep Tissue Massage", stylist: "Pooja V.", time: "3:30 PM",  duration: 60,  status: "pending",      color: "#7C3AED" },
  { id: 6, client: "Sneha Kulkarni", service: "Keratin Treatment",   stylist: "Riya S.",  time: "5:00 PM",  duration: 90,  status: "confirmed",    color: "#C97B9A" },
];

const STAFF = [
  { initials: "RS", name: "Riya Sharma",  role: "Sr. Stylist",    rating: 4.9, today: 4, color: "#C97B9A" },
  { initials: "MP", name: "Meera Patel",  role: "Skin Specialist", rating: 4.8, today: 3, color: "#C9A46E" },
  { initials: "SK", name: "Sana Khan",    role: "Nail Artist",     rating: 5.0, today: 3, color: "#5E8C61" },
  { initials: "PV", name: "Pooja Verma",  role: "Spa Therapist",   rating: 4.7, today: 2, color: "#7C3AED" },
];

const WEEK  = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const REV   = [8200, 11500, 7400, 13200, 9800, 14200, 6100];
const maxR  = Math.max(...REV);

const ASC: Record<AptStatus, { bg: string; color: string; label: string }> = {
  "in-progress": { bg: "#FEF3C7", color: "#D97706", label: "In Progress" },
  confirmed:     { bg: "#EDE9FF", color: "#7C3AED", label: "Upcoming"    },
  pending:       { bg: "#FEE2E2", color: "#DC2626", label: "Pending"     },
  done:          { bg: "#D1FAE5", color: "#059669", label: "Done"        },
};

/* ── Component ─────────────────────────────────────────────────────────── */
export default function GlowDashboard() {
  const [apts, setApts] = useState<Appointment[]>(APPOINTMENTS);
  const [activeService, setActiveService] = useState<string | null>(null);

  const today = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
  const inProgress = apts.filter(a => a.status === "in-progress").length;
  const upcoming   = apts.filter(a => a.status === "confirmed").length;

  return (
    <div style={{ minHeight: "100vh", background: "#FAF8F6", fontFamily: "Inter, sans-serif" }}>

      {/* ── Header ── */}
      <div style={{
        position: "sticky", top: 0, zIndex: 30, background: "#fff",
        borderBottom: "1px solid rgba(26,16,21,0.08)", padding: "1rem 2rem",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div>
          <div style={{ fontWeight: 900, fontSize: "1.2rem", color: "#1A1015" }}>Good Morning, Priya ✨</div>
          <div style={{ fontSize: "0.75rem", color: "#A8919E", marginTop: "0.1rem" }}>{today} · {apts.length} appointments scheduled</div>
        </div>
        <div style={{ display: "flex", gap: "0.625rem", alignItems: "center" }}>
          <button style={{
            display: "flex", alignItems: "center", gap: "0.35rem",
            padding: "0.45rem 0.875rem", borderRadius: 999,
            border: "1px solid rgba(26,16,21,0.1)", background: "#fff",
            color: "#6B5E66", fontSize: "0.78rem", fontWeight: 600, cursor: "pointer",
            fontFamily: "Inter, sans-serif",
          }}>
            <CalendarCheck size={13} /> Schedule
          </button>
          <button style={{
            display: "flex", alignItems: "center", gap: "0.35rem",
            padding: "0.45rem 0.875rem", borderRadius: 999, border: "none",
            background: "#C97B9A", color: "#fff",
            fontSize: "0.78rem", fontWeight: 700, cursor: "pointer",
            fontFamily: "Inter, sans-serif",
          }}>
            <Plus size={13} /> New Booking
          </button>
          <div style={{ width: 34, height: 34, borderRadius: "50%", background: "#FAE8EF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "0.72rem", color: "#C97B9A" }}>PJ</div>
        </div>
      </div>

      <div style={{ padding: "1.75rem 2rem" }}>

        {/* ── Stats ── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem", marginBottom: "1.75rem" }}>
          {[
            { label: "Today's Appointments", value: apts.length,     sub: `${inProgress} in-progress`, icon: <CalendarCheck size={17} />, bg: "#FAE8EF", accent: "#C97B9A" },
            { label: "Revenue Today",         value: "₹14,200",       sub: "+18% vs yesterday",         icon: <TrendingUp size={17} />,    bg: "#FAF5E8", accent: "#C9A46E" },
            { label: "Active Clients",         value: "342",           sub: "28 new this month",         icon: <Users size={17} />,         bg: "#EFE8FA", accent: "#7C3AED" },
            { label: "Avg Rating",             value: "4.9★",          sub: "200+ reviews",              icon: <Star size={17} />,          bg: "#E8F5EF", accent: "#5E8C61" },
          ].map(s => (
            <div key={s.label} style={{ background: s.bg, borderRadius: 14, padding: "1.125rem 1.25rem", display: "flex", gap: "0.875rem", alignItems: "flex-start" }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(255,255,255,0.75)", display: "flex", alignItems: "center", justifyContent: "center", color: s.accent, flexShrink: 0 }}>
                {s.icon}
              </div>
              <div>
                <div style={{ fontSize: "1.5rem", fontWeight: 900, color: "#1A1015", lineHeight: 1, fontFamily: "'Cormorant Garamond', Georgia, serif" }}>{s.value}</div>
                <div style={{ fontSize: "0.65rem", color: "#6B5E66", fontWeight: 700, marginTop: "0.2rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>{s.label}</div>
                <div style={{ fontSize: "0.68rem", color: s.accent, marginTop: "0.15rem", fontWeight: 600 }}>{s.sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Two columns ── */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "1.5rem", alignItems: "start" }}>

          {/* Appointment Timeline */}
          <div style={{ background: "#fff", border: "1px solid rgba(26,16,21,0.08)", borderRadius: 16, overflow: "hidden" }}>
            <div style={{ padding: "1.125rem 1.5rem", borderBottom: "1px solid rgba(26,16,21,0.07)" }}>
              <div style={{ fontWeight: 800, fontSize: "0.95rem", color: "#1A1015" }}>Today&apos;s Schedule</div>
              <div style={{ fontSize: "0.72rem", color: "#A8919E", marginTop: "0.15rem" }}>Click an appointment to manage</div>
            </div>
            <div style={{ padding: "1.25rem 1.5rem", display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              {apts.map(apt => {
                const sc = ASC[apt.status];
                const isActive = activeService === String(apt.id);
                return (
                  <div key={apt.id} onClick={() => setActiveService(isActive ? null : String(apt.id))} style={{
                    display: "flex", gap: "1rem", alignItems: "flex-start",
                    padding: "0.875rem 1rem", borderRadius: 12, cursor: "pointer",
                    background: isActive ? "#FAF8F6" : "transparent",
                    border: isActive ? "1px solid rgba(201,123,154,0.3)" : "1px solid transparent",
                    transition: "all 0.15s",
                  }}>
                    {/* Time */}
                    <div style={{ width: 68, flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                      <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "#1A1015" }}>{apt.time}</div>
                      <div style={{ fontSize: "0.65rem", color: "#A8919E" }}>{apt.duration}min</div>
                    </div>
                    {/* Color bar */}
                    <div style={{ width: 4, borderRadius: 99, background: apt.color, alignSelf: "stretch", flexShrink: 0 }} />
                    {/* Content */}
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.2rem" }}>
                        <div style={{ fontWeight: 700, fontSize: "0.875rem", color: "#1A1015" }}>{apt.client}</div>
                        <span style={{ display: "inline-flex", padding: "0.15rem 0.55rem", borderRadius: 999, background: sc.bg, color: sc.color, fontSize: "0.62rem", fontWeight: 700 }}>{sc.label}</span>
                      </div>
                      <div style={{ fontSize: "0.77rem", color: "#6B5E66" }}>{apt.service}</div>
                      <div style={{ fontSize: "0.7rem", color: "#A8919E", marginTop: "0.15rem", display: "flex", alignItems: "center", gap: "0.25rem" }}>
                        <Sparkles size={10} color={apt.color} /> {apt.stylist}
                      </div>
                      {isActive && (
                        <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.75rem" }}>
                          <button style={{ padding: "0.3rem 0.75rem", borderRadius: 999, border: "none", background: "#EDE9FF", color: "#7C3AED", fontSize: "0.7rem", fontWeight: 700, cursor: "pointer", fontFamily: "Inter, sans-serif" }}>Reschedule</button>
                          <button onClick={e => { e.stopPropagation(); setApts(p => p.map(a => a.id === apt.id ? {...a, status: "done"} : a)); }} style={{ padding: "0.3rem 0.75rem", borderRadius: 999, border: "none", background: "#D1FAE5", color: "#059669", fontSize: "0.7rem", fontWeight: 700, cursor: "pointer", fontFamily: "Inter, sans-serif" }}>Mark Done</button>
                          <button style={{ padding: "0.3rem 0.75rem", borderRadius: 999, border: "none", background: "#FEE2E2", color: "#DC2626", fontSize: "0.7rem", fontWeight: 700, cursor: "pointer", fontFamily: "Inter, sans-serif" }}>Cancel</button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right column */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>

            {/* Revenue chart */}
            <div style={{ background: "#fff", border: "1px solid rgba(26,16,21,0.08)", borderRadius: 16, padding: "1.25rem" }}>
              <div style={{ fontWeight: 800, fontSize: "0.9rem", color: "#1A1015" }}>Weekly Revenue</div>
              <div style={{ fontSize: "1.65rem", fontWeight: 900, color: "#1A1015", fontFamily: "'Cormorant Garamond', Georgia, serif", marginTop: "0.25rem" }}>₹70,400</div>
              <div style={{ fontSize: "0.68rem", color: "#059669", fontWeight: 700, marginBottom: "1.125rem" }}>↑ 18% vs last week</div>
              <div style={{ display: "flex", gap: "0.35rem", alignItems: "flex-end", height: 75 }}>
                {REV.map((v, i) => {
                  const h = Math.round((v / maxR) * 62);
                  const isToday = i === 5;
                  return (
                    <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "0.3rem" }}>
                      <div style={{ width: "100%", height: h, borderRadius: "4px 4px 0 0", background: isToday ? "#C97B9A" : "#FAE8EF" }} />
                      <span style={{ fontSize: "0.56rem", color: isToday ? "#C97B9A" : "#A8919E", fontWeight: isToday ? 800 : 500 }}>{WEEK[i]}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Staff cards */}
            <div style={{ background: "#fff", border: "1px solid rgba(26,16,21,0.08)", borderRadius: 16, padding: "1.25rem" }}>
              <div style={{ fontWeight: 800, fontSize: "0.9rem", color: "#1A1015", marginBottom: "0.875rem" }}>Team Today</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
                {STAFF.map(s => (
                  <div key={s.name} style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.625rem 0.75rem", borderRadius: 10, background: "#FAF8F6" }}>
                    <div style={{ width: 32, height: 32, borderRadius: "50%", background: s.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.65rem", fontWeight: 800, color: "#fff", flexShrink: 0 }}>{s.initials}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: "0.82rem", color: "#1A1015" }}>{s.name}</div>
                      <div style={{ fontSize: "0.68rem", color: "#A8919E" }}>{s.role}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "#1A1015" }}>{s.today} apts</div>
                      <div style={{ fontSize: "0.65rem", color: "#C9A46E", fontWeight: 700 }}>{s.rating}★</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick actions */}
            <div style={{ background: "#1A1015", borderRadius: 16, padding: "1.25rem" }}>
              <div style={{ fontWeight: 800, fontSize: "0.9rem", color: "#fff", marginBottom: "0.875rem" }}>Quick Actions</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {["Add New Client", "Manage Services", "Staff Schedule", "View Reports"].map(a => (
                  <button key={a} style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    padding: "0.6rem 0.875rem", borderRadius: 10, border: "none", width: "100%",
                    background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.65)",
                    fontSize: "0.78rem", fontWeight: 600, cursor: "pointer",
                    fontFamily: "Inter, sans-serif", transition: "background 0.15s",
                  }}
                    onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.11)")}
                    onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.06)")}>
                    {a} <span style={{ color: "#C97B9A" }}>→</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
