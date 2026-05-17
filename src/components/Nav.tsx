"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, LogOut, LayoutDashboard, User } from "lucide-react";
import { supabase } from "@/utils/supabase";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface NavProps {
  onOpenAuth: () => void;
}

export default function Nav({ onOpenAuth }: NavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    // 1. Fetch current session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    // 2. Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    router.push("/");
  };

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    
    // Check if on home page, otherwise redirect to home with hash
    if (window.location.pathname !== "/") {
      router.push(`/${targetId}`);
      return;
    }

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      const offsetTop = (targetElement as HTMLElement).offsetTop - 64; // nav height offset
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav className="navbar" aria-label="Main Navigation">
      <div className="nav-container">
        <Link href="/" className="nav-logo">
          <span className="black">GrowthPilot</span>
          <span className="orange" style={{ fontWeight: 900 }}>1</span>
        </Link>

        {/* Desktop Links */}
        <ul className="nav-links">
          <li>
            <a href="#home" onClick={(e) => handleScroll(e, "#home")} className="nav-link">
              Home
            </a>
          </li>
          <li>
            <a href="#curriculum" onClick={(e) => handleScroll(e, "#curriculum")} className="nav-link">
              Curriculum
            </a>
          </li>
          <li>
            <a href="#reviews" onClick={(e) => handleScroll(e, "#reviews")} className="nav-link">
              Reviews
            </a>
          </li>
          <li>
            <a href="#pricing" onClick={(e) => handleScroll(e, "#pricing")} className="nav-link">
              Pricing
            </a>
          </li>
          <li>
            <a href="#faq" onClick={(e) => handleScroll(e, "#faq")} className="nav-link">
              FAQ
            </a>
          </li>
        </ul>

        {/* Desktop Actions */}
        <div className="nav-actions">
          {user ? (
            <>
              <Link href="/dashboard" className="nav-btn-login" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <LayoutDashboard size={16} />
                Dashboard
              </Link>
              <button onClick={handleLogout} className="nav-btn-enroll" style={{ backgroundColor: "#333", display: "flex", alignItems: "center", gap: "6px" }}>
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <>
              <button onClick={onOpenAuth} className="nav-btn-login">
                Login
              </button>
              <button onClick={onOpenAuth} className="nav-btn-enroll">
                Enroll Now
              </button>
            </>
          )}
        </div>

        {/* Mobile Hamburger toggle */}
        <button
          className={`hamburger ${mobileMenuOpen ? "open" : ""}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Mobile Links Drawer */}
        <ul className={`nav-links-mobile ${mobileMenuOpen ? "open" : ""}`}>
          <li>
            <a href="#home" onClick={(e) => handleScroll(e, "#home")} className="nav-link">
              Home
            </a>
          </li>
          <li>
            <a href="#curriculum" onClick={(e) => handleScroll(e, "#curriculum")} className="nav-link">
              Curriculum
            </a>
          </li>
          <li>
            <a href="#reviews" onClick={(e) => handleScroll(e, "#reviews")} className="nav-link">
              Reviews
            </a>
          </li>
          <li>
            <a href="#pricing" onClick={(e) => handleScroll(e, "#pricing")} className="nav-link">
              Pricing
            </a>
          </li>
          <li>
            <a href="#faq" onClick={(e) => handleScroll(e, "#faq")} className="nav-link">
              FAQ
            </a>
          </li>
          {user ? (
            <li style={{ display: "flex", flexDirection: "column", gap: "12px", width: "100%", padding: "0 24px", marginTop: "20px" }}>
              <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)} className="btn btn-secondary btn-full">
                Dashboard
              </Link>
              <button onClick={() => { handleLogout(); setMobileMenuOpen(false); }} className="btn btn-primary btn-full" style={{ backgroundColor: "#333" }}>
                Logout
              </button>
            </li>
          ) : (
            <li style={{ display: "flex", flexDirection: "column", gap: "12px", width: "100%", padding: "0 24px", marginTop: "20px" }}>
              <button onClick={() => { onOpenAuth(); setMobileMenuOpen(false); }} className="btn btn-secondary btn-full">
                Login
              </button>
              <button onClick={() => { onOpenAuth(); setMobileMenuOpen(false); }} className="btn btn-primary btn-full">
                Enroll Now — ₹499
              </button>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}
