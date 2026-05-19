"use client";

import { useEffect, useCallback } from "react";
import Link from "next/link";

interface ModalProps {
  type: "login" | "signup";
  onClose: () => void;
  onSwitchType?: (type: "login" | "signup") => void;
}

export default function Modal({ type, onClose, onSwitchType }: ModalProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Login functionality will connect to Supabase Auth.");
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    alert(
      "Welcome to EmPATH Community! In production this would redirect to Stripe Checkout for payment."
    );
  };

  if (type === "login") {
    return (
      <div
        className="modal-overlay active"
        onClick={handleBackdropClick}
      >
        <div className="modal">
          <button className="modal-close" onClick={onClose}>
            &times;
          </button>
          <h2 className="text-2xl mb-1.5">Welcome Back</h2>
          <p className="text-[color:var(--color-text-muted)] text-[0.92rem] mb-7">
            Sign in to access your EmPATH Community membership.
          </p>
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="loginEmail">Email</label>
              <input
                type="email"
                id="loginEmail"
                required
                placeholder="jane.smith@hospital.org"
              />
            </div>
            <div className="form-group">
              <label htmlFor="loginPassword">Password</label>
              <input
                type="password"
                id="loginPassword"
                required
                placeholder="Your password"
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary w-full justify-center"
            >
              Sign In
            </button>
          </form>
          <div className="modal-footer">
            New here?{" "}
            {onSwitchType ? (
              <button
                className="font-semibold text-[color:var(--color-primary)] bg-transparent border-none cursor-pointer p-0"
                onClick={() => onSwitchType("signup")}
              >
                Create an account
              </button>
            ) : (
              <Link href="/#pricing" className="font-semibold">
                Create an account
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="modal-overlay active"
      onClick={handleBackdropClick}
    >
      <div className="modal">
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>
        <h2 className="text-2xl mb-1.5">Create Your Account</h2>
        <p className="text-[color:var(--color-text-muted)] text-[0.92rem] mb-7">
          Join the EmPATH Community and start your membership.
        </p>
        <form onSubmit={handleSignup}>
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              required
              placeholder="Dr. Jane Smith"
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Work Email</label>
            <input
              type="email"
              id="email"
              required
              placeholder="jane.smith@hospital.org"
            />
          </div>
          <div className="form-group">
            <label htmlFor="organization">Organization</label>
            <input
              type="text"
              id="organization"
              placeholder="Memorial Health System"
            />
          </div>
          <div className="form-group">
            <label htmlFor="role">Your Role</label>
            <select id="role" defaultValue="">
              <option value="" disabled>
                Select your role...
              </option>
              <option>Psychiatrist</option>
              <option>Emergency Physician</option>
              <option>Nurse / Nurse Leader</option>
              <option>Social Worker</option>
              <option>Hospital Administrator</option>
              <option>Behavioral Health Director</option>
              <option>Other</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              required
              placeholder="Create a secure password"
            />
          </div>
          <button
            type="submit"
            className="btn btn-primary w-full justify-center"
          >
            Create Account
          </button>
        </form>
        <div className="modal-footer">
          Already a member?{" "}
          {onSwitchType ? (
            <button
              className="font-semibold text-[color:var(--color-primary)] bg-transparent border-none cursor-pointer p-0"
              onClick={() => onSwitchType("login")}
            >
              Sign in
            </button>
          ) : (
            <button
              className="font-semibold text-[color:var(--color-primary)] bg-transparent border-none cursor-pointer p-0"
              onClick={onClose}
            >
              Sign in
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
