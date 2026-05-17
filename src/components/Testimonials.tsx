"use client";

import React, { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, Play, Star, MessageSquare } from "lucide-react";

export default function Testimonials() {
  const [windowWidth, setWindowWidth] = useState(1200); // Default to desktop during SSR

  // Resizing listener to calculate slides dynamically
  useEffect(() => {
    if (typeof window !== "undefined") {
      setWindowWidth(window.innerWidth);
      const handleResize = () => setWindowWidth(window.innerWidth);
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, []);

  // Compute maximum index based on responsive visibility
  const getMaxIndex = () => {
    if (windowWidth < 576) return 2; // Mobile: 1 card shown, 2 pages slideable
    if (windowWidth < 991) return 1; // Tablet: 2 cards shown, 1 page slideable
    return 0; // Desktop: 3 cards shown, all visible (0 slide pages)
  };

  // Math helper for carousel translation
  const getTranslation = (index: number) => {
    const gap = 24; // matches global CSS gap
    const max = getMaxIndex();
    const activeIndex = Math.min(index, max); // constraint safeguard

    if (windowWidth < 576) {
      return `calc(-${activeIndex} * (100% + ${gap}px))`;
    } else if (windowWidth < 991) {
      return `calc(-${activeIndex} * (50% + ${gap / 2}px))`;
    } else {
      return "0px";
    }
  };

  // Sizing and coloring rule for the gold/orange navigation arrows
  const getArrowStyle = (side: "left" | "right"): React.CSSProperties => {
    const size = windowWidth < 768 ? "48px" : "32px";
    const offset = windowWidth < 768 ? "-6px" : "-16px";
    return {
      width: size,
      height: size,
      backgroundColor: "var(--accent-orange)",
      color: "#FFFFFF",
      border: "none",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      boxShadow: "0 4px 10px rgba(249, 115, 22, 0.4)",
      zIndex: 10,
      position: "absolute",
      top: "50%",
      transform: "translateY(-50%)",
      left: side === "left" ? offset : "auto",
      right: side === "right" ? offset : "auto",
      transition: "all 0.3s ease",
    };
  };

  // ==========================================
  // PART A: WHATSAPP PROOFS CAROUSEL STATE
  // ==========================================
  const [waIndex, setWaIndex] = useState(0);

  const handleWaPrev = () => {
    const max = getMaxIndex();
    if (max === 0) return;
    setWaIndex((prev) => (prev === 0 ? max : prev - 1));
  };

  const handleWaNext = () => {
    const max = getMaxIndex();
    if (max === 0) return;
    setWaIndex((prev) => (prev === max ? 0 : prev + 1));
  };

  // Touch Swipe for WhatsApp Cards
  const [waTouchStart, setWaTouchStart] = useState<number | null>(null);
  const [waTouchEnd, setWaTouchEnd] = useState<number | null>(null);

  const handleWaTouchStart = (e: React.TouchEvent) => {
    setWaTouchStart(e.targetTouches[0].clientX);
  };

  const handleWaTouchMove = (e: React.TouchEvent) => {
    setWaTouchEnd(e.targetTouches[0].clientX);
  };

  const handleWaTouchEnd = () => {
    if (!waTouchStart || !waTouchEnd) return;
    const distance = waTouchStart - waTouchEnd;
    if (distance > 50) {
      handleWaNext(); // Swipe left (next)
    } else if (distance < -50) {
      handleWaPrev(); // Swipe right (prev)
    }
    setWaTouchStart(null);
    setWaTouchEnd(null);
  };

  // ==========================================
  // PART B: VIDEO TESTIMONIALS CAROUSEL STATE
  // ==========================================
  const [vidIndex, setVidIndex] = useState(0);

  const handleVidPrev = () => {
    const max = getMaxIndex();
    if (max === 0) return;
    setVidIndex((prev) => (prev === 0 ? max : prev - 1));
  };

  const handleVidNext = () => {
    const max = getMaxIndex();
    if (max === 0) return;
    setVidIndex((prev) => (prev === max ? 0 : prev + 1));
  };

  // Touch Swipe for Video Cards
  const [vidTouchStart, setVidTouchStart] = useState<number | null>(null);
  const [vidTouchEnd, setVidTouchEnd] = useState<number | null>(null);

  const handleVidTouchStart = (e: React.TouchEvent) => {
    setVidTouchStart(e.targetTouches[0].clientX);
  };

  const handleVidTouchMove = (e: React.TouchEvent) => {
    setVidTouchEnd(e.targetTouches[0].clientX);
  };

  const handleVidTouchEnd = () => {
    if (!vidTouchStart || !vidTouchEnd) return;
    const distance = vidTouchStart - vidTouchEnd;
    if (distance > 50) {
      handleVidNext(); // Swipe left (next)
    } else if (distance < -50) {
      handleVidPrev(); // Swipe right (prev)
    }
    setVidTouchStart(null);
    setVidTouchEnd(null);
  };

  // ==========================================
  // PART C: TEXT REVIEW GRID DATA
  // ==========================================
  const textTestimonials = [
    {
      stars: 5,
      quote: "Made ₹25,000 in my first 7 days running Meta ads. Couldn't believe how fast I could earn.",
      avatar: "RS",
      name: "Rahul Sharma",
      age: 21,
      city: "Delhi",
    },
    {
      stars: 5,
      quote: "Day 3: Already profitable. By day 7 I had 3 clients. This is life-changing.",
      avatar: "PM",
      name: "Priya Mehta",
      age: 23,
      city: "Mumbai",
    },
    {
      stars: 5,
      quote: "मुझे 7 दिन में Meta ads सीख आ गया। Ab har mahine ₹15,000 earn kar raha hoon.",
      avatar: "AV",
      name: "Arjun Verma",
      age: 19,
      city: "Lucknow",
    },
    {
      stars: 5,
      quote: "Reduced my ad spend by 40% and increased ROI by 200%. Now managing 5 client accounts.",
      avatar: "SP",
      name: "Sneha Patel",
      age: 26,
      city: "Ahmedabad",
    },
    {
      stars: 5,
      quote: "Best ₹499 I ever spent. Built complete ads agency from this course. ₹50,000+/month now.",
      avatar: "MI",
      name: "Mohammed Irfan",
      age: 28,
      city: "Hyderabad",
    },
    {
      stars: 5,
      quote: "My boss gave me 50% salary increase after seeing these Meta ads results. Total game-changer.",
      avatar: "AS",
      name: "Anjali Singh",
      age: 22,
      city: "Pune",
    },
  ];

  return (
    <section id="reviews" className="section-padding testimonials-section" style={{ borderTop: "1px solid var(--border-light)" }}>
      <div className="container">
        
        {/* ==================================================== */}
        {/* PART A: EARNING SCREENSHOTS (WhatsApp Proofs) */}
        {/* ==================================================== */}
        <div style={{ marginBottom: "64px", position: "relative" }}>
          <div className="text-center" style={{ marginBottom: "32px" }}>
            <span className="badge">Student Earning Proofs</span>
            <h2 className="section-title">Our Happy Students Earning Real Money!</h2>
            <p className="section-subtitle testimonials-subheading" style={{ marginBottom: 0 }}>
              We value your input and are committed to continuous improvement.
            </p>
          </div>

          <div className="carousel-outer">
            {getMaxIndex() > 0 && (
              <>
                <button
                  style={getArrowStyle("left")}
                  onClick={handleWaPrev}
                  className="carousel-arrow-btn"
                  aria-label="Previous proof"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  style={getArrowStyle("right")}
                  onClick={handleWaNext}
                  className="carousel-arrow-btn"
                  aria-label="Next proof"
                >
                  <ArrowRight size={16} />
                </button>
              </>
            )}

            <div
              className="carousel-container"
              onTouchStart={handleWaTouchStart}
              onTouchMove={handleWaTouchMove}
              onTouchEnd={handleWaTouchEnd}
            >
              <div
                className="carousel-track"
                style={{
                  transform: `translateX(${getTranslation(waIndex)})`,
                  transition: "transform 0.3s ease",
                }}
              >
                {/* Earning Card 1 */}
                <div
                  className={`whatsapp-card ${waIndex === 0 ? "active" : ""}`}
                  style={{
                    border: waIndex === 0 ? "2px solid var(--accent-orange)" : "1px solid rgba(255,255,255,0.05)",
                    transform: waIndex === 0 ? "scale(1.02)" : "scale(1)",
                    boxShadow: waIndex === 0 ? "var(--shadow-orange-glow)" : "none",
                    transition: "all 0.3s ease",
                  }}
                >
                  <div className="whatsapp-card-inner">
                    <MessageSquare size={32} style={{ color: "#22C55E" }} />
                    <h4 className="whatsapp-mock-title">WhatsApp Proof #1</h4>
                    <p style={{ color: "#888", fontSize: "0.85rem", lineHeight: "1.4" }}>
                      &quot;Bhai, Day 3 campaign se 12 order aa gaye! Profit ₹2,400 cross ho gaya! Thanks Saurav.&quot;
                    </p>
                    <div style={{ background: "rgba(34, 197, 94, 0.1)", color: "#22C55E", padding: "6px 12px", borderRadius: "6px", fontSize: "0.8rem", fontWeight: 700 }}>
                      ⚡ Client Earning Proof
                    </div>
                  </div>
                </div>

                {/* Earning Card 2 */}
                <div
                  className={`whatsapp-card ${waIndex === 1 ? "active" : ""}`}
                  style={{
                    border: waIndex === 1 ? "2px solid var(--accent-orange)" : "1px solid rgba(255,255,255,0.05)",
                    transform: waIndex === 1 ? "scale(1.02)" : "scale(1)",
                    boxShadow: waIndex === 1 ? "var(--shadow-orange-glow)" : "none",
                    transition: "all 0.3s ease",
                  }}
                >
                  <div className="whatsapp-card-inner">
                    <MessageSquare size={32} style={{ color: "#22C55E" }} />
                    <h4 className="whatsapp-mock-title">WhatsApp Proof #2</h4>
                    <p style={{ color: "#888", fontSize: "0.85rem", lineHeight: "1.4" }}>
                      &quot;Got my first local agency client today! Charging ₹15,000 for ad management. Day 5 rules work perfectly.&quot;
                    </p>
                    <div style={{ background: "rgba(34, 197, 94, 0.1)", color: "#22C55E", padding: "6px 12px", borderRadius: "6px", fontSize: "0.8rem", fontWeight: 700 }}>
                      ⚡ Agency Client Closed
                    </div>
                  </div>
                </div>

                {/* Earning Card 3 */}
                <div
                  className={`whatsapp-card ${waIndex === 2 ? "active" : ""}`}
                  style={{
                    border: waIndex === 2 ? "2px solid var(--accent-orange)" : "1px solid rgba(255,255,255,0.05)",
                    transform: waIndex === 2 ? "scale(1.02)" : "scale(1)",
                    boxShadow: waIndex === 2 ? "var(--shadow-orange-glow)" : "none",
                    transition: "all 0.3s ease",
                  }}
                >
                  <div className="whatsapp-card-inner">
                    <MessageSquare size={32} style={{ color: "#22C55E" }} />
                    <h4 className="whatsapp-mock-title">WhatsApp Proof #3</h4>
                    <p style={{ color: "#888", fontSize: "0.85rem", lineHeight: "1.4" }}>
                      &quot;Total ROI has hit 5.2x on my dropshipping store! Campaign scale worked on Day 4. ₹45K revenue generated!&quot;
                    </p>
                    <div style={{ background: "rgba(34, 197, 94, 0.1)", color: "#22C55E", padding: "6px 12px", borderRadius: "6px", fontSize: "0.8rem", fontWeight: 700 }}>
                      ⚡ Dropshipping 5.2x ROI
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ==================================================== */}
        {/* PART B: VIDEO TESTIMONIALS */}
        {/* ==================================================== */}
        <div style={{ marginBottom: "64px", borderTop: "1px solid var(--border-light)", paddingTop: "64px", position: "relative" }}>
          <div className="text-center" style={{ marginBottom: "32px" }}>
            <span className="badge badge-purple">Video Success Stories</span>
            <h2 className="section-title">What Our Students Are Saying!</h2>
            <p className="section-subtitle testimonials-subheading" style={{ marginBottom: 0 }}>
              Hear directly from students who transformed their income in 7 days.
            </p>
          </div>

          <div className="carousel-outer">
            {getMaxIndex() > 0 && (
              <>
                <button
                  style={getArrowStyle("left")}
                  onClick={handleVidPrev}
                  className="carousel-arrow-btn"
                  aria-label="Previous video"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  style={getArrowStyle("right")}
                  onClick={handleVidNext}
                  className="carousel-arrow-btn"
                  aria-label="Next video"
                >
                  <ArrowRight size={16} />
                </button>
              </>
            )}

            <div
              className="carousel-container"
              onTouchStart={handleVidTouchStart}
              onTouchMove={handleVidTouchMove}
              onTouchEnd={handleVidTouchEnd}
            >
              <div
                className="carousel-track"
                style={{
                  transform: `translateX(${getTranslation(vidIndex)})`,
                  transition: "transform 0.3s ease",
                }}
              >
                {/* Video Card 1 */}
                <div
                  className={`video-card ${vidIndex === 0 ? "active" : ""}`}
                  style={{
                    border: vidIndex === 0 ? "2px solid var(--accent-orange)" : "2px solid rgba(255,255,255,0.1)",
                    transform: vidIndex === 0 ? "scale(1.02)" : "scale(1)",
                    boxShadow: vidIndex === 0 ? "var(--shadow-orange-glow)" : "none",
                    transition: "all 0.3s ease",
                  }}
                >
                  <button className="video-play-btn" aria-label="Play Rahul's Testimonial">
                    <Play size={20} fill="currentColor" />
                  </button>
                  <div className="video-card-meta">
                    <div className="video-student-name">Rahul Sharma</div>
                    <div className="video-student-location">Delhi — Earning ₹25,000 in 7 days</div>
                  </div>
                </div>

                {/* Video Card 2 */}
                <div
                  className={`video-card ${vidIndex === 1 ? "active" : ""}`}
                  style={{
                    border: vidIndex === 1 ? "2px solid var(--accent-orange)" : "2px solid rgba(255,255,255,0.1)",
                    transform: vidIndex === 1 ? "scale(1.02)" : "scale(1)",
                    boxShadow: vidIndex === 1 ? "var(--shadow-orange-glow)" : "none",
                    transition: "all 0.3s ease",
                  }}
                >
                  <button className="video-play-btn" aria-label="Play Priya's Testimonial">
                    <Play size={20} fill="currentColor" />
                  </button>
                  <div className="video-card-meta">
                    <div className="video-student-name">Priya Mehta</div>
                    <div className="video-student-location">Mumbai — Signed 3 clients by Day 7</div>
                  </div>
                </div>

                {/* Video Card 3 */}
                <div
                  className={`video-card ${vidIndex === 2 ? "active" : ""}`}
                  style={{
                    border: vidIndex === 2 ? "2px solid var(--accent-orange)" : "2px solid rgba(255,255,255,0.1)",
                    transform: vidIndex === 2 ? "scale(1.02)" : "scale(1)",
                    boxShadow: vidIndex === 2 ? "var(--shadow-orange-glow)" : "none",
                    transition: "all 0.3s ease",
                  }}
                >
                  <button className="video-play-btn" aria-label="Play Arjun's Testimonial">
                    <Play size={20} fill="currentColor" />
                  </button>
                  <div className="video-card-meta">
                    <div className="video-student-name">Arjun Verma</div>
                    <div className="video-student-location">Lucknow — Earning ₹15,000 per month</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ==================================================== */}
        {/* PART C: TEXT TESTIMONIALS */}
        {/* ==================================================== */}
        <div style={{ borderTop: "1px solid var(--border-light)", paddingTop: "64px" }}>
          <div className="text-center" style={{ marginBottom: "32px" }}>
            <span className="badge">Success Stories</span>
            <h2 className="section-title">Student Success Stories</h2>
            <p className="section-subtitle testimonials-subheading" style={{ marginBottom: 0 }}>
              Read the verified reviews of our Meta Ads Mastery graduates.
            </p>
          </div>

          <div className="text-testimonials-grid">
            {textTestimonials.map((item, idx) => (
              <div key={idx} className="text-testimonial-card">
                <div>
                  <div className="stars-row">
                    {Array.from({ length: item.stars }).map((_, sIdx) => (
                      <Star key={sIdx} size={14} fill="currentColor" style={{ marginRight: "2px", display: "inline-block" }} />
                    ))}
                  </div>
                  <p className="testimonial-quote">&quot;{item.quote}&quot;</p>
                </div>
                <div className="testimonial-user">
                  <div className="testimonial-avatar">{item.avatar}</div>
                  <div>
                    <div className="testimonial-user-name">{item.name}</div>
                    <div className="testimonial-user-sub">
                      {item.age} years • {item.city}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
