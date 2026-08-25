import React from "react";
import { Link } from "react-router-dom";
import { Dumbbell } from "lucide-react";

export default function AuthPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        background: "radial-gradient(circle at center, rgba(0,255,136,0.1) 0%, var(--bg-primary) 50%)"
      }}
    >
      <div
        className="glass-panel animate-fade-in"
        style={{
          width: "100%",
          maxWidth: "400px",
          padding: "48px"
        }}
      >
        <div
          style={{
            textAlign: "center",
            marginBottom: "32px"
          }}
        >
          <Link
            to="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              fontWeight: "800",
              fontSize: "1.5rem",
              marginBottom: "24px"
            }}
          >
            <Dumbbell className="text-accent" size={32} />
            <span>
              fit
              <span className="text-accent">Access</span>
            </span>
          </Link>

          <h1
            style={{
              fontSize: "2rem",
              marginBottom: "8px"
            }}
          >
            Welcome to fitAccess
          </h1>

          <p
            style={{
              color: "var(--text-secondary)"
            }}
          >
            Login UI preview — authentication will be integrated later.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px"
          }}
        >
          <label
            style={{
              fontSize: ".9rem",
              color: "var(--text-secondary)"
            }}
          >
            Email
            <input
              type="email"
              placeholder="you@example.com"
              disabled
              style={{
                width: "100%",
                marginTop: 8,
                padding: "12px 16px",
                borderRadius: "8px",
                background: "rgba(0,0,0,.5)",
                border: "1px solid var(--glass-border)",
                color: "#fff",
                outline: "none"
              }}
            />
          </label>

          <label
            style={{
              fontSize: ".9rem",
              color: "var(--text-secondary)"
            }}
          >
            Password
            <input
              type="password"
              placeholder="••••••••"
              disabled
              style={{
                width: "100%",
                marginTop: 8,
                padding: "12px 16px",
                borderRadius: "8px",
                background: "rgba(0,0,0,.5)",
                border: "1px solid var(--glass-border)",
                color: "#fff",
                outline: "none"
              }}
            />
          </label>

          <button
            className="btn btn-primary"
            disabled
            style={{
              width: "100%",
              marginTop: 8,
              opacity: .65
            }}
          >
            Login — Phase 2
          </button>
        </div>

        <p
          style={{
            textAlign: "center",
            marginTop: 24,
            color: "var(--text-secondary)",
            fontSize: ".82rem"
          }}
        >
          This evaluation build contains UI only. No authentication, sessions or storage are active.
        </p>
      </div>
    </div>
  );
}

