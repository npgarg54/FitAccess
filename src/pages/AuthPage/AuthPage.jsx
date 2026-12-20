/* AuthPage.jsx: Login/signup UI, account-role selection, credential checks, and phone validation. */
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Dumbbell,
  UserRound,
  Building2,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import "./AuthPage.css";

const DEMO_ACCOUNTS = {
  user: {
    email: "user@test.com",
    password: "password",
    name: "Arjun Mehta",
    role: "user",
    city: "Mumbai",
    phone: "+91 98765 43210",
    age: 22,
  },
  owner: {
    email: "owner@test.com",
    password: "password",
    name: "Iron Temple Gym",
    role: "owner",
    city: "Mumbai",
    phone: "+91 98765 00000",
    age: 35,
  },
};

// Switch between login and signup while collecting credentials for the chosen role.
export default function AuthPage() {
  const [mode, setMode] = useState("login");
  const [role, setRole] = useState("user");
  const [form, setForm] = useState({
    name: "",
    age: "",
    phone: "",
    email: "user@test.com",
    password: "",
    city: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const { loginWithApi, registerWithApi } = useApp();
  // Keep the form controlled so validation and role-specific fields stay in sync.
  // Update one controlled form field without overwriting the other values.
  const update = (key, value) =>
    setForm((current) => ({ ...current, [key]: value }));
  // Accept international E.164-style numbers: + followed by 8–15 digits, first digit non-zero.
  const isValidInternationalPhone = (value) =>
    /^\+[1-9]\d{7,14}$/.test(value.replace(/[\s()-]/g, ""));
  const selectRole = (nextRole) => {
    setRole(nextRole);
    setError("");
    setForm((current) => ({
      ...current,
      email: mode === "login" ? DEMO_ACCOUNTS[nextRole].email : current.email,
      password: "",
    }));
  };
  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError("");
    setForm((current) => ({
      ...current,
      email: nextMode === "login" ? DEMO_ACCOUNTS[role].email : "",
      password: "",
    }));
  };
  // Validate credentials for login, or validate profile fields before registering a new account via API.
  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    if (mode === "login") {
      setSubmitting(true);
      try {
        await loginWithApi({
          email: form.email,
          password: form.password,
          role,
        });
        navigate("/account");
      } catch (err) {
        setError(
          err.message ||
            "Email, password or account type doesn't match. You can use the demo credentials below.",
        );
      } finally {
        setSubmitting(false);
      }
    } else {
      if (!isValidInternationalPhone(form.phone)) {
        setError(
          "Enter a valid phone number with country code, e.g. +91 98765 43210.",
        );
        return;
      }
      if (Number(form.age) < 13 || Number(form.age) > 100) {
        setError("Please enter an age between 13 and 100.");
        return;
      }
      if (form.password.length < 6) {
        setError("Use a password with at least 6 characters.");
        return;
      }
      setSubmitting(true);
      try {
        const success = await registerWithApi({
          ...form,
          age: Number(form.age),
          role,
          city: form.city || "Not provided",
        });
        if (success) navigate("/account");
        else
          setError(
            "This email may already be registered. Try signing in instead.",
          );
      } catch (err) {
        setError(
          err.message ||
            "This email may already be registered. Try signing in instead.",
        );
      } finally {
        setSubmitting(false);
      }
    }
  };

  return (
    <div className="auth-page-container auth-page-redesign">
      <div className="auth-layout">
        <section className="auth-brand-panel">
          <Link to="/" className="auth-logo">
            <Dumbbell size={30} />
            <span>
              fit<span className="text-accent">Access</span>
            </span>
          </Link>
          <div className="auth-brand-copy">
            <span className="auth-eyebrow">TRAIN WITHOUT LIMITS</span>
            <h1>
              Your fitness.
              <br />
              <span>On your terms.</span>
            </h1>
            <p>
              One membership for flexible training, trusted gyms and the gear
              that keeps you moving.
            </p>
            <div className="auth-trust-line">
              <ShieldCheck size={18} /> Your fitness journey, all in one place
            </div>
          </div>
          <div className="auth-brand-footer">MOVE BETTER. LIVE STRONGER.</div>
        </section>
        <section className="auth-form-panel">
          <div className="auth-form-heading">
            <span className="auth-eyebrow">WELCOME TO FITACCESS</span>
            <h2>
              {mode === "login" ? "Sign in to continue" : "Create your account"}
            </h2>
            <p>
              {mode === "login"
                ? "Choose your account type, then enter your credentials."
                : "Set up your profile to get started with FitAccess."}
            </p>
          </div>
          <div className="auth-mode-switch">
            <button
              type="button"
              className={mode === "login" ? "active" : ""}
              onClick={() => switchMode("login")}
            >
              Sign in
            </button>
            <button
              type="button"
              className={mode === "signup" ? "active" : ""}
              onClick={() => switchMode("signup")}
            >
              Sign up
            </button>
          </div>
          <div className="auth-role-picker" aria-label="Choose account type">
            <button
              type="button"
              className={
                role === "user" ? "auth-role-option active" : "auth-role-option"
              }
              onClick={() => selectRole("user")}
            >
              <span className="auth-role-icon">
                <UserRound size={20} />
              </span>
              <span>
                <strong>Customer</strong>
                <small>Book gyms and manage your fitness</small>
              </span>
              <span className="auth-role-radio" />
            </button>
            <button
              type="button"
              className={
                role === "owner"
                  ? "auth-role-option active"
                  : "auth-role-option"
              }
              onClick={() => selectRole("owner")}
            >
              <span className="auth-role-icon">
                <Building2 size={20} />
              </span>
              <span>
                <strong>Gym owner</strong>
                <small>Publish listings and manage check-ins</small>
              </span>
              <span className="auth-role-radio" />
            </button>
          </div>
          <form
            onSubmit={handleSubmit}
            className="auth-form auth-form-redesign"
          >
            {mode === "signup" && (
              <>
                <label className="auth-label">
                  Full name
                  <input
                    className="auth-input"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder={
                      role === "owner" ? "Gym / owner name" : "Your full name"
                    }
                    autoComplete="name"
                    required
                  />
                </label>
                <div className="auth-form-two-col">
                  <label className="auth-label">
                    Age
                    <input
                      className="auth-input"
                      type="number"
                      min="13"
                      max="100"
                      value={form.age}
                      onChange={(e) => update("age", e.target.value)}
                      placeholder="Age"
                      required
                    />
                  </label>
                  <label className="auth-label">
                    Phone number
                    <input
                      className="auth-input"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      placeholder="+91 98765 43210"
                      autoComplete="tel"
                      pattern="\\+[1-9][0-9 ()-]{7,20}"
                      title="Include country code, e.g. +91 98765 43210"
                      maxLength={22}
                      required
                    />
                  </label>
                </div>
                <label className="auth-label">
                  City
                  <input
                    className="auth-input"
                    value={form.city}
                    onChange={(e) => update("city", e.target.value)}
                    placeholder="Your city"
                  />
                </label>
              </>
            )}
            <label className="auth-label">
              Email address
              <input
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder="you@example.com"
                className="auth-input"
                autoComplete="email"
                required
              />
            </label>
            <label className="auth-label">
              Password
              <input
                type="password"
                value={form.password}
                onChange={(e) => update("password", e.target.value)}
                placeholder={
                  mode === "signup"
                    ? "At least 6 characters"
                    : "Enter your password"
                }
                className="auth-input"
                autoComplete={
                  mode === "signup" ? "new-password" : "current-password"
                }
                minLength={mode === "signup" ? 6 : undefined}
                required
              />
            </label>
            {error && (
              <p className="auth-error" role="alert">
                {error}
              </p>
            )}
            <button
              type="submit"
              className="btn btn-primary auth-submit"
              disabled={submitting}
            >
              {submitting
                ? mode === "login"
                  ? "Signing in..."
                  : "Creating account..."
                : mode === "login"
                  ? "Sign in"
                  : "Create account"}{" "}
              <ArrowRight size={17} />
            </button>
          </form>
          {mode === "login" && (
            <div className="auth-demo-note">
              <strong>Demo access</strong>
              <span>{DEMO_ACCOUNTS[role].email}</span>
              <span>
                Password: <code>password</code>
              </span>
              <button
                type="button"
                onClick={() =>
                  setForm((current) => ({
                    ...current,
                    email: DEMO_ACCOUNTS[role].email,
                    password: "password",
                  }))
                }
              >
                Use demo credentials
              </button>
            </div>
          )}
          <p className="auth-back-link">
            <Link to="/">← Back to FitAccess</Link>
          </p>
          <p className="auth-security-note">
            Demo note: account details are stored in this browser only. Do not
            use a real password.
          </p>
        </section>
      </div>
    </div>
  );
}
