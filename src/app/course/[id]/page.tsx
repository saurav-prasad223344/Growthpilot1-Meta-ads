"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, ChevronRight, Play, LayoutDashboard, Award } from "lucide-react";
import { supabase } from "@/utils/supabase";

export default function CoursePlayerPage() {
  const router = useRouter();
  const params = useParams();
  const rawId = params.id as string;
  const currentDayId = parseInt(rawId || "1");

  const [user, setUser] = useState<any>(null);
  const [completedDays, setCompletedDays] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);

  const playlist = [
    {
      id: 1,
      day: "DAY 1",
      title: "Meta Ads Basics & Account Setup",
      duration: "45 mins",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      desc: "In this module, you will learn the foundation of running Meta Ads. We will walk you through setting up your Meta Business Suite, configuring standard tracking pixels, creating custom target audiences, understanding campaign structures, and selecting successful bidding models.",
      tip: "Your Day 1 Goal is to configure your Meta Ads Business Manager and install your pixel. Once complete, you are fully set up to see live target traffic on Day 2!",
    },
    {
      id: 2,
      day: "DAY 2",
      title: "Advanced Targeting & First Campaign",
      duration: "1 hour 15 mins",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      desc: "Now that your foundation is configured, we will build advanced lookalike and detailed demographic target audiences. You will learn to launch your first active traffic campaign, allocate test budgets, and verify that clicks are landing correctly. EARN YOUR FIRST CLICKS.",
      tip: "Your Day 2 Goal: Run a micro-budget conversion ad (₹80-100 test budget) to verify that clicks land on your landing page. You're ready to scale profitable leads on Day 3!",
    },
    {
      id: 3,
      day: "DAY 3",
      title: "Copywriting & Creative That Converts",
      duration: "1 hour",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      desc: "Master conversion copywriting formulas. We break down visual frameworks that grab attention, construct hook-line-sinker text, and detail high-conversion psychological triggers that get users to purchase. SCALE YOUR FIRST CAMPAIGN.",
      tip: "Your Day 3 Goal: Write 3 ad copies using stories and lists, and launch them. Most students see their first digital sales and earn ₹100-500 today!",
    },
    {
      id: 4,
      day: "DAY 4",
      title: "Analytics, Optimization & ROI Tracking",
      duration: "55 mins",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      desc: "Learn to read Ads Manager metrics like a professional media buyer. We cover ROI math, cost-per-click optimizations, and horizontal scaling. You will launch 2nd and 3rd campaigns simultaneously to multiply your margins.",
      tip: "Your Day 4 Goal: Turn off low-performing ad sets. Scale winning ad sets by adding 20% budget. Run multiple profitable campaigns simultaneously!",
    },
    {
      id: 5,
      day: "DAYS 5-7",
      title: "Scale Campaigns & Earn ₹50,000+/Month",
      duration: "1 hour 30 mins",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      desc: "Master standard horizontal scaling methods. Learn to build your high-end freelance ads business: close clients with free audits, construct retainers and monthly contracts, price services, and automate campaign management to earn passively.",
      tip: "Your Days 5-7 Goal: Pitch 3 local businesses. Close one client at a flat fee of ₹15,000/mo. Scale your skills to passive returns of ₹50,000+ per month!",
    },
  ];

  useEffect(() => {
    // 1. Fetch current session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.push("/");
        return;
      }
      setUser(session.user);

      // Fetch completed lessons
      const savedCompleted = localStorage.getItem(`completed_days_${session.user.id}`);
      if (savedCompleted) {
        setCompletedDays(JSON.parse(savedCompleted));
      }
      setLoading(false);
    });
  }, [router]);

  if (loading) {
    return (
      <div style={{ display: "flex", width: "100%", height: "100vh", alignItems: "center", justifyContent: "center" }}>
        <p style={{ fontFamily: "var(--font-headline)", fontWeight: 700 }}>Loading Course Player...</p>
      </div>
    );
  }

  const currentLesson = playlist.find((item) => item.id === currentDayId) || playlist[0];
  const isCurrentCompleted = completedDays.includes(currentDayId);

  const toggleComplete = async () => {
    if (!user) return;

    let updatedList: number[];
    if (isCurrentCompleted) {
      // Remove
      updatedList = completedDays.filter((id) => id !== currentDayId);
    } else {
      // Add
      updatedList = [...completedDays, currentDayId];
      // Celebrate completion with confetti!
      const confetti = (await import("canvas-confetti")).default;
      confetti({ particleCount: 100, spread: 60 });
    }

    setCompletedDays(updatedList);
    localStorage.setItem(`completed_days_${user.id}`, JSON.stringify(updatedList));
  };

  return (
    <div style={{ minHeight: "100%", display: "flex", flexDirection: "column" }}>
      {/* Dynamic Player Nav */}
      <nav className="navbar" style={{ position: "fixed", top: 0, zIndex: 100 }}>
        <div className="nav-container">
          <button
            onClick={() => router.push("/dashboard")}
            style={{ display: "flex", alignItems: "center", gap: "6px", background: "transparent", border: "none", cursor: "pointer", fontFamily: "var(--font-headline)", fontWeight: 700, fontSize: "0.95rem" }}
          >
            <ArrowLeft size={16} />
            Back to Dashboard
          </button>
          
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span className="badge badge-purple" style={{ margin: 0 }}>
              Meta Ads Mastery Course
            </span>
          </div>
        </div>
      </nav>

      {/* Main Course Layout */}
      <main className="container player-layout">
        
        {/* Main Area: Player + Lesson Details */}
        <div className="player-main">
          
          {/* Responsive Video Frame */}
          <div className="player-video-container">
            <iframe
              src={currentLesson.videoUrl}
              title={currentLesson.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          {/* Lesson description */}
          <div className="player-lesson-details">
            <span className="badge">{currentLesson.day} Module</span>
            <h1 className="player-lesson-title">{currentLesson.title}</h1>
            <p className="player-lesson-desc">{currentLesson.desc}</p>

            {/* Earning Tip Box */}
            <div className="player-earning-tips">
              <h4 className="player-earning-tip-title">
                🏆 Earning Action Checklist
              </h4>
              <p className="player-earning-tip-desc">{currentLesson.tip}</p>
            </div>

            {/* Complete/Incomplete Toggle Bar */}
            <div className="player-complete-bar">
              <span style={{ fontSize: "0.9rem", color: "var(--text-secondary)", fontWeight: 500 }}>
                Status: {isCurrentCompleted ? "✅ Day Completed" : "⏳ In Progress"}
              </span>
              <button
                onClick={toggleComplete}
                className={`btn ${isCurrentCompleted ? "btn-secondary" : "btn-primary"}`}
                style={{ padding: "10px 24px", fontSize: "0.9rem" }}
              >
                {isCurrentCompleted ? "Mark Incomplete" : "Mark Day Completed"}
              </button>
            </div>
          </div>

        </div>

        {/* Sidebar: Playlist items */}
        <aside className="player-sidebar" aria-label="Course Curriculum Playlist">
          <h3 className="sidebar-title">Curriculum Playlist</h3>
          <div className="sidebar-playlist">
            {playlist.map((item) => {
              const isItemCompleted = completedDays.includes(item.id);
              const isActive = item.id === currentDayId;

              return (
                <div
                  key={item.id}
                  onClick={() => router.push(`/course/${item.id}`)}
                  className={`playlist-item ${isActive ? "active" : ""}`}
                >
                  <div className="playlist-item-num">
                    {isItemCompleted ? "✓" : item.id}
                  </div>
                  <div className="playlist-item-details">
                    <h4 className="playlist-item-title">{item.title}</h4>
                    <span className="playlist-item-duration">
                      ⏳ {item.duration}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </aside>

      </main>
    </div>
  );
}
