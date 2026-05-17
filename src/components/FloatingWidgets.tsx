"use client";

import React, { useState } from "react";
import { Phone, MessageCircle, X } from "lucide-react";

export default function FloatingWidgets() {
  const [showChatBox, setShowChatBox] = useState(false);

  return (
    <>
      {/* Bottom Left Corner Actions */}
      <div className="floating-widgets-left" aria-label="Quick contact widgets">
        {/* Call button */}
        <a
          href="tel:+919122257780"
          className="floating-btn call"
          title="Call Support"
          aria-label="Call support"
        >
          <Phone size={24} />
        </a>

        {/* WhatsApp button */}
        <a
          href="https://wa.me/919122257780"
          target="_blank"
          rel="noreferrer"
          className="floating-btn whatsapp"
          title="WhatsApp Support"
          aria-label="WhatsApp support"
        >
          {/* Custom WhatsApp SVG icon */}
          <svg
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="currentColor"
            style={{ display: "block" }}
          >
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.458L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.588 2.022 14.12 1 11.517 1c-5.44 0-9.866 4.372-9.87 9.802 0 1.698.48 3.35 1.387 4.778L1.936 21.05l5.711-1.496zm12.355-6.732c-.302-.152-1.791-.883-2.073-1.002-.283-.118-.49-.178-.696.118-.206.295-.798.995-.978 1.2-.18.207-.36.23-.662.08-3.238-1.61-4.4-2.122-6.155-5.127-.15-.257.15-.238.43-.79.083-.164.041-.309-.021-.427-.062-.118-.49-1.18-.671-1.616-.176-.423-.356-.364-.49-.371-.128-.007-.275-.008-.423-.008-.148 0-.39.055-.594.275-.205.223-.782.763-.782 1.86 0 1.096.8 2.155.91 2.302.112.148 1.574 2.404 3.813 3.37.532.23 1.042.367 1.452.497.68.217 1.298.187 1.787.114.545-.081 1.792-.733 2.048-1.44.257-.708.257-1.314.18-1.44-.077-.126-.283-.207-.585-.359z" />
          </svg>
        </a>
      </div>

      {/* Bottom Right Corner Action */}
      <div className="floating-widgets-right">
        <button
          onClick={() => setShowChatBox(!showChatBox)}
          className="floating-btn chat"
          title="Instant Help"
          aria-label="Toggle support chat"
        >
          {showChatBox ? <X size={24} /> : <MessageCircle size={24} />}
        </button>

        {showChatBox && (
          <div
            style={{
              position: "absolute",
              bottom: "76px",
              right: "0px",
              width: "280px",
              backgroundColor: "#FFFFFF",
              borderRadius: "12px",
              border: "1px solid var(--border-light)",
              boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
              padding: "16px",
              animation: "modal-slide 0.2s ease-out",
            }}
          >
            <h4 style={{ fontFamily: "var(--font-headline)", fontSize: "0.95rem", color: "var(--text-main)", marginBottom: "8px" }}>
              👋 Have questions?
            </h4>
            <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: "12px", lineHeight: "1.4" }}>
              Message our support team on WhatsApp or drop us an email for immediate student onboarding assistance!
            </p>
            <a
              href="https://wa.me/919122257780"
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary btn-full"
              style={{ padding: "8px 0", fontSize: "0.85rem" }}
            >
              Chat on WhatsApp
            </a>
          </div>
        )}
      </div>
    </>
  );
}
