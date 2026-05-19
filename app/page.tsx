"use client";

import { useState } from "react";
import Link from "next/link";
import Modal from "@/components/Modal";

export default function HomePage() {
  const [modalType, setModalType] = useState<"login" | "signup" | null>(null);

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="mx-auto max-w-[var(--max-width)] px-6 relative z-10">
          <div className="max-w-[700px]">
            <div className="hero-badge">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              Now Accepting Members
            </div>
            <h1 className="text-white mb-5" style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)" }}>
              The National Community for Behavioral Health Emergency Professionals
            </h1>
            <p className="text-white/85 text-lg max-w-[560px] mb-8 leading-relaxed">
              Whether you run an EmPATH unit, manage an emergency department, or lead crisis
              services — join the professionals transforming how we deliver behavioral health
              emergency care. Get expert access, peer connections, and the resources you need.
            </p>
            <div className="hero-actions">
              <a href="#pricing" className="btn btn-accent btn-lg">
                View Membership Plans
              </a>
              <a href="#features" className="btn btn-white btn-lg">
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section" id="features">
        <div className="mx-auto max-w-[var(--max-width)] px-6">
          <div className="section-header">
            <span className="section-label">Member Benefits</span>
            <h2>Everything You Need to Lead in Behavioral Health Emergency Care</h2>
            <p>
              Your membership unlocks expert guidance, peer connections, and practical resources —
              whether you&apos;re operating an EmPATH unit, building crisis stabilization services, or
              improving behavioral health workflows in your emergency department.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* CME & CE Credits */}
            <div className="feature-card">
              <div className="feature-icon feature-icon-blue">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c0 2 4 3 6 3s6-1 6-3v-5" />
                </svg>
              </div>
              <h3 className="text-lg font-bold font-sans mb-2.5">CME &amp; CE Credits</h3>
              <p className="text-[color:var(--color-text-muted)] text-sm leading-relaxed mb-0">
                Earn continuing medical education and continuing education credits through accredited
                webinars, workshops, and masterclasses — built into your membership at no extra cost.
                Meet your annual requirements while advancing your practice.
              </p>
            </div>

            {/* Community Discussion Board */}
            <div className="feature-card">
              <div className="feature-icon feature-icon-coral">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold font-sans mb-2.5">Community Discussion Board</h3>
              <p className="text-[color:var(--color-text-muted)] text-sm leading-relaxed mb-0">
                Connect with peers across EmPATH units, emergency departments, and crisis
                stabilization programs nationwide. Share best practices and crowdsource solutions in a
                members-only forum.
              </p>
            </div>

            {/* Exclusive Educational Events */}
            <div className="feature-card">
              <div className="feature-icon feature-icon-lavender">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
              </div>
              <h3 className="text-lg font-bold font-sans mb-2.5">Exclusive Educational Events</h3>
              <p className="text-[color:var(--color-text-muted)] text-sm leading-relaxed mb-0">
                Members-only webinars, workshops, and masterclasses on behavioral health emergency
                best practices — from de-escalation techniques to crisis program design and emerging
                research.
              </p>
            </div>

            {/* EmPATH Summit Discounts */}
            <div className="feature-card">
              <div className="feature-icon feature-icon-sage">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                  <line x1="7" y1="7" x2="7.01" y2="7" />
                </svg>
              </div>
              <h3 className="text-lg font-bold font-sans mb-2.5">EmPATH Summit Discounts</h3>
              <p className="text-[color:var(--color-text-muted)] text-sm leading-relaxed mb-0">
                Get exclusive member pricing on the annual EmPATH Summit — the premier national
                gathering for behavioral health and emergency care professionals.
              </p>
            </div>

            {/* On-Demand Event Library */}
            <div className="feature-card">
              <div className="feature-icon feature-icon-teal">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
              </div>
              <h3 className="text-lg font-bold font-sans mb-2.5">On-Demand Event Library</h3>
              <p className="text-[color:var(--color-text-muted)] text-sm leading-relaxed mb-0">
                Every webinar, workshop, and masterclass is recorded and available on demand. Watch
                past sessions at your own pace — perfect for onboarding new team members or
                revisiting key topics.
              </p>
            </div>

            {/* Vendor Discounts */}
            <div className="feature-card">
              <div className="feature-icon feature-icon-warm">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="8.5" cy="7" r="4" />
                  <line x1="20" y1="8" x2="20" y2="14" />
                  <line x1="23" y1="11" x2="17" y2="11" />
                </svg>
              </div>
              <h3 className="text-lg font-bold font-sans mb-2.5">Vendor Discounts</h3>
              <p className="text-[color:var(--color-text-muted)] text-sm leading-relaxed mb-0">
                Member-exclusive pricing from select partners in furniture, lighting, safety
                equipment, and technology solutions for your EmPATH unit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Scott Zeller Section */}
      <section className="section section-alt">
        <div className="mx-auto max-w-[var(--max-width)] px-6">
          <div className="scott-section">
            <div className="scott-image">
              <img
                src="/images/dr-zeller.jpg"
                alt="Dr. Scott Zeller, MD — Creator of the EmPATH model"
              />
            </div>
            <div className="scott-info">
              <span className="section-label">Meet the Expert</span>
              <h2 className="mb-4">Dr. Scott Zeller</h2>
              <p className="text-[color:var(--color-text-muted)]">
                Creator of the EmPATH model and a nationally recognized leader in emergency and
                behavioral health medicine. Dr. Zeller has spent decades advancing how hospitals and
                health systems deliver behavioral health emergency care — from crisis stabilization
                to ED behavioral health workflows.
              </p>
              <ul className="scott-credentials">
                <li>
                  Creator of the EmPATH (Emergency Psychiatric Assessment, Treatment &amp; Healing)
                  model
                </li>
                <li>
                  Author of numerous peer-reviewed publications on behavioral health emergency care
                </li>
                <li>Featured in The New Yorker, NPR, and major medical journals</li>
                <li>
                  Advisor to health systems nationwide on behavioral health emergency program design
                </li>
              </ul>
              <a href="#pricing" className="btn btn-primary">
                Join the Community
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="quote-section">
        <hr
          className="brand-line-thin"
          style={{ position: "absolute", top: 0, left: 0, right: 0 }}
        />
        <div className="mx-auto max-w-[var(--max-width)] px-6">
          <div className="max-w-[720px] mx-auto text-center">
            <div className="text-6xl leading-none text-[color:var(--color-secondary)] font-display -mb-2.5">
              &ldquo;
            </div>
            <p className="font-display text-xl text-white/90 leading-relaxed italic mb-5">
              The EmPATH unit&apos;s real innovation is a structural shift in how we think about
              space and time&hellip; physical spaces can be therapeutic, too.
            </p>
            <p className="text-white/60 text-sm">
              — <strong className="text-white/80">Dhruv Khullar</strong>, The New Yorker
            </p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section" id="pricing">
        <div className="mx-auto max-w-[var(--max-width)] px-6">
          <div className="section-header">
            <span className="section-label">Membership Plans</span>
            <h2>Invest in Better Behavioral Health Emergency Care</h2>
            <p>
              Choose the plan that fits your team. All memberships include full platform access and
              renew annually.
            </p>
          </div>
          <div className="pricing-grid">
            {/* Individual */}
            <div className="pricing-card">
              <div className="pricing-tier-icon feature-icon-blue">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <h3 className="font-sans font-bold text-xl mb-1.5">Individual</h3>
              <p className="text-[color:var(--color-text-muted)] text-sm mb-5">
                For clinicians &amp; administrators
              </p>
              <div className="text-5xl font-extrabold text-[color:var(--color-primary-dark)] leading-none mb-1">
                <sup className="text-lg -top-4 font-bold">$</sup>499
              </div>
              <p className="text-[color:var(--color-text-light)] text-sm mb-6">per year</p>
              <div className="h-px bg-[color:var(--color-border)] -mx-8 mb-6" />
              <ul className="pricing-features">
                <li>Full community board access</li>
                <li>All educational webinars &amp; workshops</li>
                <li>CME/CE credits included with events</li>
                <li>On-demand event recording library</li>
                <li>15% EmPATH Summit discount</li>
                <li>Vendor partner discounts</li>
              </ul>
              <button
                className="btn btn-outline w-full justify-center"
                onClick={() => setModalType("signup")}
              >
                Get Started
              </button>
            </div>

            {/* Organization — Featured */}
            <div className="pricing-card featured">
              <div className="pricing-tier-icon feature-icon-coral">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <h3 className="font-sans font-bold text-xl mb-1.5">Organization</h3>
              <p className="text-[color:var(--color-text-muted)] text-sm mb-5">
                Up to 10 team members
              </p>
              <div className="text-5xl font-extrabold text-[color:var(--color-primary-dark)] leading-none mb-1">
                <sup className="text-lg -top-4 font-bold">$</sup>2,499
              </div>
              <p className="text-[color:var(--color-text-light)] text-sm mb-6">per year</p>
              <div className="h-px bg-[color:var(--color-border)] -mx-8 mb-6" />
              <ul className="pricing-features">
                <li>Everything in Individual, plus:</li>
                <li>10 member seats (add more at $199/ea)</li>
                <li>Team CME/CE credit tracking dashboard</li>
                <li>Quarterly group strategy session</li>
                <li>25% EmPATH Summit discount (all seats)</li>
                <li>Enhanced vendor discounts</li>
                <li>Organization profile &amp; badge</li>
              </ul>
              <button
                className="btn btn-accent w-full justify-center"
                onClick={() => setModalType("signup")}
              >
                Get Started
              </button>
            </div>

            {/* Health System */}
            <div className="pricing-card">
              <div className="pricing-tier-icon feature-icon-lavender">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="7" width="20" height="14" rx="2" />
                  <path d="M16 7V5a4 4 0 0 0-8 0v2" />
                  <circle cx="12" cy="14" r="2" />
                </svg>
              </div>
              <h3 className="font-sans font-bold text-xl mb-1.5">Health System</h3>
              <p className="text-[color:var(--color-text-muted)] text-sm mb-5">
                Up to 25 team members
              </p>
              <div className="text-5xl font-extrabold text-[color:var(--color-primary-dark)] leading-none mb-1">
                <sup className="text-lg -top-4 font-bold">$</sup>4,999
              </div>
              <p className="text-[color:var(--color-text-light)] text-sm mb-6">per year</p>
              <div className="h-px bg-[color:var(--color-border)] -mx-8 mb-6" />
              <ul className="pricing-features">
                <li>Everything in Organization, plus:</li>
                <li>25 member seats (add more at $149/ea)</li>
                <li>CME/CE compliance reporting for your team</li>
                <li>Dedicated quarterly strategy session</li>
                <li>30% EmPATH Summit discount (all seats)</li>
                <li>Premium vendor discounts</li>
                <li>Priority consulting access</li>
              </ul>
              <button
                className="btn btn-outline w-full justify-center"
                onClick={() => setModalType("signup")}
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FaqSection />

      {/* CTA */}
      <section
        className="section text-center text-white"
        style={{ background: "var(--gradient-hero)" }}
      >
        <div className="mx-auto max-w-[var(--max-width)] px-6">
          <h2 className="text-white mb-4">Ready to Join the EmPATH Community?</h2>
          <p className="text-white/80 max-w-[520px] mx-auto mb-7 text-lg">
            Start connecting with peers, accessing expert guidance, and advancing behavioral health
            emergency care at your organization.
          </p>
          <div className="flex gap-3.5 justify-center flex-wrap">
            <a href="#pricing" className="btn btn-accent btn-lg">
              Choose Your Plan
            </a>
            <a href="mailto:empath@inflect.health" className="btn btn-white btn-lg">
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* Modals */}
      {modalType && (
        <Modal
          type={modalType}
          onClose={() => setModalType(null)}
          onSwitchType={(t) => setModalType(t)}
        />
      )}
    </>
  );
}

/* FAQ component with accordion behavior */
function FaqSection() {
  const faqs = [
    {
      question: "How do CME and CE credits work?",
      answer:
        "All educational webinars, workshops, and masterclasses are eligible for CME (physicians) and CE (nursing, social work) credits through accredited providers. Simply attend the live session or complete the on-demand recording, and your certificate is issued automatically to your member dashboard. Organization and Health System tiers include team-level credit tracking and compliance reporting.",
    },
    {
      question: "Can I add more team members to my organization plan?",
      answer:
        "Yes. Organization plans include 10 seats, and you can add more at $199 per additional seat per year. Health System plans include 25 seats with additional seats at $149 each. Contact us for larger deployments.",
    },
    {
      question: "What kind of discounts are available?",
      answer:
        "Members receive discounts on EmPATH Summit registration (15–30% depending on tier), other behavioral health emergency conferences and events, and exclusive pricing from our vendor partners — including providers of therapeutic furniture, safety equipment, lighting solutions, and health IT platforms for your organization.",
    },
    {
      question: "Is the community board moderated?",
      answer:
        "Yes. The community board is moderated by the EmPATH consulting team to ensure high-quality, professional discussions. It is exclusively accessible to active members — no vendor sales pitches or spam.",
    },
    {
      question: "What is the refund and cancellation policy?",
      answer:
        "Annual memberships can be canceled at any time. We offer a full refund within the first 30 days. After 30 days, your membership remains active through the end of your billing period but will not auto-renew.",
    },
    {
      question: "Do I need to be running an EmPATH unit to join?",
      answer:
        "Not at all. The community serves the full spectrum of behavioral health emergency care. Whether you operate an EmPATH unit, run a crisis stabilization center, manage an emergency department, work in mobile crisis response, or are exploring how to start any of these programs — you’ll find valuable peers and resources here.",
    },
    {
      question:
        "I work in behavioral health emergencies but not in an EmPATH unit. Is this relevant for me?",
      answer:
        "Absolutely. Our community includes professionals from emergency departments, crisis stabilization units, mobile crisis teams, 988 call centers, and behavioral health urgent care. The principles of therapeutic environments, de-escalation, and patient-centered crisis care apply across all these settings. Many of our educational events and resources address behavioral health emergencies broadly.",
    },
  ];

  return (
    <section className="section section-alt" id="faq">
      <div className="mx-auto max-w-[var(--max-width)] px-6">
        <div className="section-header">
          <span className="section-label">FAQ</span>
          <h2>Common Questions</h2>
        </div>
        <div className="max-w-[740px] mx-auto">
          {faqs.map((faq, i) => (
            <FaqItem key={i} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`faq-item${open ? " open" : ""}`}>
      <button className="faq-question" onClick={() => setOpen(!open)}>
        {question}
        <span className="icon">+</span>
      </button>
      <div className="faq-answer">
        <p className="text-[color:var(--color-text-muted)] text-[0.95rem] leading-relaxed">
          {answer}
        </p>
      </div>
    </div>
  );
}
