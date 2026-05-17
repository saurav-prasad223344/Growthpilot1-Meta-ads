"use client";

import React, { useState } from "react";
import { Sparkles, Play, ShieldCheck, Clock, CheckCircle2, TrendingUp, X } from "lucide-react";

interface HeroProps {
  onEnroll: () => void;
}

export default function Hero({ onEnroll }: HeroProps) {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <section id="home" className="section-padding" style={{ paddingTop: "120px", position: "relative", overflow: "hidden" }}>
      {/* Subtle background graphics */}
      <div style={{ position: "absolute", top: "10%", right: "-5%", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(249,115,22,0.05) 0%, rgba(255,255,255,0) 70%)", zIndex: 1, pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "10%", left: "-5%", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(124,58,237,0.05) 0%, rgba(255,255,255,0) 70%)", zIndex: 1, pointerEvents: "none" }} />

      <div className="container" style={{ zIndex: 5 }}>
        <div className="hero-grid">
          {/* Hero Left Content */}
          <div className="hero-left">
            <span className="badge">
              <Sparkles size={14} style={{ color: "var(--accent-orange)" }} />
              India's #1 Meta Ads Course
            </span>

            <h1 className="hero-title">
              Learn Meta Ads in 7 Days <br />
              <span className="orange-text">Start Earning From Day 1</span>
            </h1>

            <p className="hero-subtitle">
              Complete Meta Ads system taught step-by-step. Master ad campaigns from zero, build high-converting copywriting creatives, and start earning real money immediately. Join 2,000+ successful students.
            </p>

            <div className="hero-buttons">
              <button onClick={onEnroll} className="btn btn-primary">
                Enroll Now — ₹499
              </button>
              <button onClick={() => setShowPreview(true)} className="btn btn-secondary">
                <Play size={16} fill="currentColor" />
                Watch Free Preview
              </button>
            </div>

            <div className="hero-trust-badges">
              <span className="hero-trust-badge">
                <CheckCircle2 size={16} style={{ color: "#22C55E" }} />
                7-Day Course
              </span>
              <span className="hero-trust-badge">
                <CheckCircle2 size={16} style={{ color: "#22C55E" }} />
                Instant Access
              </span>
              <span className="hero-trust-badge">
                <CheckCircle2 size={16} style={{ color: "#22C55E" }} />
                30-Day Refund
              </span>
              <span className="hero-trust-badge">
                <CheckCircle2 size={16} style={{ color: "#22C55E" }} />
                Hindi + English
              </span>
            </div>
          </div>

          {/* Hero Right: Device Mockup */}
          <div className="hero-right">
            <div className="earnings-mockup">
              <div className="mockup-header">
                <span className="mockup-title">Meta Ads Earnings</span>
                <span className="mockup-status" />
              </div>

              <div className="mockup-card">
                <div className="mockup-card-label">Total Student Earnings</div>
                <div className="mockup-card-value">₹54,230.00</div>
                <div className="mockup-card-sub">
                  <TrendingUp size={12} style={{ color: "#22C55E" }} />
                  +142% Increase this week
                </div>
              </div>

              <div className="mockup-graph">
                <div className="mockup-bars">
                  <div className="mockup-bar" style={{ height: "40%" }} />
                  <div className="mockup-bar" style={{ height: "55%" }} />
                  <div className="mockup-bar" style={{ height: "45%" }} />
                  <div className="mockup-bar" style={{ height: "70%" }} />
                  <div className="mockup-bar active" style={{ height: "85%" }} />
                  <div className="mockup-bar active" style={{ height: "95%" }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.6rem", color: "#64748B" }}>
                  <span>Mon</span>
                  <span>Tue</span>
                  <span>Wed</span>
                  <span>Thu</span>
                  <span>Fri</span>
                  <span>Today</span>
                </div>
              </div>

              <div className="mockup-stats-grid" style={{ marginTop: "16px" }}>
                <div className="mockup-mini-card">
                  <div className="mockup-mini-label">Active Campaigns</div>
                  <div className="mockup-mini-val">4 Live</div>
                </div>
                <div className="mockup-mini-card">
                  <div className="mockup-mini-label">Average ROI</div>
                  <div className="mockup-mini-val">4.8x ROI</div>
                </div>
              </div>
            </div>

            {/* Floating Badges */}
            <div className="floating-icon float-1">
              <span style={{ fontSize: "1.25rem" }}>🚀</span>
            </div>
            <div className="floating-icon float-2">
              <span style={{ fontSize: "1.25rem" }}>📊</span>
            </div>
            <div className="floating-icon float-3">
              <span style={{ fontSize: "1.25rem" }}>💰</span>
            </div>
          </div>
        </div>
      </div>

      {/* Watch Free Preview Modal */}
      {showPreview && (
        <div className="modal-overlay" onClick={() => setShowPreview(false)}>
          <div className="modal-card" style={{ maxWidth: "680px", padding: "16px" }} onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" style={{ top: "10px", right: "10px", color: "#FFFFFF", zIndex: 100 }} onClick={() => setShowPreview(false)}>
              <X size={24} />
            </button>
            <div style={{ width: "100%", aspectRatio: "16/9", position: "relative", borderRadius: "12px", overflow: "hidden", background: "#000" }}>
              <iframe
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="Meta Ads Mastery Course Preview"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ width: "100%", height: "100%", border: "none" }}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
