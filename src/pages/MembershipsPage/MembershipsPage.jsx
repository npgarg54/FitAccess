/* MembershipsPage.jsx: Customer membership selection and owner plan management. */
import React from "react";
import { Check } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { Link } from "react-router-dom";
import "./MembershipsPage.css";

const plans = [
  {
    name: "Basic",
    price: "₹999",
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
    price: "₹2,499",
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
    price: "₹6,499",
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

// Display published membership options to customers and owner management tools to owners.
// Choose the customer-facing plan catalog or the owner-facing plan tools.
export default function MembershipsPage() {
  const { choosePlan, user, ownerMemberships, removeOwnerMembership } = useApp();
  const customerPlans = [...plans, ...ownerMemberships.filter(plan => plan.status === "Published").map(plan => ({ ...plan, price: `₹${plan.price}`, desc: plan.description, featured: false }))];
  if (user?.role === "owner") return <div className="section-container owner-public-page"><p className="text-accent owner-page-kicker">OWNER WORKSPACE</p><h1 className="section-title">YOUR <span className="text-gradient">MEMBERSHIP PLANS</span></h1><p className="section-subtitle">Publish and maintain your own gym memberships. Customers use this page to choose plans; owners use it to manage their offers.</p><div className="owner-listing-actions"><Link className="btn btn-primary" to="/account">Manage memberships in account</Link></div><div className="owner-published-grid">{ownerMemberships.filter(plan => plan.ownerEmail === user.email).map(plan => <article className="glass-panel owner-published-card" key={plan.id}><span className="account-status-pill"><span/>{plan.status}</span><h3>{plan.name}</h3><strong>₹{plan.price}</strong><p>{plan.duration} · {plan.description}</p><p className="muted">{plan.perks.join(" · ")}</p><button className="btn btn-outline" onClick={() => removeOwnerMembership(plan.id)}>Remove plan</button></article>)}</div>{!ownerMemberships.some(plan => plan.ownerEmail === user.email) && <div className="glass-panel owner-empty-list"><h3>No memberships published yet</h3><p className="muted">Create your first plan from Account → Manage memberships.</p><Link className="btn btn-primary" to="/account">Open owner dashboard</Link></div>}</div>;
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
          {customerPlans.map((plan, i) => (
            <div
              key={plan.id || plan.name}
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
                  /{plan.duration === "Monthly" ? "mo" : (plan.duration || "mo")}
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
                onClick={() => choosePlan({ name: plan.name, price: plan.price, desc: plan.desc, perks: plan.perks })}
                className={plan.featured ? "btn btn-primary" : "btn btn-outline"}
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
