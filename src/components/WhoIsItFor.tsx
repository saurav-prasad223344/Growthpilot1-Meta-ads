import React from "react";
import { Zap, Clock, ShieldAlert, Award } from "lucide-react";

export default function WhoIsItFor() {
  const categories = [
    {
      icon: <Zap size={24} />,
      title: "Learn Meta Ads Fast",
      desc: "Get a highly-structured 7-day curriculum that skips all the fluff and directly teaches you conversion strategies.",
    },
    {
      icon: <Clock size={24} />,
      title: "Start Earning Immediately",
      desc: "Implement your campaigns alongside the modules and see live clicks, leads, and earnings from Day 1.",
    },
    {
      icon: <Award size={24} />,
      title: "Build Sustainable Income",
      desc: "Develop a recurring income stream of ₹10,000 - ₹50,000+ per month by managing ads for high-paying clients.",
    },
    {
      icon: <ShieldAlert size={24} />,
      title: "Never Take Another Job",
      desc: "Acquire a high-income skill that guarantees personal autonomy, work-from-home comfort, and financial freedom.",
    },
  ];

  return (
    <section id="who-is-it-for" className="section-padding" style={{ backgroundColor: "#F9FAFB", borderTop: "1px solid var(--border-light)" }}>
      <div className="container">
        <div className="text-center" style={{ marginBottom: "48px" }}>
          <h2 className="section-title">Perfect Course For Anyone Who Wants To:</h2>
          <p className="section-subtitle">
            Skip the learning curve and start acquiring real, monetizable skills today.
          </p>
        </div>

        <div className="for-grid">
          {categories.map((card, idx) => (
            <div key={idx} className="for-card">
              <div style={{ color: "var(--accent-purple)", marginBottom: "16px" }}>
                {card.icon}
              </div>
              <h3 className="for-title">{card.title}</h3>
              <p className="for-desc">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
