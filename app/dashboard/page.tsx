"use client";

import { useState } from "react";
import Link from "next/link";
import AuthGate from "@/components/AuthGate";
import Modal from "@/components/Modal";

export default function DashboardPage() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      {/* Auth Gate */}
      <AuthGate message="Sign in to access your EmPATH Community dashboard, CME credits, and membership details." />

      <div className="page-header">
        <div
          className="mx-auto max-w-[var(--max-width)] px-6 flex justify-between items-end flex-wrap gap-4"
        >
          <div>
            <span className="section-label">Member Dashboard</span>
            <h1 style={{ fontSize: "1.75rem" }}>Welcome back, Dr. Smith</h1>
            <p className="text-[color:var(--color-text-muted)] mb-0">
              Organization Member — Memorial Health System
            </p>
          </div>
          <div className="flex gap-2.5">
            <a href="#" className="btn btn-outline btn-sm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
              </svg>
              Settings
            </a>
          </div>
        </div>
      </div>

      <section className="section" style={{ paddingTop: 32 }}>
        <div className="mx-auto max-w-[var(--max-width)] px-6">
          {/* Stats Row */}
          <div className="stat-row">
            <div className="stat-card">
              <div className="stat-label">Membership</div>
              <div className="stat-value" style={{ fontSize: "1.3rem", color: "var(--color-success)" }}>Active</div>
              <div className="stat-detail">Organization — Renews Jan 15, 2027</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Team Seats</div>
              <div className="stat-value">7 / 10</div>
              <div className="stat-detail">3 available seats</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">CME/CE Credits</div>
              <div className="stat-value">14.5</div>
              <div className="stat-detail">Earned this year</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Summit Discount</div>
              <div className="stat-value" style={{ fontSize: "1.5rem", color: "var(--color-secondary)" }}>25%</div>
              <div className="stat-detail">Code: MEMBER25</div>
            </div>
          </div>

          {/* Main Dashboard Grid */}
          <div className="dashboard-grid">
            <div>
              {/* Upcoming Events */}
              <div className="dash-card mb-6">
                <div className="dash-card-header">
                  <h3>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ verticalAlign: -3, marginRight: 6 }}>
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <path d="M16 2v4M8 2v4M3 10h18" />
                    </svg>
                    Upcoming Events
                  </h3>
                  <Link href="/events" className="text-xs font-semibold">View All</Link>
                </div>
                <div className="dash-card-body">
                  <div className="event-item">
                    <div className="event-date-badge">
                      <span className="text-[0.65rem] font-bold uppercase text-[color:var(--color-primary)] tracking-wide">Jul</span>
                      <span className="text-xl font-extrabold text-[color:var(--color-primary-dark)] leading-none">17</span>
                    </div>
                    <div>
                      <h4 className="font-sans font-semibold text-[0.95rem] mb-0.5">Beyond the Screening Tool: CAMS-BI and Modern Suicide Risk Assessment</h4>
                      <p className="text-xs text-[color:var(--color-text-muted)] mb-0">1:00 PM ET — Virtual — 90 min — 1.5 CME/CE</p>
                      <span className="event-tag tag-education">Workshop</span>
                    </div>
                  </div>
                  <div className="event-item">
                    <div className="event-date-badge">
                      <span className="text-[0.65rem] font-bold uppercase text-[color:var(--color-primary)] tracking-wide">Aug</span>
                      <span className="text-xl font-extrabold text-[color:var(--color-primary-dark)] leading-none">20</span>
                    </div>
                    <div>
                      <h4 className="font-sans font-semibold text-[0.95rem] mb-0.5">From Call to Calm: 988, the Crisis Continuum, and the Role of EmPATH</h4>
                      <p className="text-xs text-[color:var(--color-text-muted)] mb-0">1:00 PM ET — Virtual — 60 min — 1.0 CME/CE</p>
                      <span className="event-tag tag-webinar">Webinar</span>
                    </div>
                  </div>
                  <div className="event-item">
                    <div className="event-date-badge">
                      <span className="text-[0.65rem] font-bold uppercase text-[color:var(--color-primary)] tracking-wide">Sep</span>
                      <span className="text-xl font-extrabold text-[color:var(--color-primary-dark)] leading-none">17</span>
                    </div>
                    <div>
                      <h4 className="font-sans font-semibold text-[0.95rem] mb-0.5">Show Me the Numbers: The Data That Proves EmPATH Value</h4>
                      <p className="text-xs text-[color:var(--color-text-muted)] mb-0">1:00 PM ET — Virtual — 90 min — 1.5 CME/CE</p>
                      <span className="event-tag tag-education">Workshop</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Community Posts */}
              <div className="dash-card">
                <div className="dash-card-header">
                  <h3>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ verticalAlign: -3, marginRight: 6 }}>
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                    Recent Community Discussions
                  </h3>
                  <Link href="/community" className="text-xs font-semibold">View All</Link>
                </div>
                <div className="dash-card-body" style={{ padding: 0 }}>
                  <div style={{ padding: "14px 24px", borderBottom: "1px solid var(--color-border-light)" }}>
                    <div className="flex items-center gap-2 mb-1">
                      <strong className="text-sm">New Evidence on 23-Hour Observation Protocols</strong>
                      <span className="event-tag tag-education" style={{ margin: 0 }}>Hot</span>
                    </div>
                    <div className="text-xs text-[color:var(--color-text-light)]">Dr. Scott Zeller — 2 hours ago — 12 replies</div>
                  </div>
                  <div style={{ padding: "14px 24px", borderBottom: "1px solid var(--color-border-light)" }}>
                    <div className="mb-1">
                      <strong className="text-sm">Lighting solutions that actually work</strong>
                    </div>
                    <div className="text-xs text-[color:var(--color-text-light)]">Dr. Maria Lopez — 5 hours ago — 9 replies</div>
                  </div>
                  <div style={{ padding: "14px 24px", borderBottom: "1px solid var(--color-border-light)" }}>
                    <div className="mb-1">
                      <strong className="text-sm">Shift handoff protocols — reducing information loss</strong>
                    </div>
                    <div className="text-xs text-[color:var(--color-text-light)]">James Rivera, RN — 1 day ago — 15 replies</div>
                  </div>
                  <div style={{ padding: "14px 24px" }}>
                    <div className="mb-1">
                      <strong className="text-sm">Review: Anti-ligature furniture from SafeWard</strong>
                    </div>
                    <div className="text-xs text-[color:var(--color-text-light)]">Karen Washington, MBA — 2 days ago — 11 replies</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div>
              {/* Membership Card */}
              <div className="dash-card mb-6">
                <div style={{ padding: 24, background: "var(--gradient-hero)", borderRadius: "var(--radius-lg) var(--radius-lg) 0 0", color: "#fff" }}>
                  <div className="text-xs uppercase tracking-wider opacity-70 mb-2">Your Membership</div>
                  <div className="text-xl font-bold mb-1">Organization Plan</div>
                  <div className="text-sm opacity-75">Memorial Health System</div>
                </div>
                <div className="dash-card-body">
                  <div className="text-sm text-[color:var(--color-text-muted)] mb-4">
                    <div className="flex justify-between py-1.5" style={{ borderBottom: "1px solid var(--color-border-light)" }}>
                      <span>Status</span>
                      <strong style={{ color: "var(--color-success)" }}>Active</strong>
                    </div>
                    <div className="flex justify-between py-1.5" style={{ borderBottom: "1px solid var(--color-border-light)" }}>
                      <span>Next Renewal</span>
                      <strong>Jan 15, 2027</strong>
                    </div>
                    <div className="flex justify-between py-1.5" style={{ borderBottom: "1px solid var(--color-border-light)" }}>
                      <span>Seats Used</span>
                      <strong>7 of 10</strong>
                    </div>
                    <div className="flex justify-between py-1.5">
                      <span>Summit Discount</span>
                      <strong style={{ color: "var(--color-secondary)" }}>25%</strong>
                    </div>
                  </div>
                  <a href="#" className="btn btn-outline btn-sm w-full justify-center">Manage Membership</a>
                </div>
              </div>

              {/* Team Members */}
              <div className="dash-card mb-6">
                <div className="dash-card-header">
                  <h3>Team Members</h3>
                  <a href="#" className="text-xs font-semibold">Manage</a>
                </div>
                <div className="dash-card-body" style={{ padding: "12px 24px" }}>
                  <TeamMember initials="JS" name="Dr. Jane Smith" role="Admin" />
                  <TeamMember initials="TM" name="Tom Martinez" role="Member" bg="linear-gradient(135deg, #58BCB8, #3A9B9C)" />
                  <TeamMember initials="SL" name="Sarah Lee, RN" role="Member" bg="linear-gradient(135deg, #4C5CA8, #3A4A8C)" />
                  <TeamMember initials="RK" name="Dr. Raj Kumar" role="Member" bg="linear-gradient(135deg, #6CC488, #4AAF6A)" />
                  <div className="text-center py-2 text-xs text-[color:var(--color-text-light)]">+ 3 more members</div>
                  <a href="#" className="btn btn-outline btn-sm w-full justify-center mt-2">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                    Invite Team Member
                  </a>
                </div>
              </div>

              {/* Vendor Discounts */}
              <div className="dash-card">
                <div className="dash-card-header">
                  <h3>Vendor Discounts</h3>
                </div>
                <div className="dash-card-body" style={{ padding: "12px 24px" }}>
                  <VendorDiscount name="SafeWard Furniture" desc="10% off anti-ligature furnishings" code="EMPATH10" />
                  <VendorDiscount name="Circadia Lighting" desc="15% off circadian lighting systems" code="EMPATHLIGHT" />
                  <VendorDiscount name="CalmSpace Technology" desc="20% off sensory room packages" code="EMPATHCALM" last />
                </div>
              </div>
            </div>
          </div>

          {/* CME/CE Credit Tracker */}
          <div className="dash-card mt-8">
            <div className="dash-card-header">
              <h3>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ verticalAlign: -3, marginRight: 6 }}>
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c0 2 4 3 6 3s6-1 6-3v-5" />
                </svg>
                CME/CE Credit Tracker
              </h3>
              <a href="#" className="text-xs font-semibold">Download Transcript</a>
            </div>
            <div className="dash-card-body">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="text-center rounded-[var(--radius-md)] p-4" style={{ background: "var(--color-bg-alt)" }}>
                  <div className="text-4xl font-extrabold text-[color:var(--color-primary-dark)]">14.5</div>
                  <div className="text-xs text-[color:var(--color-text-muted)] uppercase tracking-wide">Total Credits Earned</div>
                </div>
                <div className="text-center rounded-[var(--radius-md)] p-4" style={{ background: "var(--color-bg-alt)" }}>
                  <div className="text-4xl font-extrabold text-[color:var(--color-secondary)]">8</div>
                  <div className="text-xs text-[color:var(--color-text-muted)] uppercase tracking-wide">Events Completed</div>
                </div>
                <div className="text-center rounded-[var(--radius-md)] p-4" style={{ background: "var(--color-bg-alt)" }}>
                  <div className="text-4xl font-extrabold text-[color:var(--color-teal)]">3</div>
                  <div className="text-xs text-[color:var(--color-text-muted)] uppercase tracking-wide">Certificates Issued</div>
                </div>
              </div>
              <div className="text-sm font-semibold mb-3 text-[color:var(--color-text)]">Recent Credits</div>
              <div style={{ borderTop: "1px solid var(--color-border-light)" }}>
                <CreditRow title="De-escalation in the Emergency Setting" detail="Masterclass — June 26, 2026" credits="1.5" type="CME" />
                <CreditRow title="Reducing Restraint Use: Clinical Strategies" detail="Webinar — April 2026" credits="1.0" type="CE" />
                <CreditRow title="Getting Started with EmPATH: Concept to Opening Day" detail="Masterclass — May 2026" credits="1.5" type="CME" last />
              </div>
            </div>
          </div>
        </div>
      </section>

      {showLogin && <Modal type="login" onClose={() => setShowLogin(false)} />}
    </>
  );
}

function TeamMember({ initials, name, role, bg }: { initials: string; name: string; role: string; bg?: string }) {
  return (
    <div className="flex items-center gap-2.5 py-2" style={{ borderBottom: "1px solid var(--color-border-light)" }}>
      <div
        className="post-avatar"
        style={{ width: 28, height: 28, fontSize: "0.65rem", ...(bg ? { background: bg } : {}) }}
      >
        {initials}
      </div>
      <div className="text-sm">
        <strong>{name}</strong>
        <br />
        <span className="text-xs text-[color:var(--color-text-light)]">{role}</span>
      </div>
    </div>
  );
}

function VendorDiscount({ name, desc, code, last }: { name: string; desc: string; code: string; last?: boolean }) {
  return (
    <div className="py-2.5" style={last ? {} : { borderBottom: "1px solid var(--color-border-light)" }}>
      <div className="text-sm font-semibold">{name}</div>
      <div className="text-xs text-[color:var(--color-text-muted)]">{desc}</div>
      <div className="text-xs text-[color:var(--color-primary)] font-semibold mt-0.5">Code: {code}</div>
    </div>
  );
}

function CreditRow({ title, detail, credits, type, last }: { title: string; detail: string; credits: string; type: string; last?: boolean }) {
  return (
    <div className="flex justify-between items-center py-3" style={last ? {} : { borderBottom: "1px solid var(--color-border-light)" }}>
      <div>
        <div className="text-sm font-semibold">{title}</div>
        <div className="text-xs text-[color:var(--color-text-light)]">{detail}</div>
      </div>
      <div className="text-right">
        <div className="text-sm font-bold text-[color:var(--color-primary)]">{credits}</div>
        <div className="text-[0.7rem] text-[color:var(--color-text-light)]">{type}</div>
      </div>
    </div>
  );
}
