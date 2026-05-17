import React from "react";
import { Mail, Phone } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div>
            <div className="footer-logo">
              <span style={{ color: "var(--text-main)" }}>GrowthPilot</span>
              <span style={{ color: "var(--accent-orange)", fontWeight: 900 }}>1</span> Mastery
            </div>
            <p className="footer-tagline">
              Run Profitable Ads. Earn Real Money. In 7 Days. Complete step-by-step framework taught by professionals.
            </p>
          </div>

          {/* Column 1: Legal Links */}
          <div>
            <h4 className="footer-column-title">Company Links</h4>
            <ul className="footer-links">
              <li>
                <Link href="/privacy" className="footer-link">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="footer-link">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/refund" className="footer-link">
                  Refund Policy
                </Link>
              </li>
              <li>
                <a href="#faq" className="footer-link">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Contact Info */}
          <div>
            <h4 className="footer-column-title">Get In Touch</h4>
            <div className="footer-contact-item">
              <Mail size={16} />
              <a href="mailto:growthpilot.in@gmail.com" className="footer-link">
                growthpilot.in@gmail.com
              </a>
            </div>
            <div className="footer-contact-item">
              <Phone size={16} />
              <a href="tel:+919122257780" className="footer-link">
                +91 91222 57780
              </a>
            </div>

            {/* Socials */}
            <div className="footer-socials" style={{ marginTop: "16px" }}>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="footer-social-btn"
                aria-label="YouTube channel"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" style={{ display: "block" }}>
                  <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="footer-social-btn"
                aria-label="Instagram profile"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a
                href="https://telegram.org"
                target="_blank"
                rel="noreferrer"
                className="footer-social-btn"
                aria-label="Telegram channel"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" style={{ display: "block" }}>
                  <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.56 8.18l-1.92 9.07c-.14.65-.53.81-1.08.5l-2.93-2.16-1.41 1.36c-.16.16-.29.29-.6.29l.21-2.98 5.43-4.91c.24-.21-.05-.33-.37-.12l-6.72 4.23-2.89-.9c-.63-.2-.64-.63.13-.93l11.28-4.35c.52-.19.98.12.81.91z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="footer-copyright">
          © 2025 Meta Ads Mastery. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
