import Link from "next/link";
import BrandLine from "./BrandLine";

export default function Footer() {
  return (
    <footer className="site-footer">
      <BrandLine thin style={{ margin: "0 0 40px 0" }} />
      <div className="mx-auto max-w-[var(--max-width)] px-6">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="logo">
              <div className="logo-mark">
                <img src="/images/empath-logo.png" alt="EmPATH" />
              </div>
              EmPATH <span>Community</span>
            </Link>
            <p className="text-sm leading-relaxed text-white/50 max-w-[280px]">
              A membership community for behavioral health emergency
              professionals — from EmPATH units and emergency departments to
              crisis stabilization programs. Powered by EmPATH Consulting.
            </p>
          </div>
          <div className="footer-col">
            <h4 className="text-white font-sans text-xs font-bold uppercase tracking-wider mb-4">
              Platform
            </h4>
            <ul className="list-none p-0">
              <li className="mb-2">
                <Link
                  href="/"
                  className="text-white/50 text-sm hover:text-white"
                >
                  Home
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  href="/events"
                  className="text-white/50 text-sm hover:text-white"
                >
                  Events
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  href="/community"
                  className="text-white/50 text-sm hover:text-white"
                >
                  Community
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  href="/vendors"
                  className="text-white/50 text-sm hover:text-white"
                >
                  Vendors
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  href="/dashboard"
                  className="text-white/50 text-sm hover:text-white"
                >
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4 className="text-white font-sans text-xs font-bold uppercase tracking-wider mb-4">
              Resources
            </h4>
            <ul className="list-none p-0">
              <li className="mb-2">
                <a
                  href="https://empathunits.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/50 text-sm hover:text-white"
                >
                  EmPATH Consulting
                </a>
              </li>
              <li className="mb-2">
                <a
                  href="https://empathunits.com/empath-summit/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/50 text-sm hover:text-white"
                >
                  EmPATH Summit 2026
                </a>
              </li>
              <li className="mb-2">
                <a
                  href="https://empathunits.com/articles/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/50 text-sm hover:text-white"
                >
                  Articles
                </a>
              </li>
              <li className="mb-2">
                <a
                  href="https://empathunits.com/contact-us"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/50 text-sm hover:text-white"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4 className="text-white font-sans text-xs font-bold uppercase tracking-wider mb-4">
              Legal
            </h4>
            <ul className="list-none p-0">
              <li className="mb-2">
                <a href="#" className="text-white/50 text-sm hover:text-white">
                  Privacy Policy
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white/50 text-sm hover:text-white">
                  Terms of Use
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white/50 text-sm hover:text-white">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom border-t border-white/10 pt-6 flex justify-between items-center text-xs text-white/35">
          <span>&copy; 2026 EmPATH Consulting. All rights reserved.</span>
          <div className="footer-powered flex items-center gap-1.5">
            Powered by{" "}
            <strong className="text-white/60">EmPATH Consulting</strong>
          </div>
        </div>
      </div>
    </footer>
  );
}
