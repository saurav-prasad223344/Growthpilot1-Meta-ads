"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "Do I need any paid ads experience?",
      a: "No! This course is designed from scratch for absolute beginners. We start from the absolute ground zero and teach you every setting, framework, and strategy step by step.",
    },
    {
      q: "Can I really earn money on day 1?",
      a: "Yes! By the end of Day 1, you will have your first professional campaign structure live and ready. Many students see active traffic and clicks starting on Day 1 itself.",
    },
    {
      q: "How long does it take to see real earnings?",
      a: "Most committed students see their first profitable test earnings of ₹100-500 by Day 3. By Day 7, they are running multiple optimized campaigns and starting client outreach.",
    },
    {
      q: "Will I really earn ₹50,000/month?",
      a: "Yes, if you apply the scaling and client-closing models taught in Days 5-7. Our students are successfully earning anywhere from ₹10,000 to over ₹50,000+ monthly.",
    },
    {
      q: "Is there a refund policy?",
      a: "Yes! We offer a 100% 30-day money-back guarantee. If you are not satisfied with the course for any reason, simply email us and get a full refund. No questions asked.",
    },
    {
      q: "When will I get course access?",
      a: "INSTANT! As soon as your payment of ₹499 is successful, you get immediate redirected login access to all day modules and bonuses so you can start learning right away.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="section-padding" style={{ backgroundColor: "#FFFFFF", borderTop: "1px solid var(--border-light)" }}>
      <div className="container">
        <div className="text-center" style={{ marginBottom: "48px" }}>
          <span className="badge">Questions?</span>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">
            Everything you need to know about the course and student platform.
          </p>
        </div>

        <div className="faq-container">
          {faqs.map((faq, idx) => {
            const isActive = activeIndex === idx;
            return (
              <div key={idx} className={`faq-item ${isActive ? "active" : ""}`}>
                <button className="faq-trigger" onClick={() => toggleFAQ(idx)} aria-expanded={isActive}>
                  <span>{faq.q}</span>
                  <ChevronDown className="faq-icon" size={18} />
                </button>
                <div
                  className="faq-content"
                  style={{
                    maxHeight: isActive ? "200px" : "0px",
                  }}
                >
                  <div className="faq-content-inner">{faq.a}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
