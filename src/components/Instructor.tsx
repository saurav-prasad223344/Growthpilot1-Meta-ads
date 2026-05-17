import React from "react";
import { Check } from "lucide-react";

export default function Instructor() {
  const credentials = [
    "2,000+ Students",
    "Real Results",
    "Proven System",
    "Personal Success",
  ];

  return (
    <section id="instructor" className="section-padding" style={{ backgroundColor: "#FFFFFF", borderTop: "1px solid var(--border-light)" }}>
      <div className="container">
        <div className="instructor-card">
          <div className="instructor-left">
            <div className="instructor-img-placeholder">SP</div>
            <h3 className="instructor-name">Saurav Prasad</h3>
            <span className="instructor-title">
              Founder, Meta Ads Mastery <br />
              Professional Meta Advertiser
            </span>
          </div>

          <div className="instructor-right">
            <span className="badge badge-purple" style={{ marginBottom: "12px" }}>Meet Your Mentor</span>
            <h2 style={{ fontSize: "2rem", marginBottom: "16px", color: "var(--text-main)" }}>
              Guided by a Professional Meta Ads Expert
            </h2>
            <p className="instructor-bio">
              I help people build sustainable income through Meta ads. I created this 7-day system because my students were asking: How can I start earning today, not someday? Now they do. And you can too.
            </p>
            <div className="instructor-badges">
              {credentials.map((badgeText, idx) => (
                <div key={idx} className="instructor-badge">
                  <Check size={14} style={{ color: "#22C55E", strokeWidth: 3 }} />
                  <span>{badgeText}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
