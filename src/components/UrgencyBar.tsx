"use client";

import React, { useState, useEffect } from "react";

export default function UrgencyBar() {
  const [timeLeft, setTimeLeft] = useState(15 * 60); // 15 minutes in seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          return 15 * 60; // Reset back to 15 minutes
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => {
    return num.toString().padStart(2, "0");
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <section className="urgency-bar" aria-label="Urgency Banner">
      <div className="container urgency-container">
        <span className="urgency-text">
          ⏳ LAUNCH OFFER ENDING SOON — Price goes to ₹4,999 next week!
        </span>
        <div className="urgency-timer">
          <span className="timer-label">OFFER ENDS IN</span>
          <span className="timer-nums">
            {formatNumber(minutes)} : {formatNumber(seconds)}
          </span>
        </div>
      </div>
    </section>
  );
}
