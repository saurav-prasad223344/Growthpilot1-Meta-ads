"use client";
import React, { useState, useEffect, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Award, CheckCircle, Lock, ArrowRight, Sparkles, LogOut, ArrowLeft, Camera, Edit3, Key, Bell, Moon, Download, Trash2, X, Eye, EyeOff, User, Mail, Phone, Calendar, FileText } from "lucide-react";
import { supabase } from "@/utils/supabase";

function DashboardContent() {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [completedDays, setCompletedDays] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  // Modals
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Edit Profile Form
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editBio, setEditBio] = useState("");
  const [editDob, setEditDob] = useState("");
  const [editLoading, setEditLoading] = useState(false);
  const [editMsg, setEditMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Change Password Form
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [pwLoading, setPwLoading] = useState(false);
  const [pwMsg, setPwMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Settings toggles
  const [notifEnabled, setNotifEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  // Toast
  const [toast, setToast] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const searchParams = useSearchParams();

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (!session) { router.push("/"); return; }
      setUser(session.user);
      const { data: prof } = await supabase.from("profiles").select("*").eq("id", session.user.id).single();
      const p = prof || { full_name: session.user.email?.split("@")[0] || "Student", email: session.user.email };
      setProfile(p);
      setEditName(p.full_name || "");
      setEditEmail(p.email || session.user.email || "");
      setEditPhone(p.phone || "");
      setEditBio(p.bio || "");
      setEditDob(p.date_of_birth || "");
      if (p.profile_picture_url) setAvatarUrl(p.profile_picture_url);
      const saved = localStorage.getItem(`completed_days_${session.user.id}`);
      if (saved) setCompletedDays(JSON.parse(saved));
      setLoading(false);
      if (searchParams.get("newEnroll") === "true") {
        import("canvas-confetti").then((c) => c.default({ particleCount: 150, spread: 80 }));
      }
    });
  }, [router, searchParams]);

  const handleLogout = async () => { await supabase.auth.signOut(); router.push("/"); };

  const handlePhotoClick = () => fileInputRef.current?.click();

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;
    e.target.value = "";
    if (file.size > 5 * 1024 * 1024) { showToast("❌ File too large. Max 5MB."); return; }
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) { showToast("❌ Only JPG, PNG, WebP allowed."); return; }
    setUploadingPhoto(true);
    setUploadProgress(30);

    // Resize image client-side using Canvas (no Supabase storage needed)
    const resizeImage = (f: File): Promise<string> =>
      new Promise((resolve, reject) => {
        const img = new Image();
        const reader = new FileReader();
        reader.onload = (ev) => {
          img.src = ev.target?.result as string;
          img.onload = () => {
            const MAX = 300;
            let w = img.width, h = img.height;
            if (w > h) { h = Math.round((h * MAX) / w); w = MAX; }
            else { w = Math.round((w * MAX) / h); h = MAX; }
            const canvas = document.createElement("canvas");
            canvas.width = w; canvas.height = h;
            canvas.getContext("2d")!.drawImage(img, 0, 0, w, h);
            resolve(canvas.toDataURL("image/jpeg", 0.85));
          };
          img.onerror = reject;
        };
        reader.onerror = reject;
        reader.readAsDataURL(f);
      });

    try {
      const base64 = await resizeImage(file);
      setUploadProgress(70);

      // Get current session token to pass as auth header
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { showToast("❌ Session expired. Please log in again."); setUploadingPhoto(false); return; }

      // Call server-side API — bypasses RLS using service role key
      const res = await fetch("/api/upload-avatar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ base64, userId: user.id }),
      });

      const result = await res.json();

      if (!res.ok || result.error) {
        console.error("Upload avatar API error:", result.error);
        showToast("❌ Upload failed: " + result.error);
      } else {
        setAvatarUrl(base64);
        setUploadProgress(100);
        showToast("✅ Photo uploaded successfully!");
      }
    } catch (err) {
      showToast("❌ Could not process image. Try another file.");
      console.error(err);
    }
    setTimeout(() => { setUploadingPhoto(false); setUploadProgress(0); }, 800);
  };

  const handleSaveProfile = async () => {
    if (!user) return;
    setEditLoading(true);
    setEditMsg(null);
    // upsert handles both first-time INSERT and subsequent UPDATE — avoids RLS new-row errors
    const { error } = await supabase.from("profiles").upsert({
      id: user.id,
      full_name: editName,
      email: editEmail,
      phone: editPhone,
      bio: editBio,
      date_of_birth: editDob || null,
      updated_at: new Date().toISOString()
    }, { onConflict: "id" });
    if (error) {
      console.error("Profile save error:", error);
      setEditMsg({ type: "error", text: "Failed to save: " + error.message });
    } else {
      setProfile((p: any) => ({ ...p, full_name: editName, email: editEmail, phone: editPhone, bio: editBio, date_of_birth: editDob }));
      setEditMsg({ type: "success", text: "✅ Profile updated successfully!" });
      setTimeout(() => { setShowEditProfile(false); setEditMsg(null); }, 1500);
    }
    setEditLoading(false);
  };

  const handleChangePassword = async () => {
    setPwMsg(null);
    if (newPw.length < 8) { setPwMsg({ type: "error", text: "New password must be at least 8 characters." }); return; }
    if (newPw !== confirmPw) { setPwMsg({ type: "error", text: "Passwords do not match." }); return; }
    setPwLoading(true);
    const { error } = await supabase.auth.updateUser({ password: newPw });
    if (error) { setPwMsg({ type: "error", text: error.message }); }
    else {
      setPwMsg({ type: "success", text: "Password changed successfully!" });
      setTimeout(() => { setShowChangePassword(false); setPwMsg(null); setCurrentPw(""); setNewPw(""); setConfirmPw(""); }, 1500);
    }
    setPwLoading(false);
  };

  const handleDownloadData = () => {
    if (!user || !profile) return;
    const data = { id: user.id, email: user.email, profile, downloaded_at: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "my-data.json"; a.click();
    URL.revokeObjectURL(url);
    showToast("✅ Data downloaded successfully!");
  };

  const handleDeleteAccount = async () => {
    if (!user) return;
    await supabase.from("enrollments").delete().eq("user_id", user.id);
    await supabase.from("profiles").delete().eq("id", user.id);
    await supabase.auth.signOut();
    router.push("/");
  };

  const modules = [
    { id: 1, day: "DAY 1", title: "Meta Ads Basics & Account Setup", desc: "Pixel configuration, business settings, bidding structure", tip: "💡 Get your pixel linked and set up custom dashboards." },
    { id: 2, day: "DAY 2", title: "Advanced Targeting & Audience Building", desc: "Detailed interests, custom lookalikes, first conversion ads", tip: "💡 Run ₹80-100 micro budget tests to build cheap pixel events." },
    { id: 3, day: "DAY 3", title: "Copywriting & Creative That Converts", desc: "Visual psychological hooks, hook-line frameworks", tip: "💡 Write 3 ad copy variations: short punchy, bullet features, emotional story." },
    { id: 4, day: "DAY 4", title: "Analytics, Optimization & ROI Tracking", desc: "Dashboard metrics, real-time optimizations, vertical scaling", tip: "💡 Prune ad sets 40% higher CPC than average. Scale winners by 20% daily." },
    { id: 5, day: "DAYS 5-7", title: "Scale Campaigns & Earn ₹50,000+/Month", desc: "Contract pricing models, scaling client campaigns, automation", tip: "💡 Pitch clients using a free audit. Charge ₹15,000/mo + 5% ad spend." },
  ];

  const totalModules = modules.length;
  const completedCount = completedDays.length;
  const progressPercent = Math.round((completedCount / totalModules) * 100);
  const allCompleted = completedCount === totalModules;
  const initials = profile?.full_name?.split(" ").map((w: string) => w[0]).join("").substring(0, 2).toUpperCase() || "ST";

  if (loading) return (
    <div style={{ display: "flex", width: "100%", height: "100vh", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "16px" }}>
      <div style={{ width: "40px", height: "40px", borderRadius: "50%", border: "3px solid #E5E7EB", borderTopColor: "#F97316", animation: "spin 1s linear infinite" }} />
      <p style={{ fontWeight: 700 }}>Loading Dashboard...</p>
    </div>
  );

  return (
    <div className="dashboard-wrapper">
      {/* TOAST */}
      {toast && (
        <div style={{ position: "fixed", bottom: "24px", right: "24px", backgroundColor: "#0D0D0D", color: "#FFF", padding: "14px 20px", borderRadius: "12px", zIndex: 9999, fontWeight: 600, fontSize: "0.9rem", boxShadow: "0 8px 24px rgba(0,0,0,0.2)", animation: "slideUp 0.3s ease" }}>
          {toast}
        </div>
      )}

      <div className="container" style={{ paddingTop: "32px", paddingBottom: "60px" }}>

        {/* ===== SECTION 1: PROFILE CARD ===== */}
        <div className="profile-card">
          <div className="profile-card-left">
            <div className="profile-avatar-wrap">
              {avatarUrl ? (
                <img src={avatarUrl} alt="Profile" className="profile-avatar-img" />
              ) : (
                <div className="profile-avatar-initials">{initials}</div>
              )}
              {uploadingPhoto && (
                <div className="profile-upload-overlay">
                  <div style={{ width: "60%", height: "4px", backgroundColor: "rgba(255,255,255,0.3)", borderRadius: "9999px" }}>
                    <div style={{ width: `${uploadProgress}%`, height: "100%", backgroundColor: "#F97316", borderRadius: "9999px", transition: "width 0.3s" }} />
                  </div>
                </div>
              )}
              <button className="profile-camera-btn" onClick={handlePhotoClick} aria-label="Change photo">
                <Camera size={14} />
              </button>
            </div>
            <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/webp" style={{ display: "none" }} onChange={handlePhotoUpload} />
            <button onClick={handlePhotoClick} style={{ background: "none", border: "none", color: "#F97316", fontSize: "0.8rem", fontWeight: 700, cursor: "pointer", marginTop: "8px" }}>
              Change Photo
            </button>
          </div>

          <div className="profile-card-center">
            <h1 className="profile-welcome">Welcome, {profile?.full_name?.split(" ")[0] || "Student"}!</h1>
            <p className="profile-meta">
              <Mail size={13} style={{ display: "inline", marginRight: "4px" }} />
              {profile?.email || user?.email}
              <span style={{ margin: "0 8px", opacity: 0.4 }}>•</span>
              Student ID: {user?.id?.substring(0, 8)}...
            </p>
            {profile?.bio && <p style={{ fontSize: "0.85rem", color: "#6B7280", marginTop: "6px", fontStyle: "italic" }}>{profile.bio}</p>}
          </div>

          <div className="profile-card-actions">
            <button onClick={() => setShowEditProfile(true)} className="btn-edit-profile">
              <Edit3 size={15} /> Edit Profile
            </button>
            <button onClick={() => router.push("/")} className="btn btn-secondary" style={{ padding: "8px 16px", fontSize: "0.85rem", display: "flex", alignItems: "center", gap: "6px" }}>
              <ArrowLeft size={15} /> Home
            </button>
            <button onClick={handleLogout} className="btn btn-primary" style={{ backgroundColor: "#1a1a1a", padding: "8px 16px", fontSize: "0.85rem", display: "flex", alignItems: "center", gap: "6px" }}>
              <LogOut size={15} /> Logout
            </button>
          </div>
        </div>

        {/* ===== SECTION 2: ACCOUNT SETTINGS ===== */}
        <div className="settings-card">
          <h2 className="settings-title">Account Settings</h2>
          <div className="settings-list">
            <button className="settings-row" onClick={() => setShowChangePassword(true)}>
              <div className="settings-row-left"><span className="settings-icon">🔐</span><span>Change Password</span></div>
              <ArrowRight size={16} style={{ color: "#9CA3AF" }} />
            </button>
            <div className="settings-row">
              <div className="settings-row-left"><span className="settings-icon">🔔</span><span>Email Notifications</span></div>
              <button className={`toggle-btn ${notifEnabled ? "on" : ""}`} onClick={() => { setNotifEnabled(!notifEnabled); showToast(notifEnabled ? "Notifications disabled" : "Notifications enabled"); }}>
                <span className="toggle-knob" />
              </button>
            </div>
            <div className="settings-row">
              <div className="settings-row-left"><span className="settings-icon">🌙</span><span>Dark Mode</span></div>
              <button className={`toggle-btn ${darkMode ? "on" : ""}`} onClick={() => { setDarkMode(!darkMode); showToast("Dark mode coming soon!"); }}>
                <span className="toggle-knob" />
              </button>
            </div>
            <button className="settings-row" onClick={handleDownloadData}>
              <div className="settings-row-left"><span className="settings-icon">📱</span><span>Download My Data</span></div>
              <Download size={16} style={{ color: "#9CA3AF" }} />
            </button>
            <button className="settings-row danger" onClick={() => setShowDeleteConfirm(true)}>
              <div className="settings-row-left"><span className="settings-icon">🗑️</span><span>Delete Account</span></div>
              <Trash2 size={16} style={{ color: "#EF4444" }} />
            </button>
          </div>
        </div>

        {/* ===== COURSE PROGRESS ===== */}
        <section style={{ backgroundColor: "#FFFFFF", borderRadius: "20px", border: "1px solid #E5E7EB", padding: "30px", marginBottom: "30px", boxShadow: "0 1px 3px rgba(0,0,0,0.05)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px", marginBottom: "16px" }}>
            <div>
              <span className="badge badge-purple" style={{ marginBottom: "8px" }}>Course Progress</span>
              <h2 style={{ fontSize: "1.75rem", fontFamily: "var(--font-headline)", fontWeight: 800 }}>{completedCount} of {totalModules} Days Completed</h2>
            </div>
            <div style={{ fontSize: "2rem", fontWeight: 900, color: "var(--accent-purple)" }}>{progressPercent}%</div>
          </div>
          <div style={{ width: "100%", height: "12px", backgroundColor: "#F3F4F6", borderRadius: "9999px", overflow: "hidden", marginBottom: "8px" }}>
            <div style={{ height: "100%", width: `${progressPercent}%`, backgroundColor: "var(--accent-purple)", borderRadius: "9999px", transition: "width 0.4s ease-out" }} />
          </div>
          <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>Complete all 5 modules to unlock your Certificate!</p>
        </section>

        {/* ===== MODULES ===== */}
        <section className="dashboard-grid">
          <div>
            <h3 className="dashboard-section-title">Course Curriculum Modules</h3>
            <div className="dashboard-modules">
              {modules.map((item) => {
                const isCompleted = completedDays.includes(item.id);
                return (
                  <div key={item.id} className="dash-module-card">
                    <div className="dash-module-left">
                      <div className="dash-module-number">{isCompleted ? <CheckCircle size={22} style={{ color: "#22C55E" }} /> : item.id}</div>
                      <div className="dash-module-details">
                        <h4 className="dash-module-title text-semibold">{item.day}: {item.title}</h4>
                        <p className="dash-module-desc">{item.desc}</p>
                        <div style={{ marginTop: "12px", fontSize: "0.8rem", color: "var(--accent-purple)", fontWeight: 600 }}>{item.tip}</div>
                      </div>
                    </div>
                    <div className="dash-module-action">
                      <button onClick={() => router.push(`/course/${item.id}`)} className={`btn ${isCompleted ? "btn-secondary" : "btn-primary"}`} style={{ padding: "10px 20px", fontSize: "0.85rem", display: "flex", alignItems: "center", gap: "6px" }}>
                        {isCompleted ? "Watch Again" : "Start Day"} <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Certificate */}
          <div style={{ marginTop: "30px", backgroundColor: "#FFFFFF", border: "2px dashed #E5E7EB", borderRadius: "20px", padding: "40px", textAlign: "center" }}>
            <div style={{ display: "inline-flex", padding: "12px", borderRadius: "50%", backgroundColor: allCompleted ? "var(--accent-purple-light)" : "#F3F4F6", color: allCompleted ? "var(--accent-purple)" : "#9CA3AF", marginBottom: "16px" }}>
              <Award size={40} />
            </div>
            <h3 style={{ fontFamily: "var(--font-headline)", fontSize: "1.5rem", color: "var(--text-main)", marginBottom: "8px" }}>Meta Ads Mastery Certificate</h3>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", maxWidth: "500px", margin: "0 auto 24px" }}>Get certified as a professional Meta Advertiser and close high-ticket clients!</p>
            <button onClick={() => { if (allCompleted) { alert("🎓 Downloading Certificate!"); import("canvas-confetti").then((c) => c.default()); } }} disabled={!allCompleted} className={`btn ${allCompleted ? "btn-primary" : "btn-secondary"}`} style={{ borderRadius: "9999px", padding: "12px 32px", opacity: allCompleted ? 1 : 0.6, cursor: allCompleted ? "pointer" : "not-allowed" }}>
              {allCompleted ? <span style={{ display: "flex", alignItems: "center", gap: "8px" }}><Sparkles size={16} />Claim Certificate!</span> : <span style={{ display: "flex", alignItems: "center", gap: "8px" }}><Lock size={16} />Locked (Complete All Days)</span>}
            </button>
          </div>
        </section>
      </div>

      {/* ===== EDIT PROFILE MODAL ===== */}
      {showEditProfile && (
        <div className="modal-backdrop" onClick={() => setShowEditProfile(false)}>
          <div className="profile-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 style={{ fontFamily: "var(--font-headline)", fontSize: "1.4rem", fontWeight: 800 }}>Edit Your Profile</h2>
              <button onClick={() => setShowEditProfile(false)} className="modal-close-btn"><X size={20} /></button>
            </div>
            <div className="modal-body">
              <div className="form-field">
                <label><User size={14} /> Full Name</label>
                <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)} placeholder="Your full name" className="form-input" />
              </div>
              <div className="form-field">
                <label><Mail size={14} /> Email</label>
                <input type="email" value={editEmail} onChange={(e) => setEditEmail(e.target.value)} placeholder="Email address" className="form-input" />
              </div>
              <div className="form-field">
                <label><Phone size={14} /> Phone Number</label>
                <input type="tel" value={editPhone} onChange={(e) => setEditPhone(e.target.value)} placeholder="+91 XXXXX XXXXX" className="form-input" />
              </div>
              <div className="form-field">
                <label><FileText size={14} /> Bio / About Me <span style={{ color: "#9CA3AF", fontSize: "0.75rem" }}>({editBio.length}/200)</span></label>
                <textarea value={editBio} onChange={(e) => setEditBio(e.target.value.slice(0, 200))} placeholder="Tell us about yourself..." className="form-input" rows={3} style={{ resize: "vertical" }} />
              </div>
              <div className="form-field">
                <label><Calendar size={14} /> Date of Birth</label>
                <input type="date" value={editDob} onChange={(e) => setEditDob(e.target.value)} className="form-input" />
              </div>
              {editMsg && <div className={`form-msg ${editMsg.type}`}>{editMsg.text}</div>}
              <div className="modal-footer">
                <button onClick={() => setShowEditProfile(false)} className="btn btn-secondary" style={{ flex: 1 }}>Cancel</button>
                <button onClick={handleSaveProfile} disabled={editLoading} className="btn btn-primary" style={{ flex: 2, backgroundColor: "#F97316" }}>
                  {editLoading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===== CHANGE PASSWORD MODAL ===== */}
      {showChangePassword && (
        <div className="modal-backdrop" onClick={() => setShowChangePassword(false)}>
          <div className="profile-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 style={{ fontFamily: "var(--font-headline)", fontSize: "1.4rem", fontWeight: 800 }}>Change Password</h2>
              <button onClick={() => setShowChangePassword(false)} className="modal-close-btn"><X size={20} /></button>
            </div>
            <div className="modal-body">
              <div className="form-field">
                <label>New Password</label>
                <div style={{ position: "relative" }}>
                  <input type={showPw ? "text" : "password"} value={newPw} onChange={(e) => setNewPw(e.target.value)} placeholder="Min. 8 characters" className="form-input" style={{ paddingRight: "44px" }} />
                  <button onClick={() => setShowPw(!showPw)} style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#9CA3AF" }}>
                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <div className="form-field">
                <label>Confirm New Password</label>
                <input type={showPw ? "text" : "password"} value={confirmPw} onChange={(e) => setConfirmPw(e.target.value)} placeholder="Re-enter new password" className="form-input" />
              </div>
              {pwMsg && <div className={`form-msg ${pwMsg.type}`}>{pwMsg.text}</div>}
              <div className="modal-footer">
                <button onClick={() => setShowChangePassword(false)} className="btn btn-secondary" style={{ flex: 1 }}>Cancel</button>
                <button onClick={handleChangePassword} disabled={pwLoading} className="btn btn-primary" style={{ flex: 2, backgroundColor: "#F97316" }}>
                  {pwLoading ? "Updating..." : "Update Password"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===== DELETE ACCOUNT MODAL ===== */}
      {showDeleteConfirm && (
        <div className="modal-backdrop" onClick={() => setShowDeleteConfirm(false)}>
          <div className="profile-modal" style={{ maxWidth: "480px" }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 style={{ fontFamily: "var(--font-headline)", fontSize: "1.4rem", fontWeight: 800, color: "#EF4444" }}>Delete Account</h2>
              <button onClick={() => setShowDeleteConfirm(false)} className="modal-close-btn"><X size={20} /></button>
            </div>
            <div className="modal-body">
              <div style={{ backgroundColor: "#FEF2F2", border: "1px solid #FECACA", borderRadius: "12px", padding: "20px", marginBottom: "24px" }}>
                <p style={{ color: "#7F1D1D", fontSize: "0.95rem", lineHeight: "1.6" }}>
                  ⚠️ <strong>Are you sure?</strong> This action cannot be undone. All your data — profile, enrollments, and progress — will be <strong>permanently deleted</strong>.
                </p>
              </div>
              <div className="modal-footer">
                <button onClick={() => setShowDeleteConfirm(false)} className="btn btn-secondary" style={{ flex: 1 }}>Cancel</button>
                <button onClick={handleDeleteAccount} className="btn btn-primary" style={{ flex: 1, backgroundColor: "#EF4444" }}>
                  Delete Account
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div style={{ display: "flex", height: "100vh", alignItems: "center", justifyContent: "center" }}>Loading...</div>}>
      <DashboardContent />
    </Suspense>
  );
}
