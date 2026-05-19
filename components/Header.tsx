"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/events", label: "Events" },
    { href: "/community", label: "Community" },
    { href: "/vendors", label: "Vendors" },
    { href: "/dashboard", label: "Dashboard" },
  ];

  return (
    <header
      className="site-header"
      style={{
        top: 4,
        boxShadow: scrolled ? "0 2px 12px rgba(0,0,0,0.08)" : "none",
      }}
    >
      <div className="header-inner">
        <Link href="/" className="logo">
          <div className="logo-mark">
            <img src="/images/empath-logo.png" alt="EmPATH" />
          </div>
          EmPATH <span>Community</span>
        </Link>
        <nav>
          <ul className={`nav-links${mobileOpen ? " open" : ""}`} id="navLinks">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={pathname === item.href ? "active" : ""}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="nav-cta">
              <Link
                href="/#pricing"
                className="btn btn-accent btn-sm"
                onClick={() => setMobileOpen(false)}
              >
                Join Now
              </Link>
            </li>
          </ul>
        </nav>
        <button
          className="mobile-menu-btn"
          aria-label="Toggle navigation"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M3 12h18M3 6h18M3 18h18" />
          </svg>
        </button>
      </div>
    </header>
  );
}
