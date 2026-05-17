"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { supabase } from "@/utils/supabase";

// Component imports
import Nav from "@/components/Nav";
import UrgencyBar from "@/components/UrgencyBar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Problems from "@/components/Problems";
import Modules from "@/components/Modules";
import WhoIsItFor from "@/components/WhoIsItFor";
import Instructor from "@/components/Instructor";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import FloatingWidgets from "@/components/FloatingWidgets";
import AuthModal from "@/components/AuthModal";

// Extend global window interface for Razorpay Script
declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function Home() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [enrollLoading, setEnrollLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const router = useRouter();

  useEffect(() => {
    // 1. Fetch current session on mount
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    // 2. Listen to auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const triggerRazorpayCheckout = async (currentUser: any) => {
    setEnrollLoading(true);
    setStatusMessage("Connecting to secure payment gateway...");

    try {
      // 1. Call Order Creator API
      const orderRes = await fetch("/api/pay/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: currentUser.id }),
      });

      const orderData = await orderRes.json();

      // If Razorpay keys are default placeholder values, run direct database bypass
      if (
        !orderRes.ok ||
        orderData.keyId === "rzp_test_your_razorpay_key_id" ||
        orderData.error
      ) {
        console.warn("Razorpay keys missing/invalid. Falling back to sandbox bypass.");
        triggerSandboxBypass(currentUser);
        return;
      }

      // 2. Open standard Razorpay iframe checkout modal
      if (typeof window !== "undefined" && window.Razorpay) {
        const options = {
          key: orderData.keyId,
          amount: orderData.amount,
          currency: "INR",
          name: "Meta Ads Mastery",
          description: "7 Days Complete Course Access",
          order_id: orderData.orderId,
          handler: async function (response: any) {
            setStatusMessage("Verifying signature secure details...");
            const verifyRes = await fetch("/api/pay/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                userId: currentUser.id,
              }),
            });

            const verifyData = await verifyRes.json();

            if (verifyData.success) {
              setStatusMessage("Payment Verified! Enrolling...");
              const confetti = (await import("canvas-confetti")).default;
              confetti();
              router.push("/dashboard?newEnroll=true");
            } else {
              alert(verifyData.error || "Payment signature failed verification.");
              setEnrollLoading(false);
            }
          },
          prefill: {
            name: currentUser.email?.split("@")[0] || "Student",
            email: currentUser.email || "",
          },
          theme: {
            color: "#F97316", // Accent Orange color theme
          },
          modal: {
            ondismiss: function () {
              setEnrollLoading(false);
            },
          },
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
      } else {
        alert("Razorpay payment script failed to load. Falling back to sandbox bypass.");
        triggerSandboxBypass(currentUser);
      }
    } catch (err) {
      console.error("Order creation error:", err);
      // Fallback
      triggerSandboxBypass(currentUser);
    }
  };

  const triggerSandboxBypass = async (currentUser: any) => {
    setStatusMessage("Running in sandbox mode. Direct enrolling...");
    try {
      const bypassRes = await fetch("/api/test-bypass", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: currentUser.id }),
      });

      const bypassData = await bypassRes.json();

      if (bypassData.success) {
        setStatusMessage("Mock enrollment successful!");
        const confetti = (await import("canvas-confetti")).default;
        confetti();
        router.push("/dashboard?newEnroll=true");
      } else {
        alert(bypassData.error || "Failed to bypass enrollment.");
        setEnrollLoading(false);
      }
    } catch (err: any) {
      alert("Database error: " + (err.message || "Failed to direct enroll."));
      setEnrollLoading(false);
    }
  };

  const handleEnrollFlow = () => {
    if (!user) {
      // 1. Show signup dialog
      setIsAuthOpen(true);
    } else {
      // 2. Open standard checkout frame
      triggerRazorpayCheckout(user);
    }
  };

  const handleAuthSuccess = (loggedInUser: any) => {
    setUser(loggedInUser);
    // Proceed to open Razorpay/Bypass flow immediately after successful login
    triggerRazorpayCheckout(loggedInUser);
  };

  return (
    <div style={{ minHeight: "100%", display: "flex", flexDirection: "column" }}>
      {/* 1. Header Navigation */}
      <Nav onOpenAuth={() => setIsAuthOpen(true)} />

      {/* 2. Urgency Countdown timer bar */}
      <div style={{ marginTop: "64px" }}>
        <UrgencyBar />
      </div>

      <main style={{ flexGrow: 1 }}>
        {/* Hero Area */}
        <Hero onEnroll={handleEnrollFlow} />

        {/* Stats and numbers */}
        <Stats />

        {/* The Pain points/problems */}
        <Problems />

        {/* 7-Day Curriculum modules */}
        <Modules />

        {/* Target audience cards */}
        <WhoIsItFor />

        {/* Meet Mentor */}
        <Instructor />

        {/* Reviews & Carousel slides */}
        <Testimonials />

        {/* Glowing Pricing Card */}
        <Pricing onEnroll={handleEnrollFlow} />

        {/* Dropdown Accordion Questions */}
        <FAQ />

        {/* Final Conversion CTA */}
        <FinalCTA onEnroll={handleEnrollFlow} />
      </main>

      {/* Footer link lists */}
      <Footer />

      {/* Floaters */}
      <FloatingWidgets />

      {/* Sign-in / Sign-up dialog */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onSuccess={handleAuthSuccess}
      />

      {/* Full-screen Loading Overlay for checkout */}
      {enrollLoading && (
        <div className="modal-overlay" style={{ zIndex: 3000, flexDirection: "column", gap: "16px", color: "#FFFFFF" }}>
          <Loader2 className="animate-spin" size={48} style={{ color: "var(--accent-orange)" }} />
          <p style={{ fontFamily: "var(--font-headline)", fontWeight: 700, fontSize: "1.125rem" }}>
            {statusMessage}
          </p>
        </div>
      )}
    </div>
  );
}
