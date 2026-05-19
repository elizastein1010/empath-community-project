"use client";

import { useState } from "react";
import AuthGate from "@/components/AuthGate";
import Modal from "@/components/Modal";

export default function CommunityPage() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      {/* Auth Gate */}
      <AuthGate message="Sign in to access the EmPATH Community discussion board. Not a member yet? Join today to connect with behavioral health emergency professionals nationwide." />

      <div className="page-header">
        <div className="mx-auto max-w-[var(--max-width)] px-6">
          <span className="section-label">Members Only</span>
          <h1>Community Board</h1>
          <p className="text-[color:var(--color-text-muted)] mb-0">
            Ask questions, share resources, and connect with EmPATH professionals nationwide.
          </p>
        </div>
      </div>

      {/* Who We Serve */}
      <section className="section" style={{ paddingTop: 48, paddingBottom: 0 }}>
        <div className="mx-auto max-w-[var(--max-width)] px-6">
          <span className="section-label block text-center">Who We Serve</span>
          <h2 className="text-center mb-8">Built for Everyone in the EmPATH Ecosystem</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Health Systems */}
            <div className="dash-card">
              <div className="dash-card-body" style={{ padding: 24, textAlign: "center" }}>
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--color-primary)"
                  strokeWidth="1.5"
                  style={{ marginBottom: 12 }}
                >
                  <path d="M3 21h18M3 7v1a3 3 0 0 0 6 0V7m0 1a3 3 0 0 0 6 0V7m0 1a3 3 0 0 0 6 0V7H3l2-4h14l2 4" />
                </svg>
                <h4 className="mb-2">Health Systems</h4>
                <p className="text-sm text-[color:var(--color-text-muted)] m-0">
                  Organizations operating an EmPATH unit, exploring building one, or struggling with
                  BH boarding and low-quality crisis care.
                </p>
              </div>
            </div>

            {/* Clinicians */}
            <div className="dash-card">
              <div className="dash-card-body" style={{ padding: 24, textAlign: "center" }}>
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--color-secondary)"
                  strokeWidth="1.5"
                  style={{ marginBottom: 12 }}
                >
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
                <h4 className="mb-2">Clinicians</h4>
                <p className="text-sm text-[color:var(--color-text-muted)] m-0">
                  Psychiatrists, emergency physicians, nursing leaders, managers, directors, and
                  hospital administrators working in BH treatment, ED, and acute crisis environments.
                </p>
              </div>
            </div>

            {/* Policy Makers & Payors */}
            <div className="dash-card">
              <div className="dash-card-body" style={{ padding: 24, textAlign: "center" }}>
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--color-teal)"
                  strokeWidth="1.5"
                  style={{ marginBottom: 12 }}
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <h4 className="mb-2">Policy Makers &amp; Payors</h4>
                <p className="text-sm text-[color:var(--color-text-muted)] m-0">
                  Leaders shaping behavioral health policy, funding models, and reimbursement
                  strategies for crisis stabilization programs.
                </p>
              </div>
            </div>

            {/* Vendors */}
            <div className="dash-card">
              <div className="dash-card-body" style={{ padding: 24, textAlign: "center" }}>
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--color-warm)"
                  strokeWidth="1.5"
                  style={{ marginBottom: 12 }}
                >
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                </svg>
                <h4 className="mb-2">Vendors</h4>
                <p className="text-sm text-[color:var(--color-text-muted)] m-0">
                  Companies providing products and services to EmPATH units — from anti-ligature
                  furniture and lighting to EHR systems and telehealth platforms.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What You Get — Phase 1 */}
      <section className="section" style={{ paddingTop: 48, paddingBottom: 0 }}>
        <div className="mx-auto max-w-[var(--max-width)] px-6">
          <span className="section-label block text-center">Membership Benefits</span>
          <h2 className="text-center mb-8">What You Get — Phase 1</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Quarterly Expert Lectures */}
            <div className="dash-card">
              <div className="dash-card-body" style={{ padding: 24 }}>
                <h4 className="mb-2">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--color-primary)"
                    strokeWidth="2"
                    style={{ verticalAlign: "text-bottom", marginRight: 6 }}
                  >
                    <rect x="2" y="3" width="20" height="14" rx="2" />
                    <path d="M8 21h8M12 17v4" />
                  </svg>
                  Quarterly Expert Lectures
                </h4>
                <p className="text-sm text-[color:var(--color-text-muted)] m-0">
                  30-minute lecture from an expert on a key topic, 10-minute vendor spotlight, and
                  20-minute live Q&amp;A. CME credits available. Delivered every quarter with
                  recordings for on-demand access.
                </p>
              </div>
            </div>

            {/* Monthly Newsletter */}
            <div className="dash-card">
              <div className="dash-card-body" style={{ padding: 24 }}>
                <h4 className="mb-2">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--color-secondary)"
                    strokeWidth="2"
                    style={{ verticalAlign: "text-bottom", marginRight: 6 }}
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  Monthly Newsletter
                </h4>
                <p className="text-sm text-[color:var(--color-text-muted)] m-0">
                  The latest EmPATH news, Scott&apos;s Corner insights, new unit opening
                  celebrations, important dates, funding opportunities, and &ldquo;Guess the
                  Outcome&rdquo; — with the answer revealed at the next quarterly lecture.
                </p>
              </div>
            </div>

            {/* Discussion Boards */}
            <div className="dash-card">
              <div className="dash-card-body" style={{ padding: 24 }}>
                <h4 className="mb-2">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--color-teal)"
                    strokeWidth="2"
                    style={{ verticalAlign: "text-bottom", marginRight: 6 }}
                  >
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                  Discussion Boards
                </h4>
                <p className="text-sm text-[color:var(--color-text-muted)] m-0">
                  Connect with peers, ask questions, share resources, and exchange insights with
                  EmPATH professionals across the country in our members-only discussion forum.
                </p>
              </div>
            </div>

            {/* Vendor Discounts */}
            <div className="dash-card">
              <div className="dash-card-body" style={{ padding: 24 }}>
                <h4 className="mb-2">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--color-sage)"
                    strokeWidth="2"
                    style={{ verticalAlign: "text-bottom", marginRight: 6 }}
                  >
                    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                    <line x1="7" y1="7" x2="7.01" y2="7" />
                  </svg>
                  Vendor Discounts
                </h4>
                <p className="text-sm text-[color:var(--color-text-muted)] m-0">
                  Exclusive member discounts from vetted EmPATH vendors, plus a discount on next
                  year&apos;s EmPATH Summit registration.
                </p>
              </div>
            </div>

            {/* "Our Story" Sessions */}
            <div className="dash-card">
              <div className="dash-card-body" style={{ padding: 24 }}>
                <h4 className="mb-2">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--color-lavender)"
                    strokeWidth="2"
                    style={{ verticalAlign: "text-bottom", marginRight: 6 }}
                  >
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                  &ldquo;Our Story&rdquo; Sessions
                </h4>
                <p className="text-sm text-[color:var(--color-text-muted)] m-0">
                  Hear directly from EmPATH units across the country — 30-minute presentations
                  sharing their journey, followed by 30 minutes of open Q&amp;A. Submit your unit
                  for a virtual intro call or grand prize boots-on-the-ground visit.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Membership Pricing */}
      <section className="section" style={{ paddingTop: 48, paddingBottom: 0 }}>
        <div className="mx-auto max-w-[var(--max-width)] px-6">
          <span className="section-label block text-center">Annual Membership</span>
          <h2 className="text-center mb-8">Simple, Transparent Pricing</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-[960px] mx-auto">
            {/* Individual */}
            <div className="dash-card" style={{ border: "2px solid var(--color-primary)" }}>
              <div className="dash-card-body" style={{ padding: 28, textAlign: "center" }}>
                <span
                  className="member-badge badge-individual"
                  style={{ marginBottom: 12, display: "inline-block" }}
                >
                  Individual
                </span>
                <div
                  style={{
                    fontSize: "2.5rem",
                    fontWeight: 800,
                    color: "var(--color-text)",
                    lineHeight: 1,
                  }}
                >
                  $249
                  <span
                    style={{
                      fontSize: "0.9rem",
                      fontWeight: 400,
                      color: "var(--color-text-muted)",
                    }}
                  >
                    /year
                  </span>
                </div>
                <p className="text-sm text-[color:var(--color-text-muted)] my-4 mb-5">
                  For clinicians, administrators, and individual professionals.
                </p>
                <div
                  style={{
                    background: "var(--color-accent-bg)",
                    borderRadius: "var(--radius-md)",
                    padding: 12,
                    marginBottom: 16,
                  }}
                >
                  <strong style={{ color: "var(--color-primary)", fontSize: "0.85rem" }}>
                    FOUNDING MEMBER: 20% off if you sign up by July 1
                  </strong>
                </div>
                <a
                  href="/#pricing"
                  className="btn btn-primary btn-sm"
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  Join as Individual
                </a>
              </div>
            </div>

            {/* Organization */}
            <div className="dash-card" style={{ border: "2px solid var(--color-secondary)" }}>
              <div className="dash-card-body" style={{ padding: 28, textAlign: "center" }}>
                <span
                  className="member-badge badge-org"
                  style={{ marginBottom: 12, display: "inline-block" }}
                >
                  Organization
                </span>
                <div
                  style={{
                    fontSize: "2.5rem",
                    fontWeight: 800,
                    color: "var(--color-text)",
                    lineHeight: 1,
                  }}
                >
                  $1,999
                  <span
                    style={{
                      fontSize: "0.9rem",
                      fontWeight: 400,
                      color: "var(--color-text-muted)",
                    }}
                  >
                    /year
                  </span>
                </div>
                <p className="text-sm text-[color:var(--color-text-muted)] my-4 mb-5">
                  For health systems and institutions — includes up to 5 individual seats.
                </p>
                <a
                  href="/#pricing"
                  className="btn btn-primary btn-sm"
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  Join as Organization
                </a>
              </div>
            </div>

            {/* Vendor */}
            <div className="dash-card" style={{ border: "2px solid var(--color-warm)" }}>
              <div className="dash-card-body" style={{ padding: 28, textAlign: "center" }}>
                <span
                  className="member-badge badge-premium"
                  style={{ marginBottom: 12, display: "inline-block" }}
                >
                  Vendor
                </span>
                <div
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    color: "var(--color-text)",
                    marginBottom: 4,
                  }}
                >
                  Tiered by Company Size
                </div>
                <div style={{ textAlign: "left", margin: "16px 0" }}>
                  <div
                    className="flex justify-between"
                    style={{
                      padding: "8px 0",
                      borderBottom: "1px solid var(--color-border)",
                    }}
                  >
                    <span className="text-sm">
                      Startup{" "}
                      <span className="text-xs text-[color:var(--color-text-muted)]">(apply)</span>
                    </span>
                    <strong>$1,000/yr</strong>
                  </div>
                  <div className="flex justify-between" style={{ padding: "8px 0" }}>
                    <span className="text-sm">Established</span>
                    <strong>$1,500/yr</strong>
                  </div>
                </div>
                <p className="text-xs text-[color:var(--color-text-muted)] mb-4 mt-0">
                  Includes: newsletter ad, lecture spotlight, dedicated vendor page with contact info
                  and click notifications.
                </p>
                <a
                  href="/#pricing"
                  className="btn btn-primary btn-sm"
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  Apply as Vendor
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Discussion Board */}
      <section className="section" style={{ paddingTop: 48 }}>
        <div className="mx-auto max-w-[var(--max-width)] px-6">
          <span className="section-label block text-center">Discussion</span>
          <h2 className="text-center mb-8">Community Board</h2>
          <div className="community-layout">
            {/* Sidebar */}
            <aside className="community-sidebar">
              <div className="dash-card">
                <div className="dash-card-header">
                  <h3>Categories</h3>
                </div>
                <div className="dash-card-body" style={{ padding: 12 }}>
                  <ul className="category-list">
                    <li>
                      <a href="#" className="active">
                        <span
                          className="category-dot"
                          style={{ background: "var(--color-primary)" }}
                        />
                        All Posts
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <span
                          className="category-dot"
                          style={{ background: "var(--color-secondary)" }}
                        />
                        Unit Design
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <span
                          className="category-dot"
                          style={{ background: "var(--color-secondary)" }}
                        />
                        Clinical Practice
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <span
                          className="category-dot"
                          style={{ background: "var(--color-teal)" }}
                        />
                        Operations
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <span
                          className="category-dot"
                          style={{ background: "var(--color-lavender)" }}
                        />
                        Staffing
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <span
                          className="category-dot"
                          style={{ background: "var(--color-sage)" }}
                        />
                        Research
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <span
                          className="category-dot"
                          style={{ background: "var(--color-warm)" }}
                        />
                        Vendor Reviews
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="dash-card mt-4">
                <div className="dash-card-header">
                  <h3>Quick Links</h3>
                </div>
                <div className="dash-card-body" style={{ padding: 12 }}>
                  <ul className="category-list">
                    <li>
                      <a href="/events">Upcoming Events</a>
                    </li>
                    <li>
                      <a href="#">Member Directory</a>
                    </li>
                    <li>
                      <a href="#">Vendor Directory</a>
                    </li>
                    <li>
                      <a href="#">Monthly Newsletter</a>
                    </li>
                  </ul>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <main>
              {/* Create Post */}
              <div className="create-post-card">
                <h3>Start a Discussion</h3>
                <form onSubmit={(e) => e.preventDefault()}>
                  <div className="form-group" style={{ marginBottom: 12 }}>
                    <input
                      type="text"
                      placeholder="What's on your mind?"
                      style={{ fontSize: "1rem" }}
                    />
                  </div>
                  <div className="flex gap-2.5 justify-between items-center flex-wrap">
                    <div className="flex gap-2">
                      <select
                        style={{
                          padding: "8px 12px",
                          border: "1px solid var(--color-border)",
                          borderRadius: "var(--radius-md)",
                          fontSize: "0.85rem",
                          color: "var(--color-text-muted)",
                          background: "#fff",
                        }}
                        defaultValue=""
                      >
                        <option value="" disabled>
                          Select Category...
                        </option>
                        <option>Unit Design</option>
                        <option>Clinical Practice</option>
                        <option>Operations</option>
                        <option>Staffing</option>
                        <option>Research</option>
                        <option>Vendor Reviews</option>
                      </select>
                    </div>
                    <button className="btn btn-primary btn-sm">Post</button>
                  </div>
                </form>
              </div>

              {/* Posts */}
              <ul className="post-list">
                <PostItem
                  avatar="SZ"
                  name="Dr. Scott Zeller"
                  badge="Expert"
                  badgeClass="badge-premium"
                  time="2 hours ago"
                  category="Clinical Practice"
                  categoryColor="var(--color-primary)"
                  title="New Evidence on 23-Hour Observation Protocols"
                  excerpt="Wanted to share a recent study published in Psychiatric Services that validates the 23-hour stabilization window. The data across 14 sites shows consistent stabilization rates above 70%, which aligns with what we've been seeing. I'll break down the key findings at the next educational event, but wanted to get the conversation started here..."
                  likes={24}
                  replies={12}
                  views={89}
                />
                <PostItem
                  avatar="ML"
                  avatarBg="linear-gradient(135deg, #4C5CA8, #3A4A8C)"
                  name="Dr. Maria Lopez"
                  badge="Organization"
                  badgeClass="badge-org"
                  time="5 hours ago"
                  category="Unit Design"
                  categoryColor="var(--color-secondary)"
                  title="Lighting solutions that actually work — what are you using?"
                  excerpt="We're renovating our EmPATH space and the lighting vendor we originally contracted with isn't meeting our therapeutic environment requirements. Looking for recommendations from anyone who has found circadian-friendly lighting that is also durable enough for a clinical setting. Budget is about $40K for 16 rooms."
                  likes={18}
                  replies={9}
                  views={67}
                />
                <PostItem
                  avatar="JR"
                  avatarBg="linear-gradient(135deg, #58BCB8, #3A9B9C)"
                  name="James Rivera, RN"
                  badge="Individual"
                  badgeClass="badge-individual"
                  time="1 day ago"
                  category="Operations"
                  categoryColor="var(--color-teal)"
                  title="Shift handoff protocols — reducing information loss"
                  excerpt="Our unit has been struggling with inconsistent handoffs between nursing shifts, especially around patients in active de-escalation. We tried SBAR but it doesn't quite fit the EmPATH context. Has anyone developed a modified handoff tool specific to behavioral health emergency observation?"
                  likes={31}
                  replies={15}
                  views={104}
                />
                <PostItem
                  avatar="AP"
                  avatarBg="linear-gradient(135deg, #6CC488, #4AAF6A)"
                  name="Amanda Park, LCSW"
                  badge="Individual"
                  badgeClass="badge-individual"
                  time="1 day ago"
                  category="Research"
                  categoryColor="var(--color-sage)"
                  title="Measuring patient satisfaction in EmPATH — validated instruments?"
                  excerpt="We're looking to standardize our patient satisfaction measurement but Press Ganey doesn't have an EmPATH-specific module. Does anyone have a validated survey instrument specifically designed for behavioral health emergency observation settings? We'd love to benchmark against other units."
                  likes={14}
                  replies={7}
                  views={52}
                />
                <PostItem
                  avatar="KW"
                  avatarBg="linear-gradient(135deg, #5EACDF, #4A8CBF)"
                  name="Karen Washington, MBA"
                  badge="Organization"
                  badgeClass="badge-org"
                  time="2 days ago"
                  category="Vendor Reviews"
                  categoryColor="var(--color-teal)"
                  title="Review: Anti-ligature furniture from SafeWard (positive experience)"
                  excerpt="We completed our furnishing project with SafeWard three months ago and I wanted to share our experience for anyone in the selection process. Overall: excellent quality, good lead times, and their team was responsive to customization requests. Details and photos below..."
                  likes={22}
                  replies={11}
                  views={143}
                />
              </ul>
            </main>
          </div>
        </div>
      </section>

      {/* Login Modal */}
      {showLogin && <Modal type="login" onClose={() => setShowLogin(false)} />}
    </>
  );
}

/* Post Item component */
function PostItem({
  avatar,
  avatarBg,
  name,
  badge,
  badgeClass,
  time,
  category,
  categoryColor,
  title,
  excerpt,
  likes,
  replies,
  views,
}: {
  avatar: string;
  avatarBg?: string;
  name: string;
  badge: string;
  badgeClass: string;
  time: string;
  category: string;
  categoryColor: string;
  title: string;
  excerpt: string;
  likes: number;
  replies: number;
  views: number;
}) {
  return (
    <li className="post-item">
      <div className="flex items-center gap-2.5 mb-2">
        <div
          className="post-avatar"
          style={avatarBg ? { background: avatarBg } : undefined}
        >
          {avatar}
        </div>
        <div className="text-xs text-[color:var(--color-text-light)]">
          <strong className="text-[color:var(--color-text)] font-semibold">{name}</strong>{" "}
          <span className={`member-badge ${badgeClass}`}>{badge}</span> &middot; {time} &middot;{" "}
          <span style={{ color: categoryColor }}>{category}</span>
        </div>
      </div>
      <h4 className="font-sans font-semibold text-base mb-1.5 text-[color:var(--color-text)] hover:text-[color:var(--color-primary)]">
        {title}
      </h4>
      <p className="text-sm text-[color:var(--color-text-muted)] leading-relaxed mb-2.5">
        {excerpt}
      </p>
      <div className="flex items-center gap-4 text-xs text-[color:var(--color-text-light)]">
        <span className="flex items-center gap-1">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
          </svg>
          {likes}
        </span>
        <span className="flex items-center gap-1">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          {replies} replies
        </span>
        <span className="flex items-center gap-1">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          {views} views
        </span>
      </div>
    </li>
  );
}
