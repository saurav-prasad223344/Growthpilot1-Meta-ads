import React from "react";

export default function Problems() {
  const problemCards = [
    {
      emoji: "💸",
      title: "Agencies charge ₹50,000+ per campaign",
      desc: "Hiring marketing agencies is extremely expensive and drains your margins before you even generate your first profit.",
    },
    {
      emoji: "😵",
      title: "Scattered & outdated tutorials",
      desc: "Free online videos are disorganized, lack a cohesive structure, and teach strategies that don't work with current algorithms.",
    },
    {
      emoji: "🤖",
      title: "Can't find the right audience",
      desc: "Wasting time guessing targeting filters, leading to showing your ads to people who have zero interest in buying your product.",
    },
    {
      emoji: "😞",
      title: "Spend money with zero sales",
      desc: "Running campaigns that get clicks but fail to convert visitors into buyers, leaving you with negative ROI and budget loss.",
    },
  ];

  return (
    <section id="problems" className="section-padding" style={{ backgroundColor: "#FFFFFF" }}>
      <div className="container">
        <div className="text-center" style={{ marginBottom: "48px" }}>
          <h2 className="section-title">Struggling to Make Money Online?</h2>
          <p className="section-subtitle" style={{ marginBottom: 0 }}>
            Most people fail because they don't have a proven system
          </p>
        </div>

        <div className="problems-grid">
          {problemCards.map((card, idx) => (
            <div key={idx} className="problem-card">
              <span className="problem-emoji">{card.emoji}</span>
              <h3 className="problem-title">{card.title}</h3>
              <p className="problem-desc">{card.desc}</p>
            </div>
          ))}
        </div>

        <div className="problems-bottom-container">
          <div className="problems-bottom-bar">
            Meta Ads Mastery fixes ALL of this — in just 7 days for ₹499
          </div>
        </div>
      </div>
    </section>
  );
}
