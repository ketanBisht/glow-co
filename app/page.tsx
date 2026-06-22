"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Sparkles, Clock, MapPin, Phone, Mail, Star,
  ArrowUpRight, ChevronRight, Check, Scissors, Droplets, Wind, Heart, LayoutDashboard,
} from "lucide-react";

/* ── Data ─────────────────────────────────────────────────────────────── */
const services = [
  { icon: <Scissors size={20} />, name: "Hair Studio",      price: "From ₹800",  desc: "Precision cuts, blowouts, balayage, keratin treatments & full colour corrections by certified stylists.", tags: ["Cut & Style","Colour","Keratin","Balayage"], bg: "#FAE8EF", accent: "#C97B9A" },
  { icon: <Droplets size={20} />, name: "Skin & Facial",    price: "From ₹1,200",desc: "Hydrafacials, chemical peels, gold facials & LED therapy curated to your skin type.",                     tags: ["HydraFacial","Peels","LED","Anti-Ageing"],   bg: "#FAF5E8", accent: "#C9A46E" },
  { icon: <Wind size={20} />,     name: "Spa & Wellness",   price: "From ₹1,800",desc: "Deep tissue massages, Balinese spa rituals, aromatherapy & body wraps for total relaxation.",            tags: ["Deep Tissue","Aromatherapy","Body Wrap","Foot Ritual"], bg: "#E8F5EF", accent: "#5E8C61" },
  { icon: <Heart size={20} />,    name: "Bridal Packages",  price: "From ₹8,000",desc: "End-to-end bridal prep — trial sessions, D-Day hair & makeup, and a dedicated stylist team.",           tags: ["Bridal Makeup","Hair Trial","Mehendi Prep","D-Day"], bg: "#EFE8FA", accent: "#7C3AED" },
  { icon: <Sparkles size={20} />, name: "Nail Artistry",    price: "From ₹600",  desc: "Gel extensions, nail art, ombre manicures & OPI pedicures. Nail art by trained technicians.",           tags: ["Gel Nails","Nail Art","Manicure","Pedicure"], bg: "#FAE8EF", accent: "#C97B9A" },
  { icon: <Droplets size={20} />, name: "Wax & Threading",  price: "From ₹150",  desc: "Full-body waxing, eyebrow shaping, threading & upper lip — quick, precise, comfortable.",                tags: ["Full Body","Eyebrows","Threading","Upper Lip"], bg: "#FAF5E8", accent: "#C9A46E" },
];

const TEAM = [
  { initials: "RS", name: "Riya Sharma",  role: "Senior Stylist",    specialty: "Balayage & Colour Correction", exp: "8yr", rating: 4.9, color: "#C97B9A", bg: "#FAE8EF" },
  { initials: "MP", name: "Meera Patel",  role: "Skin Specialist",   specialty: "HydraFacial & Anti-Ageing",    exp: "6yr", rating: 4.8, color: "#C9A46E", bg: "#FAF5E8" },
  { initials: "SK", name: "Sana Khan",    role: "Nail Artist",       specialty: "3D Gel Art & Extensions",      exp: "5yr", rating: 5.0, color: "#5E8C61", bg: "#E8F5EF" },
  { initials: "PV", name: "Pooja Verma",  role: "Spa Therapist",     specialty: "Balinese & Deep Tissue",       exp: "7yr", rating: 4.7, color: "#7C3AED", bg: "#EFE8FA" },
];

const LOYALTY = [
  { tier: "Bronze", spend: "₹0 – ₹4,999", perks: ["5% off all services", "Birthday treat", "Priority booking"], color: "#CD7F32", bg: "#FDF5EE", border: "rgba(205,127,50,0.2)" },
  { tier: "Silver", spend: "₹5,000 – ₹14,999", perks: ["10% off all services", "Free blowout on birthday", "Exclusive previews", "Free deep conditioning"], color: "#A8A9AD", bg: "#F5F5F7", border: "rgba(168,169,173,0.25)", featured: true },
  { tier: "Gold",   spend: "₹15,000+",           perks: ["15% off all services", "Free hair spa monthly", "Dedicated stylist", "Home visit available", "VIP events"], color: "#C9A46E", bg: "#FAF5E8", border: "rgba(201,164,110,0.25)" },
];

const GALLERY_IMGS = [
  "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&auto=format&fit=crop&q=70",
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&auto=format&fit=crop&q=70",
  "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=600&auto=format&fit=crop&q=70",
  "https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=600&auto=format&fit=crop&q=70",
  "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=600&auto=format&fit=crop&q=70",
  "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=600&auto=format&fit=crop&q=70",
];

const testimonials = [
  { name: "Shreya Agarwal",  role: "Bride — Dec 2023",    text: "The bridal package at Glow & Co. was beyond anything I expected. My hair and makeup lasted the entire 12-hour ceremony. I felt like royalty.", rating: 5 },
  { name: "Tanvi Mehra",     role: "Regular Client",       text: "I've been coming here for two years. The HydraFacial results are incredible and the whole experience feels like a retreat in the middle of the city.", rating: 5 },
  { name: "Pallavi Joshi",   role: "Brand Consultant",     text: "Best balayage in Mumbai, period. Riya understood exactly what I wanted and the colour looked natural and stunning. Already booked my next appointment.", rating: 5 },
];

/* ── Component ────────────────────────────────────────────────────────── */
export default function GlowCoPage() {
  const [form, setForm] = useState({ name: "", phone: "", service: "", date: "", time: "" });
  const [toast, setToast] = useState({ show: false, msg: "" });

  function showToast(msg: string) {
    setToast({ show: true, msg });
    setTimeout(() => setToast({ show: false, msg: "" }), 3500);
  }
  function handleBook(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.phone || !form.service || !form.date || !form.time) { showToast("Please fill in all fields ✦"); return; }
    showToast(`Booking confirmed! We'll call ${form.phone} to confirm ✨`);
    setForm({ name: "", phone: "", service: "", date: "", time: "" });
  }

  return (
    <div style={{ background: "var(--bg-outer)", color: "var(--text-primary)", fontFamily: "var(--font-body)", overflowX: "hidden" }}>

      {/* Toast */}
      {toast.show && (
        <div style={{ position: "fixed", bottom: "2rem", left: "50%", transform: "translateX(-50%)", background: "var(--noir)", color: "#fff", padding: "0.875rem 1.5rem", borderRadius: 999, fontSize: "0.875rem", fontWeight: 600, zIndex: 999, boxShadow: "0 8px 32px rgba(26,16,21,0.35)", whiteSpace: "nowrap" }}>
          {toast.msg}
        </div>
      )}

      {/* ── NAV ── */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(250,248,246,0.92)", backdropFilter: "blur(12px)", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 2rem", borderBottom: "1px solid var(--border)" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.625rem", textDecoration: "none" }}>
          <div style={{ width: 36, height: 36, background: "var(--noir)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Sparkles size={16} color="#C97B9A" />
          </div>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.2rem", color: "var(--noir)", letterSpacing: "-0.01em" }}>Glow & Co.</span>
        </Link>
        <div className="nav-links" style={{ display: "flex", gap: "2.5rem" }}>
          {["Services", "Team", "Book", "Contact"].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} style={{ color: "var(--text-secondary)", textDecoration: "none", fontSize: "0.85rem", fontWeight: 500, transition: "color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--noir)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--text-secondary)")}>{item}</a>
          ))}
        </div>
        <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <Link href="/dashboard" className="desktop-only" style={{ display: "flex", alignItems: "center", gap: "0.35rem", fontSize: "0.78rem", fontWeight: 600, padding: "0.4rem 0.875rem", border: "1px solid rgba(26,16,21,0.15)", borderRadius: 999, color: "var(--text-secondary)", textDecoration: "none", transition: "all 0.18s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = "var(--noir)"; (e.currentTarget as HTMLAnchorElement).style.color = "#fff"; (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--noir)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = ""; (e.currentTarget as HTMLAnchorElement).style.color = "var(--text-secondary)"; (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(26,16,21,0.15)"; }}>
            <LayoutDashboard size={13} /> Owner Panel
          </Link>
          <a href="#book" style={{ fontSize: "0.82rem", fontWeight: 700, padding: "0.5rem 1.125rem", background: "var(--rose)", color: "#fff", borderRadius: 999, textDecoration: "none" }}>Book Now</a>
        </div>
      </nav>

      {/* ── HERO — CENTERED LAYOUT (completely different from Jacked/Brewed) ── */}
      <section style={{ paddingTop: 64, background: "linear-gradient(160deg, #FAF8F6 0%, #FAE8EF 60%, #EFE8FA 100%)", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "5rem 2rem", textAlign: "center", width: "100%" }}>
          <div className="animate-fade-in">
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", background: "rgba(201,123,154,0.12)", border: "1px solid rgba(201,123,154,0.25)", borderRadius: 999, padding: "0.35rem 1rem", fontSize: "0.7rem", fontWeight: 700, color: "var(--rose-dark)", marginBottom: "2rem", letterSpacing: "0.08em" }}>
              ✦ &nbsp;Juhu&apos;s Premier Luxury Salon & Spa
            </div>

            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(3.5rem, 8vw, 7rem)", fontWeight: 700, lineHeight: 1.0, letterSpacing: "-0.02em", marginBottom: "1.5rem", color: "var(--noir)" }}>
              Your Most<br />
              <span style={{ color: "var(--rose)", fontStyle: "italic" }}>Beautiful</span><br />
              Self Awaits.
            </h1>

            <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", marginBottom: "2.5rem", maxWidth: 520, margin: "0 auto 2.5rem", lineHeight: 1.8 }}>
              Premium hair, skin & wellness treatments by certified specialists. Where expertise meets luxury, in the heart of Juhu.
            </p>

            <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "3.5rem" }}>
              <a href="#book" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", background: "var(--noir)", color: "#fff", fontWeight: 700, fontSize: "0.9rem", padding: "0.875rem 1.75rem", borderRadius: 999, textDecoration: "none" }}>
                Book Appointment <ArrowUpRight size={16} />
              </a>
              <a href="#services" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", background: "transparent", color: "var(--noir)", fontWeight: 600, fontSize: "0.9rem", padding: "0.875rem 1.75rem", borderRadius: 999, textDecoration: "none", border: "1.5px solid var(--border-strong)" }}>
                Our Services <ChevronRight size={16} />
              </a>
            </div>

            {/* Floating stat badges — unique to this site */}
            <div style={{ display: "flex", gap: "0.875rem", justifyContent: "center", flexWrap: "wrap" }}>
              {[
                { value: "8yr",   label: "In Business",   bg: "#FAE8EF", color: "#C97B9A" },
                { value: "3,500+",label: "Happy Clients", bg: "#FAF5E8", color: "#C9A46E" },
                { value: "18+",   label: "Specialists",   bg: "#EFE8FA", color: "#7C3AED" },
                { value: "4.9★",  label: "Google Rating", bg: "#E8F5EF", color: "#5E8C61" },
              ].map(s => (
                <div key={s.label} style={{ background: s.bg, border: "1px solid rgba(26,16,21,0.06)", borderRadius: 14, padding: "0.875rem 1.25rem", display: "flex", flex: "1 1 120px", flexDirection: "column", alignItems: "center" }}>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 700, color: s.color, lineHeight: 1 }}>{s.value}</div>
                  <div style={{ fontSize: "0.65rem", color: "var(--text-muted)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginTop: "0.25rem" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div style={{ background: "var(--noir)", overflow: "hidden", padding: "0.875rem 0" }}>
        <div style={{ display: "flex", gap: "3rem", animation: "marquee 30s linear infinite", whiteSpace: "nowrap" }}>
          {Array(3).fill(["HAIR STUDIO","SKIN CARE","BRIDAL PACKAGES","SPA & WELLNESS","NAIL ARTISTRY","PREMIUM PRODUCTS"]).flat().map((t, i) => (
            <span key={i} style={{ fontSize: "0.7rem", fontWeight: 700, color: "rgba(255,255,255,0.35)", textTransform: "uppercase", letterSpacing: "0.14em" }}>
              {t} <span style={{ color: "var(--rose)", marginLeft: "0.75rem" }}>✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── SERVICES ── */}
      <section id="services" style={{ background: "var(--bg-outer)", padding: "5.5rem 2rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <div style={{ fontSize: "0.68rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em", color: "var(--rose)", marginBottom: "0.75rem" }}>What We Offer</div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "var(--noir)" }}>Services curated for you</h2>
            <p style={{ color: "var(--text-secondary)", marginTop: "0.75rem", fontSize: "0.95rem", maxWidth: 480, margin: "0.75rem auto 0" }}>From quick touch-ups to full transformation days — every treatment is tailored, never rushed.</p>
          </div>
          <div className="services-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}>
            {services.map(svc => (
              <div key={svc.name} style={{ background: svc.bg, borderRadius: 18, padding: "1.75rem", transition: "transform 0.18s, box-shadow 0.18s", border: "1px solid rgba(26,16,21,0.05)" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "var(--shadow)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(255,255,255,0.8)", display: "flex", alignItems: "center", justifyContent: "center", color: svc.accent, marginBottom: "1rem" }}>{svc.icon}</div>
                <div style={{ fontWeight: 800, fontSize: "1rem", color: "var(--noir)", marginBottom: "0.25rem" }}>{svc.name}</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 700, color: svc.accent, marginBottom: "0.625rem" }}>{svc.price}</div>
                <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)", lineHeight: 1.65, marginBottom: "1rem" }}>{svc.desc}</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
                  {svc.tags.map(tag => (
                    <span key={tag} style={{ fontSize: "0.62rem", fontWeight: 700, padding: "0.2rem 0.5rem", borderRadius: 999, background: "rgba(255,255,255,0.7)", color: svc.accent, border: "1px solid rgba(255,255,255,0.5)" }}>{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MEET OUR TEAM ── (unique section) */}
      <section id="team" style={{ background: "var(--blush)", padding: "5.5rem 2rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <div style={{ fontSize: "0.68rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em", color: "var(--rose-dark)", marginBottom: "0.75rem" }}>The People Behind the Glow</div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "var(--noir)" }}>Meet Our Specialists</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem" }} className="testi-grid">
            {TEAM.map(member => (
              <div key={member.name} style={{ background: "#fff", border: "1px solid rgba(26,16,21,0.06)", borderRadius: 18, padding: "1.75rem", textAlign: "center", transition: "transform 0.18s, box-shadow 0.18s" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "var(--shadow-lg)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}>
                {/* Avatar */}
                <div style={{ width: 72, height: 72, borderRadius: "50%", background: member.bg, border: `3px solid ${member.color}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 700, color: member.color, margin: "0 auto 1rem" }}>
                  {member.initials}
                </div>
                <div style={{ fontWeight: 800, fontSize: "1rem", color: "var(--noir)", marginBottom: "0.15rem" }}>{member.name}</div>
                <div style={{ fontSize: "0.75rem", fontWeight: 700, color: member.color, marginBottom: "0.625rem" }}>{member.role}</div>
                <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)", lineHeight: 1.5, marginBottom: "0.875rem" }}>{member.specialty}</div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
                  <div style={{ display: "flex", gap: "0.15rem" }}>
                    {[1,2,3,4,5].map(s => <Star key={s} size={11} fill={member.color} color={member.color} />)}
                  </div>
                  <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-secondary)" }}>{member.rating}</span>
                  <span style={{ fontSize: "0.68rem", color: "var(--text-muted)" }}>· {member.exp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY GRID ── (unique section) */}
      <section style={{ background: "var(--bg-outer)", padding: "5.5rem 2rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div style={{ fontSize: "0.68rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em", color: "var(--rose)", marginBottom: "0.75rem" }}>Our Work</div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "var(--noir)" }}>Transformations that speak</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "200px 200px", gap: "1rem" }}>
            {GALLERY_IMGS.map((src, i) => (
              <div key={i} style={{ borderRadius: 16, overflow: "hidden", position: "relative", gridColumn: i === 0 ? "span 1" : "span 1" }}>
                <img src={src} alt={`Gallery ${i+1}`} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s" }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.06)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "")} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(26,16,21,0.35), transparent)" }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LOYALTY CLUB ── (unique section) */}
      <section style={{ background: "var(--noir)", padding: "5.5rem 2rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <div style={{ fontSize: "0.68rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em", color: "var(--rose)", marginBottom: "0.75rem" }}>Glow Rewards</div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "#fff" }}>Join the Loyalty Club</h2>
            <p style={{ color: "rgba(255,255,255,0.45)", marginTop: "0.75rem", fontSize: "0.95rem" }}>The more you glow, the more you earn. Rewards stack up automatically.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}>
            {LOYALTY.map(tier => (
              <div key={tier.tier} style={{
                background: tier.featured ? "#fff" : "rgba(255,255,255,0.04)",
                border: tier.featured ? `2px solid ${tier.color}` : `1px solid ${tier.border}`,
                borderRadius: 18, padding: "2rem",
                position: "relative", transform: tier.featured ? "scale(1.04)" : "none",
              }}>
                {tier.featured && (
                  <div style={{ position: "absolute", top: -13, left: "50%", transform: "translateX(-50%)", background: tier.color, color: "#fff", fontSize: "0.62rem", fontWeight: 800, padding: "0.2rem 0.875rem", borderRadius: 999, letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap" }}>
                    Most Popular
                  </div>
                )}
                <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>
                  {tier.tier === "Bronze" ? "🥉" : tier.tier === "Silver" ? "🥈" : "🥇"}
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 700, color: tier.featured ? "var(--noir)" : tier.color, marginBottom: "0.25rem" }}>{tier.tier}</div>
                <div style={{ fontSize: "0.75rem", fontWeight: 600, color: tier.featured ? "var(--text-muted)" : "rgba(255,255,255,0.4)", marginBottom: "1.5rem" }}>Annual spend: {tier.spend}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
                  {tier.perks.map(p => (
                    <div key={p} style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                      <Check size={13} color={tier.color} style={{ flexShrink: 0 }} />
                      <span style={{ fontSize: "0.82rem", color: tier.featured ? "var(--text-secondary)" : "rgba(255,255,255,0.6)", fontWeight: 500 }}>{p}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOOKING ── */}
      <section id="book" style={{ background: "var(--blush)", padding: "5.5rem 2rem" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div style={{ fontSize: "0.68rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em", color: "var(--rose-dark)", marginBottom: "0.75rem" }}>Online Booking</div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "var(--noir)" }}>Book your appointment</h2>
            <p style={{ color: "var(--text-secondary)", marginTop: "0.75rem", fontSize: "0.95rem" }}>We&apos;ll confirm within 30 minutes. Same-day slots available.</p>
          </div>
          <form onSubmit={handleBook} style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: 20, padding: "2rem", display: "grid", gap: "1.25rem", boxShadow: "var(--shadow)" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div>
                <label style={{ display: "block", fontSize: "0.68rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.375rem" }}>Full Name</label>
                <input type="text" placeholder="Priya Sharma" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                  style={{ width: "100%", background: "var(--bg-outer)", border: "1.5px solid var(--border)", borderRadius: 10, color: "var(--text-primary)", fontFamily: "var(--font-body)", fontSize: "0.9rem", padding: "0.65rem 0.875rem", outline: "none" }}
                  onFocus={e => (e.currentTarget.style.borderColor = "var(--rose)")}
                  onBlur={e => (e.currentTarget.style.borderColor = "var(--border)")} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "0.68rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.375rem" }}>Phone</label>
                <input type="tel" placeholder="+91 98XXX XXXXX" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                  style={{ width: "100%", background: "var(--bg-outer)", border: "1.5px solid var(--border)", borderRadius: 10, color: "var(--text-primary)", fontFamily: "var(--font-body)", fontSize: "0.9rem", padding: "0.65rem 0.875rem", outline: "none" }}
                  onFocus={e => (e.currentTarget.style.borderColor = "var(--rose)")}
                  onBlur={e => (e.currentTarget.style.borderColor = "var(--border)")} />
              </div>
            </div>
            <div>
              <label style={{ display: "block", fontSize: "0.68rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.375rem" }}>Service</label>
              <select value={form.service} onChange={e => setForm(p => ({ ...p, service: e.target.value }))}
                style={{ width: "100%", background: "var(--bg-outer)", border: "1.5px solid var(--border)", borderRadius: 10, color: "var(--text-primary)", fontFamily: "var(--font-body)", fontSize: "0.9rem", padding: "0.65rem 0.875rem", outline: "none", cursor: "pointer" }}>
                <option value="">Select a service</option>
                {services.map(s => <option key={s.name} value={s.name}>{s.name} — {s.price}</option>)}
              </select>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div>
                <label style={{ display: "block", fontSize: "0.68rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.375rem" }}>Date</label>
                <input type="date" value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))}
                  style={{ width: "100%", background: "var(--bg-outer)", border: "1.5px solid var(--border)", borderRadius: 10, color: "var(--text-primary)", fontFamily: "var(--font-body)", fontSize: "0.9rem", padding: "0.65rem 0.875rem", outline: "none" }}
                  onFocus={e => (e.currentTarget.style.borderColor = "var(--rose)")}
                  onBlur={e => (e.currentTarget.style.borderColor = "var(--border)")} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "0.68rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.375rem" }}>Preferred Time</label>
                <select value={form.time} onChange={e => setForm(p => ({ ...p, time: e.target.value }))}
                  style={{ width: "100%", background: "var(--bg-outer)", border: "1.5px solid var(--border)", borderRadius: 10, color: "var(--text-primary)", fontFamily: "var(--font-body)", fontSize: "0.9rem", padding: "0.65rem 0.875rem", outline: "none", cursor: "pointer" }}>
                  <option value="">Select time</option>
                  {["10:00 AM","11:00 AM","12:00 PM","1:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM","6:00 PM","7:00 PM"].map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>
            <button type="submit" style={{ width: "100%", background: "var(--noir)", color: "#fff", fontFamily: "var(--font-body)", fontWeight: 700, fontSize: "0.9rem", padding: "0.875rem", borderRadius: 999, border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
              Confirm Booking <Sparkles size={16} />
            </button>
          </form>
        </div>
      </section>

      {/* ── TESTIMONIALS — Magazine pull-quote style ── */}
      <section id="about" style={{ background: "var(--bg-outer)", padding: "5.5rem 2rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div style={{ fontSize: "0.68rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em", color: "var(--rose)", marginBottom: "0.75rem" }}>Client Love</div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "var(--noir)" }}>Real transformations. Real stories.</h2>
          </div>
          {/* Center testimonial — large magazine style */}
          <div style={{ background: "var(--noir)", borderRadius: 24, padding: "3rem", marginBottom: "1rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -30, left: -20, fontSize: "8rem", color: "rgba(201,123,154,0.08)", fontFamily: "serif", lineHeight: 1, pointerEvents: "none" }}>&ldquo;</div>
            <div style={{ display: "flex", justifyContent: "center", gap: "0.2rem", marginBottom: "1.25rem" }}>
              {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="var(--rose)" color="var(--rose)" />)}
            </div>
            <p style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)", fontWeight: 600, color: "#fff", lineHeight: 1.55, maxWidth: 680, margin: "0 auto 1.5rem", fontStyle: "italic" }}>
              &ldquo;{testimonials[0].text}&rdquo;
            </p>
            <div style={{ fontWeight: 700, color: "var(--rose)", fontSize: "0.875rem" }}>{testimonials[0].name}</div>
            <div style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.75rem", marginTop: "0.125rem" }}>{testimonials[0].role}</div>
          </div>
          {/* Two smaller cards */}
          <div className="testi-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            {testimonials.slice(1).map(t => (
              <div key={t.name} style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: 16, padding: "1.75rem" }}>
                <div style={{ display: "flex", gap: "0.2rem", marginBottom: "1rem" }}>
                  {Array.from({ length: t.rating }).map((_, j) => <Star key={j} size={13} fill="var(--rose-dark)" color="var(--rose-dark)" />)}
                </div>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.8, marginBottom: "1.25rem" }}>&ldquo;{t.text}&rdquo;</p>
                <div style={{ fontWeight: 800, color: "var(--noir)", fontSize: "0.875rem" }}>{t.name}</div>
                <div style={{ color: "var(--rose)", fontSize: "0.75rem", marginTop: "0.125rem" }}>{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ background: "var(--blush)", borderTop: "1px solid var(--border)", padding: "5.5rem 2rem" }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <div style={{ fontSize: "0.68rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em", color: "var(--rose-dark)", marginBottom: "0.75rem" }}>Visit Us</div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "var(--noir)" }}>Come say hello</h2>
          </div>
          <div style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: 16, padding: "2rem", display: "grid", gap: "1.25rem" }}>
            {[
              { icon: <MapPin size={16} />, label: "Address", value: "201, Gulmohar Road, Juhu, Mumbai — 400049" },
              { icon: <Phone size={16} />, label: "Phone", value: "+91 98201 56789" },
              { icon: <Mail size={16} />, label: "Email", value: "hello@glowandco.in" },
              { icon: <Clock size={16} />, label: "Hours", value: "Mon–Sat: 10:00 AM – 8:00 PM  ·  Sun: 11:00 AM – 6:00 PM" },
            ].map(item => (
              <div key={item.label} style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                <div style={{ width: 34, height: 34, borderRadius: 9, background: "var(--blush)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--rose)", flexShrink: 0 }}>{item.icon}</div>
                <div>
                  <div style={{ fontSize: "0.65rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.2rem" }}>{item.label}</div>
                  <div style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--text-primary)" }}>{item.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: "var(--noir)", padding: "2rem", textAlign: "center" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", marginBottom: "0.625rem" }}>
          <div style={{ width: 28, height: 28, background: "var(--rose)", borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Sparkles size={13} color="#fff" />
          </div>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.95rem", color: "#fff" }}>Glow & Co.</span>
        </div>
        <p style={{ color: "rgba(255,255,255,0.25)", fontSize: "0.72rem" }}>© 2024 Glow & Co. Luxury Salon & Spa. Juhu, Mumbai.</p>
        <div style={{ marginTop: "1rem", display: "flex", gap: "1.5rem", justifyContent: "center", flexWrap: "wrap" }}>
          {[{ href: "#services", label: "Services" }, { href: "#team", label: "Our Team" }, { href: "#book", label: "Book" }, { href: "/dashboard", label: "Owner Dashboard" }].map(l => (
            <a key={l.href} href={l.href} style={{ color: "rgba(255,255,255,0.35)", textDecoration: "none", fontSize: "0.78rem", transition: "color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.35)")}>{l.label}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}
