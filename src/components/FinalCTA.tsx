"use client";

import React from "react";
import { Award } from "lucide-react";

interface FinalCTAProps {
  onEnroll: () => void;
}

export default function FinalCTA({ onEnroll }: FinalCTAProps) {
  return (
    <section className="section-padding" style={{ backgroundColor: "#FFFFFF" }}>
      <div className="container">
        <div className="final-cta-container">
          <div style={{ display: "inline-flex", padding: "10px", borderRadius: "50%", backgroundColor: "var(--accent-orange-light)", color: "var(--accent-orange)", marginBottom: "16px" }}>
            <Award size={32} />
          </div>

          <h2 className="cta-title">₹499 Today. ₹50,000+/Month Tomorrow.</h2>
          <p className="cta-subtext">
            Join 2,000+ students earning real money with Meta ads in just 7 days.
          </p>

          <button onClick={onEnroll} className="btn btn-primary" style={{ borderRadius: "9999px", padding: "16px 36px", fontSize: "1.1rem" }}>
            Start Your 7-Day Meta Ads Journey — ₹499
          </button>

          <div className="cta-urgency-note">
            ⚠️ Only ₹499 for next 15 minutes. Price increases to ₹4,999 after this week.
          </div>
        </div>
      </div>
    </section>
  );
}
