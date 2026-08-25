import React from "react";
import { QrCode, Activity, MapPin, TrendingUp, Calendar, Wallet, Save } from "lucide-react";

export default function AccountPage() {
  return (
    <div
      style={{
        padding: "40px 32px 80px",
        maxWidth: "var(--max-width)",
        margin: "0 auto",
        width: "100%"
      }}
    >
      <div style={{ marginBottom: 32 }}>
        <p
          className="text-accent"
          style={{
            fontSize: ".85rem",
            fontWeight: 700,
            letterSpacing: 2,
            marginBottom: 4
          }}
        >
          ACCOUNT PREVIEW
        </p>

        <h1
          style={{
            fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
            fontWeight: 800
          }}
        >
          Arjun Mehta
        </h1>

        <p className="muted">Static account layout for Phase 1 evaluation.</p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 20,
          marginBottom: 32
        }}
      >
        {[
          { icon: <TrendingUp size={22} />, label: "Workouts This Month", value: 13 },
          { icon: <MapPin size={22} />, label: "Gyms Visited", value: 1 },
          { icon: <Activity size={22} />, label: "Active Streak", value: "4d" },
          { icon: <Calendar size={22} />, label: "Classes Booked", value: 1 }
        ].map((s, i) => (
          <div
            key={i}
            className="glass-panel"
            style={{
              padding: "20px 24px",
              display: "flex",
              alignItems: "center",
              gap: 16
            }}
          >
            <div
              style={{
                background: "rgba(16, 185, 129, .12)",
                padding: 12,
                borderRadius: 10,
                color: "var(--accent-primary)",
                flexShrink: 0
              }}
            >
              {s.icon}
            </div>

            <div>
              <div
                className="muted"
                style={{
                  fontSize: ".82rem",
                  marginBottom: 2
                }}
              >
                {s.label}
              </div>

              <div
                style={{
                  fontSize: "1.6rem",
                  fontWeight: 800,
                  lineHeight: 1
                }}
              >
                {s.value}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 340px",
          gap: 28,
          alignItems: "start"
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 28
          }}
        >
          <div
            className="glass-panel"
            style={{
              padding: "28px 32px"
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 20
              }}
            >
              <h2
                style={{
                  fontSize: "1rem",
                  fontWeight: 700,
                  color: "var(--text-secondary)",
                  textTransform: "uppercase",
                  letterSpacing: 1
                }}
              >
                Active Membership
              </h2>

              <span
                style={{
                  background: "rgba(16, 185, 129, .2)",
                  color: "var(--accent-primary)",
                  padding: "4px 12px",
                  borderRadius: 20,
                  fontSize: ".76rem",
                  fontWeight: 800
                }}
              >
                ACTIVE
              </span>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                flexWrap: "wrap",
                gap: 12
              }}
            >
              <div>
                <h3
                  style={{
                    fontSize: "1.7rem",
                    fontWeight: 800,
                    marginBottom: 4
                  }}
                >
                  City Nomad Monthly
                </h3>

                <p
                  className="text-accent"
                  style={{
                    fontSize: ".85rem"
                  }}
                >
                  Valid until 30 June 2026
                </p>
              </div>

              <div style={{ textAlign: "right" }}>
                <Wallet size={22} color="var(--accent-primary)" />
                <strong
                  style={{
                    fontSize: "1.15rem"
                  }}
                >
                  ₹1,500
                </strong>
              </div>
            </div>
          </div>

          <div
            className="glass-panel"
            style={{
              padding: "28px 32px"
            }}
          >
            <h2
              style={{
                fontSize: "1rem",
                fontWeight: 700,
                color: "var(--text-secondary)",
                textTransform: "uppercase",
                letterSpacing: 1,
                marginBottom: 20
              }}
            >
              Profile Settings
            </h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16
              }}
            >
              {[
                ["Full Name", "Arjun Mehta"],
                ["Phone", "+91 98765 43210"],
                ["Email", "arjun.fitness@gmail.com"],
                ["City", "Mumbai"]
              ].map(([label, value]) => (
                <label
                  key={label}
                  className="muted"
                  style={{
                    fontSize: ".8rem"
                  }}
                >
                  {label}
                  <div
                    className="form-input"
                    style={{
                      marginTop: 6,
                      opacity: .75
                    }}
                  >
                    {value}
                  </div>
                </label>
              ))}
            </div>

            <button
              className="btn btn-outline"
              disabled
              style={{
                marginTop: 16,
                opacity: .65
              }}
            >
              <Save
                size={15}
                style={{
                  marginRight: 7
                }}
              />
              Profile Editing — Phase 2
            </button>
          </div>
        </div>

        <div
          className="glass-panel"
          style={{
            padding: 32,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            background: "linear-gradient(145deg, rgba(16, 185, 129, .08), var(--glass-bg))"
          }}
        >
          <h2
            style={{
              fontSize: "1rem",
              fontWeight: 700,
              color: "var(--text-secondary)",
              textTransform: "uppercase",
              letterSpacing: 1,
              marginBottom: 6
            }}
          >
            Your Access Pass
          </h2>

          <p
            className="muted"
            style={{
              fontSize: ".85rem",
              marginBottom: 28
            }}
          >
            Static visual preview
          </p>

          <div
            style={{
              background: "#fff",
              padding: 20,
              borderRadius: 16,
              marginBottom: 20
            }}
          >
            <QrCode size={160} color="#0f172a" />
          </div>

          <p
            style={{
              fontWeight: 700,
              letterSpacing: 2,
              fontSize: ".9rem"
            }}
          >
            ID: FA-9823-XYZ
          </p>

          <div
            style={{
              width: "100%",
              marginTop: 20,
              padding: 14,
              borderRadius: 10,
              background: "rgba(16, 185, 129, .08)",
              fontSize: ".82rem",
              color: "var(--text-secondary)"
            }}
          >
            City Nomad Monthly · 12 passes
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 800px) {
          div[style*="grid-template-columns:1fr 340px"] {
            grid-template-columns: 1fr !important;
          }
          div[style*="grid-template-columns:1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}

