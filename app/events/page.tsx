"use client";

import { useState } from "react";
import Modal from "@/components/Modal";

export default function EventsPage() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      <div className="page-header">
        <div className="mx-auto max-w-[var(--max-width)] px-6">
          <span className="section-label">Events &amp; Education</span>
          <h1>Learn, Connect, Grow</h1>
          <p className="text-[color:var(--color-text-muted)] mb-0">
            CME/CE-accredited workshops, webinars, and masterclasses — exclusive member-only
            educational events for EmPATH and behavioral health emergency professionals.
          </p>
        </div>
      </div>

      {/* Educational Events */}
      <section className="section section-alt">
        <div className="mx-auto max-w-[var(--max-width)] px-6">
          <div className="mb-8" style={{ textAlign: "left", maxWidth: "100%" }}>
            <span className="section-label">Exclusive</span>
            <h2>Educational Events</h2>
            <p className="text-[color:var(--color-text-muted)]" style={{ maxWidth: "100%" }}>
              Members-only webinars, workshops, and masterclasses from EmPATH experts and guest
              speakers.
            </p>
          </div>

          <div className="events-grid">
            {/* July 2026 */}
            <EventCard
              bannerClass="banner-education"
              bannerIcon={
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ marginBottom: 8 }}>
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              }
              bannerLabel="WORKSHOP"
              tagClass="tag-education"
              tagLabel="Workshop"
              title="Beyond the Screening Tool: CAMS-BI and Modern Suicide Risk Assessment"
              description="Standard screens catch numbers — CAMS-BI catches people. Learn how the Collaborative Assessment and Management of Suicidality Brief Intervention is changing how emergency and behavioral health teams approach suicide risk, safety planning, and therapeutic engagement in real time."
              date="July 17, 2026 — 1:00 PM ET"
              duration="90 minutes + recording"
              credits="1.5 CME/CE credits"
              footerLabel="All Members"
              footerAction={<button className="btn btn-primary btn-sm" onClick={() => setShowLogin(true)}>Register</button>}
            />

            {/* August 2026 */}
            <EventCard
              bannerClass="banner-webinar"
              bannerIcon={
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ marginBottom: 8 }}>
                  <polygon points="23 7 16 12 23 17 23 7" />
                  <rect x="1" y="5" width="15" height="14" rx="2" />
                </svg>
              }
              bannerLabel="WEBINAR"
              tagClass="tag-webinar"
              tagLabel="Webinar"
              title="From Call to Calm: 988, the Crisis Continuum, and the Role of EmPATH"
              description="Someone calls 988 — then what? Trace the full crisis continuum from first contact through mobile response, crisis stabilization, and EmPATH. Learn where the gaps are, how the pieces connect, and what your program needs to build seamless handoffs."
              date="August 20, 2026 — 1:00 PM ET"
              duration="60 minutes + Q&A"
              credits="1.0 CME/CE credits"
              footerLabel="All Members"
              footerAction={<button className="btn btn-primary btn-sm" onClick={() => setShowLogin(true)}>Register</button>}
            />

            {/* September 2026 */}
            <EventCard
              bannerClass="banner-education"
              bannerIcon={
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ marginBottom: 8 }}>
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              }
              bannerLabel="WORKSHOP"
              tagClass="tag-education"
              tagLabel="Workshop"
              title="Show Me the Numbers: The Data That Proves EmPATH Value"
              description="Not all data moves the needle. Learn which metrics actually convince leadership and payers — boarding reduction, throughput, restraint rates, patient outcomes, and the financial story. Walk away with a framework for collecting, tracking, and presenting data that drives decisions."
              date="September 17, 2026 — 1:00 PM ET"
              duration="90 minutes, hands-on"
              credits="1.5 CME/CE credits"
              footerLabel="All Members"
              footerAction={<button className="btn btn-outline btn-sm">Coming Soon</button>}
            />

            {/* October 2026 */}
            <EventCard
              bannerClass="banner-education"
              bannerIcon={
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ marginBottom: 8 }}>
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              }
              bannerLabel="WORKSHOP"
              tagClass="tag-education"
              tagLabel="Workshop"
              title="Behind the Doors: Real Solutions to the Hardest Operational Problems"
              description="The brochure version of EmPATH is easy. Running one is not. Staffing at 2 AM, flow bottlenecks, safety incidents, boarding pressure from the ED, inpatient beds that don't exist — hear real solutions from programs that have figured it out."
              date="October 15, 2026 — 1:00 PM ET"
              duration="90 minutes + recording"
              credits="1.5 CME/CE credits"
              footerLabel="All Members"
              footerAction={<button className="btn btn-outline btn-sm">Coming Soon</button>}
            />

            {/* November 2026 */}
            <EventCard
              bannerClass="banner-webinar"
              bannerIcon={
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ marginBottom: 8 }}>
                  <polygon points="23 7 16 12 23 17 23 7" />
                  <rect x="1" y="5" width="15" height="14" rx="2" />
                </svg>
              }
              bannerLabel="WEBINAR"
              tagClass="tag-webinar"
              tagLabel="Webinar"
              title="EPI Explained: A New Framework for Emergency Behavioral Health"
              description="Emergency Psychiatric Intervention is reshaping how we think about acute behavioral health care. Understand the EPI framework, how it differs from traditional ED approaches, and what it means for your program — whether you're running an EmPATH unit, a crisis center, or a general ED."
              date="November 19, 2026 — 1:00 PM ET"
              duration="60 minutes + Q&A"
              credits="1.0 CME/CE credits"
              footerLabel="All Members"
              footerAction={<button className="btn btn-outline btn-sm">Coming Soon</button>}
            />

            {/* December 2026 */}
            <EventCard
              bannerClass="banner-education"
              bannerIcon={
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ marginBottom: 8 }}>
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              }
              bannerLabel="WORKSHOP"
              tagClass="tag-education"
              tagLabel="Workshop"
              title="The Hard Calls: Ethics at the Intersection of Safety and Autonomy"
              description="When does keeping someone safe cross the line into taking away their rights? Involuntary holds, restraint decisions, capacity questions, and the policies that shape them. An honest conversation about the ethical tensions every behavioral health emergency program faces."
              date="December 10, 2026 — 1:00 PM ET"
              duration="90 minutes + recording"
              credits="1.5 CME/CE credits"
              footerLabel="All Members"
              footerAction={<button className="btn btn-outline btn-sm">Coming Soon</button>}
            />

            {/* January 2027 */}
            <EventCard
              bannerClass="banner-education"
              bannerIcon={
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ marginBottom: 8 }}>
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
              }
              bannerLabel="MASTERCLASS"
              tagClass="tag-education"
              tagLabel="Masterclass"
              title="Built to Heal: Design Principles That Transform Your ED or BH Space"
              description="Space is treatment. The evidence is clear — therapeutic lighting, sensory design, anti-ligature standards, sight lines, and flow optimization directly impact outcomes. Whether you're renovating an ED, launching a BH unit, or rethinking a crisis space, this masterclass gives you the design playbook."
              date="January 21, 2027 — 1:00 PM ET"
              duration="90 minutes + recording"
              credits="1.5 CME/CE credits"
              footerLabel="All Members"
              footerAction={<button className="btn btn-outline btn-sm">Coming Soon</button>}
            />

            {/* February 2027 */}
            <EventCard
              bannerClass="banner-webinar"
              bannerIcon={
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ marginBottom: 8 }}>
                  <polygon points="23 7 16 12 23 17 23 7" />
                  <rect x="1" y="5" width="15" height="14" rx="2" />
                </svg>
              }
              bannerLabel="WEBINAR"
              tagClass="tag-webinar"
              tagLabel="Webinar"
              title="The Silver Crisis: Geriatric Behavioral Health in the Emergency Setting"
              description="Older adults are the fastest-growing population in behavioral health emergencies — and the most medically complex. Delirium vs. psychosis, polypharmacy traps, cognitive impairment, and why your standard approach may be missing the diagnosis entirely."
              date="February 18, 2027 — 1:00 PM ET"
              duration="60 minutes + Q&A"
              credits="1.0 CME/CE credits"
              footerLabel="All Members"
              footerAction={<button className="btn btn-outline btn-sm">Coming Soon</button>}
            />

            {/* March 2027 */}
            <EventCard
              bannerClass="banner-webinar"
              bannerIcon={
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ marginBottom: 8 }}>
                  <polygon points="23 7 16 12 23 17 23 7" />
                  <rect x="1" y="5" width="15" height="14" rx="2" />
                </svg>
              }
              bannerLabel="WEBINAR"
              tagClass="tag-webinar"
              tagLabel="Webinar"
              title="Small Patients, High Stakes: Pediatric Behavioral Health Emergencies — with Vera"
              description="Kids are not small adults — and the surge in pediatric behavioral health emergencies demands a different playbook. Guest expert Vera covers age-appropriate de-escalation, family dynamics in crisis, developmental considerations, and how to design spaces that don't traumatize the patients you're trying to help."
              date="March 18, 2027 — 1:00 PM ET"
              duration="60 minutes + Q&A"
              credits="1.0 CME/CE credits"
              footerLabel="All Members"
              footerAction={<button className="btn btn-outline btn-sm">Coming Soon</button>}
            />
          </div>

          {/* Summit Discount Banner */}
          <div className="discount-banner">
            <div>
              <h3>EmPATH Summit 2026 — Member Discount</h3>
              <p className="text-white/85 mb-0 max-w-[480px]">
                As a member, you receive 15-30% off registration for the 2nd Annual EmPATH Summit.
                The premier national gathering for behavioral health and emergency care
                professionals.
              </p>
            </div>
            <a
              href="https://empathunits.com/empath-summit/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-white btn-lg shrink-0"
            >
              View Summit Details
            </a>
          </div>
        </div>
      </section>

      {/* Past Event Recordings */}
      <section className="section">
        <div className="mx-auto max-w-[var(--max-width)] px-6">
          <div className="mb-8" style={{ textAlign: "left", maxWidth: "100%" }}>
            <span className="section-label">On Demand</span>
            <h2>Past Event Recordings</h2>
            <p className="text-[color:var(--color-text-muted)]" style={{ maxWidth: "100%" }}>
              Missed a session? All educational events are recorded and available to members. CME/CE
              credits can be earned from on-demand recordings.
            </p>
          </div>
          <div className="resource-grid">
            <div className="resource-card">
              <div className="resource-icon feature-icon-blue">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
              </div>
              <div>
                <h4 className="font-sans font-semibold text-[0.95rem] mb-1">
                  Getting Started with EmPATH: From Concept to Opening Day
                </h4>
                <p className="text-xs text-[color:var(--color-text-muted)] mb-0">
                  Masterclass — May 2026 — 94 min — 1.5 CME/CE
                </p>
              </div>
            </div>
            <div className="resource-card">
              <div className="resource-icon feature-icon-lavender">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
              </div>
              <div>
                <h4 className="font-sans font-semibold text-[0.95rem] mb-1">
                  Reducing Restraint Use: Clinical Strategies That Work
                </h4>
                <p className="text-xs text-[color:var(--color-text-muted)] mb-0">
                  Webinar — April 2026 — 62 min — 1.0 CME/CE
                </p>
              </div>
            </div>
            <div className="resource-card">
              <div className="resource-icon feature-icon-teal">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
              </div>
              <div>
                <h4 className="font-sans font-semibold text-[0.95rem] mb-1">
                  Payer Contracting for Behavioral Health Emergency Programs
                </h4>
                <p className="text-xs text-[color:var(--color-text-muted)] mb-0">
                  Webinar — May 2026 — 58 min — 1.0 CME/CE
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Login Modal */}
      {showLogin && <Modal type="login" onClose={() => setShowLogin(false)} />}
    </>
  );
}

/* Event Card component */
function EventCard({
  bannerClass,
  bannerIcon,
  bannerLabel,
  tagClass,
  tagLabel,
  title,
  description,
  date,
  duration,
  credits,
  footerLabel,
  footerAction,
}: {
  bannerClass: string;
  bannerIcon: React.ReactNode;
  bannerLabel: string;
  tagClass: string;
  tagLabel: string;
  title: string;
  description: string;
  date: string;
  duration: string;
  credits: string;
  footerLabel: string;
  footerAction: React.ReactNode;
}) {
  return (
    <div className="event-card">
      <div className={`event-card-banner ${bannerClass}`}>
        <div className="text-center">
          {bannerIcon}
          <div className="text-xs opacity-80">{bannerLabel}</div>
        </div>
      </div>
      <div className="event-card-body">
        <span className={`event-tag ${tagClass}`}>{tagLabel}</span>
        <h3>{title}</h3>
        <p className="text-sm text-[color:var(--color-text-muted)] leading-relaxed mb-4">
          {description}
        </p>
        <div className="event-detail-row">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
          {date}
        </div>
        <div className="event-detail-row">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          {duration}
        </div>
        <div className="event-detail-row">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
            <path d="M6 12v5c0 2 4 3 6 3s6-1 6-3v-5" />
          </svg>
          {credits}
        </div>
      </div>
      <div className="event-card-footer">
        <span className="text-xs text-[color:var(--color-text-muted)]">{footerLabel}</span>
        {footerAction}
      </div>
    </div>
  );
}
