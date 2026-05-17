"use client";

import React, { useState } from "react";
import { X, Mail, Lock, User, Phone, Loader2 } from "lucide-react";
import { supabase } from "@/utils/supabase";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: any) => void;
}

export default function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const [isSignUp, setIsSignUp] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      if (isSignUp) {
        // 1. Sign up with Supabase auth
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
        });

        if (error) throw error;

        if (data.user) {
          // 2. Insert into profiles table
          const { error: profileError } = await supabase
            .from("profiles")
            .upsert({
              id: data.user.id,
              full_name: fullName,
              phone: phone,
              email: email,
            });

          if (profileError) {
            console.error("Profile insertion error:", profileError);
          }

          onSuccess(data.user);
          onClose();
        }
      } else {
        // 1. Sign in with Supabase auth
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        if (data.user) {
          onSuccess(data.user);
          onClose();
        }
      }
    } catch (err: any) {
      console.error("Auth error:", err);
      setErrorMsg(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <X size={20} />
        </button>

        <h3 className="modal-title">
          {isSignUp ? "Create Your Account" : "Welcome Back"}
        </h3>
        <p className="modal-subtitle">
          {isSignUp
            ? "Enter your details to enroll in Meta Ads Mastery"
            : "Sign in to access your dashboard and lessons"}
        </p>

        {errorMsg && (
          <div className="form-error" style={{ textAlign: "center", marginBottom: "16px", background: "rgba(239, 68, 68, 0.1)", padding: "10px", borderRadius: "6px" }}>
            {errorMsg}
          </div>
        )}

        <form className="modal-form" onSubmit={handleSubmit}>
          {isSignUp && (
            <div className="form-group">
              <label className="form-label" htmlFor="fullName">Full Name</label>
              <div style={{ position: "relative" }}>
                <User size={18} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "#9CA3AF" }} />
                <input
                  id="fullName"
                  type="text"
                  placeholder="Rahul Sharma"
                  className="form-input"
                  style={{ paddingLeft: "40px" }}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>
            </div>
          )}

          {isSignUp && (
            <div className="form-group">
              <label className="form-label" htmlFor="phone">Phone Number</label>
              <div style={{ position: "relative" }}>
                <Phone size={18} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "#9CA3AF" }} />
                <input
                  id="phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  className="form-input"
                  style={{ paddingLeft: "40px" }}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
            </div>
          )}

          <div className="form-group">
            <label className="form-label" htmlFor="email">Email Address</label>
            <div style={{ position: "relative" }}>
              <Mail size={18} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "#9CA3AF" }} />
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="form-input"
                style={{ paddingLeft: "40px" }}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <div style={{ position: "relative" }}>
              <Lock size={18} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "#9CA3AF" }} />
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                className="form-input"
                style={{ paddingLeft: "40px" }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: "10px" }} disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={18} />
                Processing...
              </>
            ) : (
              isSignUp ? "Create Account & Enroll" : "Sign In & Learn"
            )}
          </button>
        </form>

        <div className="modal-switch">
          {isSignUp ? (
            <>
              Already have an account?{" "}
              <span className="modal-switch-btn" onClick={() => setIsSignUp(false)}>
                Sign In
              </span>
            </>
          ) : (
            <>
              Don't have an account?{" "}
              <span className="modal-switch-btn" onClick={() => setIsSignUp(true)}>
                Sign Up
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
