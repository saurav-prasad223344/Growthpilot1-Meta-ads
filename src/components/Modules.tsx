import React from "react";
import { DollarSign, Landmark, Layers, Award } from "lucide-react";

export default function Modules() {
  const courseModules = [
    {
      day: "DAY 1",
      title: "🆓 Meta Ads Basics & Account Setup",
      desc: "Learn Meta Business Suite, pixel setup, custom & lookalike audience creation, campaign structure, and bidding strategies.",
      earnings: "Foundation for earning",
      tags: ["#Beginner", "#Setup", "#Facebook", "#Instagram"],
    },
    {
      day: "DAY 2",
      title: "🎯 Advanced Targeting & Build First Campaign",
      desc: "Master detailed targeting options, create your first active campaign, set up tracking pixels, and launch your ads. EARN YOUR FIRST CLICKS.",
      earnings: "💰 Start seeing clicks & traffic (₹0-100 test spend)",
      tags: ["#Targeting", "#FirstCampaign", "#StartEarning"],
    },
    {
      day: "DAY 3",
      title: "✍️ Copywriting & Creative That Converts",
      desc: "Write compelling ad copy, create high-converting visual creatives, and master psychological purchase triggers. SCALE YOUR FIRST CAMPAIGN.",
      earnings: "💰 Scale to profitable - Make your first ₹100-500",
      tags: ["#Copywriting", "#Creative", "#ScaleCampaign"],
    },
    {
      day: "DAY 4",
      title: "📊 Optimize & Multiple Campaigns",
      desc: "Read ads manager analytics dashboard, optimize in real-time, prune underperforming ad sets, and create your 2nd & 3rd campaigns. MULTIPLY YOUR EARNINGS.",
      earnings: "💰 Run multiple profitable campaigns simultaneously",
      tags: ["#Optimization", "#MultiCampaign", "#Earnings"],
    },
    {
      day: "DAYS 5-7",
      title: "💰 Scale to ₹50,000+/Month & Business Model",
      desc: "Master horizontal & vertical scaling strategies, manage third-party client accounts, set up contract pricing models, and build your digital ads business. EARN PASSIVELY.",
      earnings: "💰 You can now earn ₹10,000-50,000+ per month",
      tags: ["#Scaling", "#Business", "#PassiveIncome"],
    },
  ];

  return (
    <section id="curriculum" className="section-padding" style={{ backgroundColor: "#FFFFFF", borderTop: "1px solid var(--border-light)" }}>
      <div className="container">
        <div className="text-center" style={{ marginBottom: "48px" }}>
          <span className="badge badge-purple">7-Day Complete System</span>
          <h2 className="section-title">Master &amp; Start Earning</h2>
          <p className="section-subtitle">
            Each day you learn one core skill. From Day 1 you start earning.
          </p>
        </div>

        <div className="modules-container">
          {courseModules.map((item, idx) => (
            <div key={idx} className="module-card">
              <div className="module-day">
                <span className="module-day-num">{item.day}</span>
                <span className="module-day-badge">Live Module</span>
              </div>
              <div className="module-content">
                <h3 className="module-title">{item.title}</h3>
                <p className="module-desc">{item.desc}</p>
                <div className="module-earnings">
                  <span>{item.earnings}</span>
                </div>
                <div className="module-tags">
                  {item.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="module-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
