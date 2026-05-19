"use client";

import { useState } from "react";
import Modal from "./Modal";

interface AuthGateProps {
  message?: string;
}

export default function AuthGate({
  message = "Sign in to access this content. Not a member yet? Join today to connect with behavioral health emergency professionals nationwide.",
}: AuthGateProps) {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      <div className="auth-gate">
        <div className="auth-gate-content">
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--color-primary)"
            strokeWidth="1.5"
            style={{ marginBottom: 16 }}
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          <h2 className="text-2xl mb-3">Members Only</h2>
          <p className="text-[color:var(--color-text-muted)] text-[0.95rem] leading-relaxed mb-6">
            {message}
          </p>
          <div className="flex gap-3 flex-wrap justify-center">
            <button
              className="btn btn-primary"
              onClick={() => setShowLogin(true)}
            >
              Sign In
            </button>
            <a href="/#pricing" className="btn btn-outline">
              View Plans
            </a>
          </div>
        </div>
      </div>

      {showLogin && (
        <Modal type="login" onClose={() => setShowLogin(false)} />
      )}
    </>
  );
}
