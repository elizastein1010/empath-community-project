import Link from "next/link";

const vendors = [
  {
    name: "SafeWard Furniture",
    category: "Anti-Ligature Furnishings",
    description:
      "Industry-leading anti-ligature furniture designed specifically for behavioral health environments. SafeWard products meet all safety standards while maintaining a warm, residential aesthetic that supports therapeutic care.",
    discount: "10% off for EmPATH Community members",
    code: "EMPATH10",
    tags: ["Furniture", "Safety", "Unit Design"],
  },
  {
    name: "Circadia Lighting",
    category: "Circadian Lighting Systems",
    description:
      "Evidence-based circadian lighting solutions that support patient recovery and staff well-being. Programmable systems designed for 24-hour behavioral health observation environments with durable, anti-ligature fixtures.",
    discount: "15% off circadian lighting systems",
    code: "EMPATHLIGHT",
    tags: ["Lighting", "Unit Design", "Wellness"],
  },
  {
    name: "CalmSpace Technology",
    category: "Sensory Room Solutions",
    description:
      "Complete sensory room packages for de-escalation and therapeutic environments. Interactive projection, sound systems, and aromatherapy designed to reduce agitation and support patient-centered crisis care.",
    discount: "20% off sensory room packages",
    code: "EMPATHCALM",
    tags: ["Sensory", "De-escalation", "Technology"],
  },
];

export default function VendorsPage() {
  return (
    <>
      <div className="page-header">
        <div className="mx-auto max-w-[var(--max-width)] px-6">
          <span className="section-label">Partners</span>
          <h1>Vendor Directory</h1>
          <p className="text-[color:var(--color-text-muted)] mb-0">
            Vetted products and services for EmPATH units, emergency departments, and behavioral health crisis programs — with exclusive member discounts.
          </p>
        </div>
      </div>

      {/* Become a Vendor CTA */}
      <section className="section" style={{ paddingTop: 48, paddingBottom: 0 }}>
        <div className="mx-auto max-w-[var(--max-width)] px-6">
          <div className="discount-banner">
            <div>
              <h3 style={{ color: "#fff", fontSize: "1.5rem", marginBottom: 8 }}>List Your Company in the Vendor Directory</h3>
              <p style={{ color: "rgba(255,255,255,0.85)", marginBottom: 0, maxWidth: 480 }}>
                Reach EmPATH units and behavioral health programs nationwide. Vendor memberships include a dedicated page, newsletter ad placement, lecture spotlight, and click notifications when members view your profile.
              </p>
            </div>
            <div style={{ flexShrink: 0 }}>
              <Link href="/community#pricing" className="btn btn-white btn-lg">
                View Vendor Plans
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Vendor Tiers */}
      <section className="section" style={{ paddingTop: 48, paddingBottom: 0 }}>
        <div className="mx-auto max-w-[var(--max-width)] px-6">
          <span className="section-label block text-center">Vendor Membership</span>
          <h2 className="text-center mb-8">Tiered by Company Size</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-[640px] mx-auto">
            <div className="dash-card" style={{ border: "2px solid var(--color-warm)" }}>
              <div className="dash-card-body" style={{ padding: 28, textAlign: "center" }}>
                <span className="member-badge badge-premium" style={{ marginBottom: 12, display: "inline-block" }}>
                  Startup
                </span>
                <div style={{ fontSize: "2.5rem", fontWeight: 800, color: "var(--color-text)", lineHeight: 1 }}>
                  $1,000<span style={{ fontSize: "0.9rem", fontWeight: 400, color: "var(--color-text-muted)" }}>/year</span>
                </div>
                <p className="text-sm text-[color:var(--color-text-muted)] my-4">
                  For early-stage companies serving the behavioral health space. Application required.
                </p>
                <ul className="text-left text-sm text-[color:var(--color-text-muted)]" style={{ listStyle: "none", padding: 0, margin: "16px 0" }}>
                  <li style={{ padding: "6px 0", display: "flex", alignItems: "flex-start", gap: 8 }}>
                    <span style={{ color: "var(--color-success)", fontWeight: 700, flexShrink: 0 }}>&#10003;</span>
                    Dedicated vendor page with contact info
                  </li>
                  <li style={{ padding: "6px 0", display: "flex", alignItems: "flex-start", gap: 8 }}>
                    <span style={{ color: "var(--color-success)", fontWeight: 700, flexShrink: 0 }}>&#10003;</span>
                    Newsletter ad placement
                  </li>
                  <li style={{ padding: "6px 0", display: "flex", alignItems: "flex-start", gap: 8 }}>
                    <span style={{ color: "var(--color-success)", fontWeight: 700, flexShrink: 0 }}>&#10003;</span>
                    Click notifications when members view your profile
                  </li>
                </ul>
                <a href="mailto:empath@inflect.health?subject=Vendor%20Application%20-%20Startup" className="btn btn-primary btn-sm" style={{ width: "100%", justifyContent: "center" }}>
                  Apply Now
                </a>
              </div>
            </div>

            <div className="dash-card" style={{ border: "2px solid var(--color-warm)" }}>
              <div className="dash-card-body" style={{ padding: 28, textAlign: "center" }}>
                <span className="member-badge badge-premium" style={{ marginBottom: 12, display: "inline-block" }}>
                  Established
                </span>
                <div style={{ fontSize: "2.5rem", fontWeight: 800, color: "var(--color-text)", lineHeight: 1 }}>
                  $1,500<span style={{ fontSize: "0.9rem", fontWeight: 400, color: "var(--color-text-muted)" }}>/year</span>
                </div>
                <p className="text-sm text-[color:var(--color-text-muted)] my-4">
                  For established companies with products and services in the market.
                </p>
                <ul className="text-left text-sm text-[color:var(--color-text-muted)]" style={{ listStyle: "none", padding: 0, margin: "16px 0" }}>
                  <li style={{ padding: "6px 0", display: "flex", alignItems: "flex-start", gap: 8 }}>
                    <span style={{ color: "var(--color-success)", fontWeight: 700, flexShrink: 0 }}>&#10003;</span>
                    Everything in Startup, plus:
                  </li>
                  <li style={{ padding: "6px 0", display: "flex", alignItems: "flex-start", gap: 8 }}>
                    <span style={{ color: "var(--color-success)", fontWeight: 700, flexShrink: 0 }}>&#10003;</span>
                    10-minute vendor spotlight at quarterly lectures
                  </li>
                  <li style={{ padding: "6px 0", display: "flex", alignItems: "flex-start", gap: 8 }}>
                    <span style={{ color: "var(--color-success)", fontWeight: 700, flexShrink: 0 }}>&#10003;</span>
                    Featured placement in vendor directory
                  </li>
                </ul>
                <a href="mailto:empath@inflect.health?subject=Vendor%20Application%20-%20Established" className="btn btn-primary btn-sm" style={{ width: "100%", justifyContent: "center" }}>
                  Apply Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Vendors Get */}
      <section className="section" style={{ paddingTop: 48, paddingBottom: 0 }}>
        <div className="mx-auto max-w-[var(--max-width)] px-6">
          <span className="section-label block text-center">Vendor Benefits</span>
          <h2 className="text-center mb-8">What&apos;s Included</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="dash-card">
              <div className="dash-card-body" style={{ padding: 24, textAlign: "center" }}>
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="1.5" style={{ marginBottom: 12 }}>
                  <rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" />
                </svg>
                <h4 className="mb-2">Dedicated Vendor Page</h4>
                <p className="text-sm text-[color:var(--color-text-muted)] m-0">
                  Your own page in the directory with company description, products, contact info, and direct links to your website.
                </p>
              </div>
            </div>
            <div className="dash-card">
              <div className="dash-card-body" style={{ padding: 24, textAlign: "center" }}>
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--color-secondary)" strokeWidth="1.5" style={{ marginBottom: 12 }}>
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
                </svg>
                <h4 className="mb-2">Newsletter Ad</h4>
                <p className="text-sm text-[color:var(--color-text-muted)] m-0">
                  Featured placement in the monthly EmPATH Community newsletter reaching all active members.
                </p>
              </div>
            </div>
            <div className="dash-card">
              <div className="dash-card-body" style={{ padding: 24, textAlign: "center" }}>
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--color-teal)" strokeWidth="1.5" style={{ marginBottom: 12 }}>
                  <polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" />
                </svg>
                <h4 className="mb-2">Lecture Spotlight</h4>
                <p className="text-sm text-[color:var(--color-text-muted)] m-0">
                  10-minute vendor spotlight during quarterly expert lectures — present your product to the full member audience.
                </p>
              </div>
            </div>
            <div className="dash-card">
              <div className="dash-card-body" style={{ padding: 24, textAlign: "center" }}>
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--color-warm)" strokeWidth="1.5" style={{ marginBottom: 12 }}>
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
                <h4 className="mb-2">Click Notifications</h4>
                <p className="text-sm text-[color:var(--color-text-muted)] m-0">
                  Get notified when members view your vendor page and click through to your contact info or website.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vendor Listings */}
      <section className="section" style={{ paddingTop: 48 }}>
        <div className="mx-auto max-w-[var(--max-width)] px-6">
          <span className="section-label block text-center">Directory</span>
          <h2 className="text-center mb-8">Featured Vendors</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {vendors.map((vendor) => (
              <div key={vendor.name} className="dash-card">
                <div className="dash-card-body" style={{ padding: 28 }}>
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <h3 className="font-sans font-bold text-lg" style={{ color: "var(--color-primary-dark)", marginBottom: 4 }}>
                        {vendor.name}
                      </h3>
                      <span className="text-sm font-semibold" style={{ color: "var(--color-primary)" }}>
                        {vendor.category}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-[color:var(--color-text-muted)] leading-relaxed mb-4">
                    {vendor.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {vendor.tags.map((tag) => (
                      <span key={tag} className="event-tag tag-education">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div style={{ background: "var(--color-bg-alt)", borderRadius: "var(--radius-md)", padding: 12 }}>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-[color:var(--color-text-muted)]">{vendor.discount}</span>
                      <strong className="text-sm" style={{ color: "var(--color-primary)" }}>
                        Code: {vendor.code}
                      </strong>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <p className="text-[color:var(--color-text-muted)] mb-4">
              Don&apos;t see what you need? We&apos;re growing the directory. If you&apos;re a vendor serving the EmPATH community, we&apos;d love to hear from you.
            </p>
            <a href="mailto:empath@inflect.health?subject=Vendor%20Inquiry" className="btn btn-outline">
              Contact Us About Vendor Membership
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
