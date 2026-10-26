import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Dumbbell, User, ShieldCheck, Activity } from "lucide-react";
import { useApp } from "../../context/AppContext";

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useApp();

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Simulate accounts
    let role = null;
    if (email === "user@test.com" && password === "password") {
      role = "user";
    } else if (email === "admin@test.com" && password === "password") {
      role = "admin";
    } else if (email === "owner@test.com" && password === "password") {
      role = "owner";
    }

    if (role) {
      login(email, role === "owner" ? "Gym Owner" : role === "admin" ? "FitAccess Admin" : "FitAccess Member", role);
      navigate("/account");
    } else {
      setError("Invalid credentials. Try user@test.com, admin@test.com, or owner@test.com with password 'password'.");
    }
  };

  const handleDemoLogin = (roleEmail) => {
    setEmail(roleEmail);
    setPassword("password");
    setError("");
  };

  return (
    <div className="auth-page-container">
      <div className="glass-panel animate-fade-in auth-panel" style={{ transform: "translateY(0)", transition: "transform 0.3s ease", ":hover": { transform: "translateY(-5px)" } }}>
        <div className="auth-header">
          <Link to="/" className="auth-logo">
            <Dumbbell className="text-accent" size={32} />
            <span>
              fit
              <span className="text-accent">Access</span>
            </span>
          </Link>
          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-subtitle">Login to your fitAccess account.</p>
        </div>

        <form onSubmit={handleLogin} className="auth-form">
          <label className="auth-label">
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="auth-input"
              style={{ transition: "all 0.2s ease" }}
              required
            />
          </label>

          <label className="auth-label">
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="auth-input"
              style={{ transition: "all 0.2s ease" }}
              required
            />
          </label>
          
          {error && <p className="auth-error animate-fade-in">{error}</p>}

          <button type="submit" className="btn btn-primary auth-submit" style={{ transform: "scale(1)", transition: "transform 0.1s ease" }}>
            Login
          </button>
        </form>

        <div className="auth-demo-section">
          <p className="auth-demo-text">Demo Accounts (Click to fill):</p>
          <div className="auth-demo-buttons" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
            <button type="button" onClick={() => handleDemoLogin("user@test.com")} className="btn-demo" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', padding: '10px' }}>
              <User size={18} className="text-accent" />
              <span>User</span>
            </button>
            <button type="button" onClick={() => handleDemoLogin("owner@test.com")} className="btn-demo" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', padding: '10px' }}>
              <Activity size={18} className="text-accent" />
              <span>Owner</span>
            </button>
            <button type="button" onClick={() => handleDemoLogin("admin@test.com")} className="btn-demo" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', padding: '10px' }}>
              <ShieldCheck size={18} className="text-accent" />
              <span>Admin</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
