"use client";

import React from "react";
import { Check, ShieldCheck } from "lucide-react";

interface PricingProps {
  onEnroll: () => void;
}

export default function Pricing({ onEnroll }: PricingProps) {
  const features = [
    "5 Complete Day Modules",
    "30+ Hours Video Content",
    "Lifetime Access (watch anytime)",
    "Start Earning From Day 1",
    "Certificate of Completion",
    "Private Student WhatsApp Community",
    "Free Future Updates",
    "Hindi + English Content",
    "30-Day Money Back Guarantee",
  ];

  return (
    <section id="pricing" className="section-padding pricing-section" style={{ borderTop: "1px solid var(--border-light)" }}>
      {/* Glow backgrounds */}
      <div className="pricing-glow-bg" />

      <div className="container" style={{ position: "relative", zIndex: 10 }}>
        <div className="text-center" style={{ marginBottom: "48px" }}>
          <span className="badge">Simple Plans</span>
          <h2 className="section-title">Simple Pricing. Lifetime Value.</h2>
          <p className="section-subtitle">
            Get instant, life-long access to the complete 7-day system. No monthly fees.
          </p>
        </div>

        <div className="pricing-card">
          {/* Launch Offer Badge */}
          <div className="pricing-badge">🔥 LAUNCH OFFER</div>

          <h3 className="pricing-title text-semibold">
            Meta Ads Mastery - 7 Day Complete System
          </h3>

          <div className="pricing-cost-row">
            <span className="pricing-old">₹4,999</span>
            <span className="pricing-new">₹499</span>
            <span className="pricing-only">ONLY</span>
          </div>

          <div className="pricing-save-tag">
            ✅ Save ₹4,500 today — Price increases to ₹4,999 soon!
          </div>

          <ul className="pricing-features">
            {features.map((feature, idx) => (
              <li key={idx} className="pricing-feature">
                <Check size={16} strokeWidth={3} />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <button onClick={onEnroll} className="btn btn-primary btn-full" style={{ fontSize: "1.1rem", padding: "16px 0" }}>
            Enroll Now — Just ₹499
          </button>

          <div className="pricing-secure-footer">
            <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
              <ShieldCheck size={16} style={{ color: "#16A34A" }} />
              🔒 Secure payment via UPI, Cards, Net Banking, Wallets
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
