import React from "react";
import { Star, ShieldCheck, CheckCircle2 } from "lucide-react";
import { INITIAL_REVIEWS } from "../data/mockData";

export default function ReviewsPage() {
  return (
    <div
      className="section-container"
      style={{ paddingTop: 55, paddingBottom: 80 }}
    >
      <div style={{ marginBottom: 28 }}>
        <p
          className="text-accent"
          style={{ fontSize: ".78rem", fontWeight: 800, letterSpacing: 2 }}
        >
          COMMUNITY VERIFIED
        </p>
        <h1 style={{ fontSize: "clamp(2rem,4vw,3rem)", margin: "5px 0" }}>
          MEMBER <span className="text-gradient">EXPERIENCES</span>
        </h1>
        <p className="muted" style={{ maxWidth: 680, fontSize: ".85rem" }}>
          Real workouts. Real feedback from consultants, engineers, and digital
          nomads across India.
        </p>
      </div>
      <div className="card-grid">
        {INITIAL_REVIEWS.map((r, i) => (
          <article
            key={r.id}
            className="glass-panel hover-card"
            style={{
              padding: 22,
              animation: `fadeInUp .5s ease ${i * 60}ms both`,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 14,
              }}
            >
              <div style={{ display: "flex", gap: 2, color: "#fbbf24" }}>
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={15}
                    fill={s <= r.rating ? "currentColor" : "none"}
                  />
                ))}
              </div>
              <span className="muted" style={{ fontSize: ".72rem" }}>
                {r.date}
              </span>
            </div>
            <p
              style={{
                fontSize: ".86rem",
                lineHeight: 1.75,
                color: "var(--text-secondary)",
                fontStyle: "italic",
                minHeight: 90,
              }}
            >
              “{r.comment}”
            </p>
            <div
              style={{
                borderTop: "1px solid var(--glass-border)",
                paddingTop: 14,
                marginTop: 14,
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <img
                src={r.avatar}
                alt={r.name}
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "1px solid var(--accent-primary)",
                }}
              />
              <div>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: ".84rem",
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                  }}
                >
                  {r.name}
                  {r.verified && (
                    <CheckCircle2 size={14} color="var(--accent-primary)" />
                  )}
                </div>
                <div className="muted" style={{ fontSize: ".7rem" }}>
                  {r.role} · {r.city}
                </div>
              </div>
              <ShieldCheck
                size={18}
                color="var(--accent-primary)"
                style={{ marginLeft: "auto" }}
              />
            </div>
          </article>
        ))}
      </div>
      <div
        className="glass-panel"
        style={{ padding: 18, marginTop: 24, textAlign: "center" }}
      >
        <p className="muted" style={{ fontSize: ".82rem" }}>
          Review submission will be enabled when dynamic features are
          integrated.
        </p>
      </div>
    </div>
  );
}
