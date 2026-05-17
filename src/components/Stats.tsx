import React from "react";

export default function Stats() {
  return (
    <section className="stats-bar">
      <div className="container">
        <div className="stats-grid">
          <div className="stat-column">
            <div className="stat-number">2,000+</div>
            <div className="stat-label">Students Earning</div>
          </div>
          <div className="stat-column">
            <div className="stat-number">4.9★</div>
            <div className="stat-label">Average Rating</div>
          </div>
          <div className="stat-column">
            <div className="stat-number">7</div>
            <div className="stat-label">Days to Master</div>
          </div>
          <div className="stat-column">
            <div className="stat-number">₹499</div>
            <div className="stat-label">Launch Price Only</div>
          </div>
        </div>
      </div>
    </section>
  );
}
