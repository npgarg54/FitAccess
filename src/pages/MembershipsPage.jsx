import React from "react";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Basic",
    price: "$29",
    desc: "Perfect for beginners getting started.",
    perks: [
      "Access to Base Gyms",
      "Standard Equipment",
      "Locker Room",
      "Mobile QR Pass",
    ],
    featured: false,
  },
  {
    name: "Pro",
    price: "$59",
    desc: "Our most popular plan for committed athletes.",
    perks: [
      "All Partner Gyms",
      "Premium Equipment",
      "Sauna Access",
      "1 Guest Pass / Month",
      "Priority Support",
    ],
    featured: true,
  },
  {
    name: "Elite",
    price: "$99",
    desc: "Unlimited access, anywhere in the world.",
    perks: [
      "Worldwide Access",
      "Personal Trainer Matching",
      "Recovery Lounge",
      "Unlimited Guests",
      "Dedicated Account Manager",
    ],
    featured: false,
  },
];

export default function MembershipsPage() {
  return (
    <div>
      {/* Header */}
      <section style={{ padding: "64px 32px 0 32px", textAlign: "center" }}>
        <p
          style={{
            color: "var(--accent-primary)",
            fontWeight: "700",
            letterSpacing: "3px",
            fontSize: "0.85rem",
            marginBottom: "12px",
          }}
        >
          SIMPLE PRICING
        </p>
        <h1 className="section-title">
          CHOOSE YOUR <span className="text-gradient">TIER</span>
        </h1>
        <p className="section-subtitle">
          Flexible plans designed for casual lifters and hardcore athletes
          alike.
        </p>
      </section>

      {/* Plans */}
      <section style={{ padding: "0 32px 80px 32px" }}>
        <div
          style={{
            maxWidth: "var(--max-width)",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "28px",
            alignItems: "center",
          }}
        >
          {plans.map((plan, i) => (
            <div
              key={i}
              className="glass-panel hover-card animate-fade-in"
              style={{
                padding: "40px 36px",
                border: plan.featured
                  ? "2px solid var(--accent-primary)"
                  : "1px solid var(--glass-border)",
                display: "flex",
                flexDirection: "column",
                position: "relative",
                animationDelay: `${i * 100}ms`,
                opacity: 0,
              }}
            >
              {plan.featured && (
                <div
                  style={{
                    position: "absolute",
                    top: "-14px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: "var(--accent-primary)",
                    color: "#fff",
                    fontSize: "0.72rem",
                    fontWeight: "800",
                    letterSpacing: "2px",
                    padding: "4px 16px",
                    borderRadius: "20px",
                  }}
                >
                  MOST POPULAR
                </div>
              )}
              <h3 style={{ fontSize: "1.6rem", marginBottom: "4px" }}>
                {plan.name}
              </h3>
              <p
                style={{
                  color: "var(--text-secondary)",
                  fontSize: "0.9rem",
                  marginBottom: "20px",
                }}
              >
                {plan.desc}
              </p>
              <div
                style={{
                  fontSize: "3rem",
                  fontWeight: "800",
                  marginBottom: "28px",
                  lineHeight: 1,
                }}
              >
                {plan.price}
                <span
                  style={{
                    fontSize: "1rem",
                    color: "var(--text-secondary)",
                    fontWeight: "400",
                  }}
                >
                  /mo
                </span>
              </div>
              <ul
                style={{
                  flexGrow: 1,
                  marginBottom: "32px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                }}
              >
                {plan.perks.map((perk, j) => (
                  <li
                    key={j}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                    }}
                  >
                    <Check
                      size={18}
                      style={{ color: "var(--accent-primary)", flexShrink: 0 }}
                    />
                    <span style={{ fontSize: "0.95rem" }}>{perk}</span>
                  </li>
                ))}
              </ul>
              <button
                className={
                  plan.featured ? "btn btn-primary" : "btn btn-outline"
                }
                style={{ width: "100%", padding: "14px" }}
              >
                {plan.featured ? "Get Started — Pro" : `Choose ${plan.name}`}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
