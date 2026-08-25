import React from "react";
import { QrCode, ScanLine, History } from "lucide-react";

export default function QrAttendance() {
  return (
    <div
      className="section-container"
      style={{
        paddingTop: 55,
        paddingBottom: 80
      }}
    >
      <p
        className="text-accent"
        style={{
          fontSize: ".78rem",
          fontWeight: 800,
          letterSpacing: 2
        }}
      >
        TURNSTILE VERIFICATION SYSTEM
      </p>

      <h1
        style={{
          fontSize: "clamp(2rem, 4vw, 3rem)",
          margin: "5px 0 8px"
        }}
      >
        QR ENTRY & <span className="text-gradient">DAY PASS</span>
      </h1>

      <p
        className="muted"
        style={{
          marginBottom: 28
        }}
      >
        Static preview of the FitAccess access pass. QR verification will be integrated later.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: 28,
          alignItems: "start"
        }}
      >
        <div
          className="glass-panel"
          style={{
            padding: 28,
            borderColor: "rgba(16, 185, 129, .5)"
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 15,
              borderBottom: "1px solid var(--glass-border)",
              paddingBottom: 18
            }}
          >
            <div>
              <span className="badge badge-green">ACTIVE PASS</span>
              <h2
                style={{
                  margin: "8px 0 2px",
                  fontSize: "1.25rem"
                }}
              >
                FitAccess Iron Hub
              </h2>
              <p
                className="muted"
                style={{
                  fontSize: ".78rem"
                }}
              >
                Mumbai Center
              </p>
            </div>

            <div style={{ textAlign: "right" }}>
              <span
                className="muted"
                style={{
                  fontSize: ".72rem"
                }}
              >
                ID: FA-9823-XYZ
              </span>
              <strong
                className="text-accent"
                style={{
                  display: "block",
                  fontSize: ".75rem"
                }}
              >
                07:00 AM - 09:00 AM
              </strong>
            </div>
          </div>

          <div
            style={{
              margin: "24px 0",
              padding: 25,
              borderRadius: 16,
              background: "rgba(15, 23, 42, .55)",
              display: "grid",
              placeItems: "center",
              gap: 12
            }}
          >
            <div
              style={{
                padding: 15,
                background: "#fff",
                borderRadius: 16,
                border: "4px solid var(--accent-primary)"
              }}
            >
              <QrCode size={180} color="#0f172a" />
            </div>

            <span
              style={{
                fontFamily: "monospace",
                fontSize: ".75rem"
              }}
            >
              FIT-MUMBAI-8902-VALID
            </span>

            <span
              className="text-accent"
              style={{
                fontSize: ".75rem",
                display: "flex",
                gap: 5
              }}
            >
              <ScanLine size={14} />
              Static QR preview
            </span>
          </div>

          <button
            className="btn btn-outline"
            disabled
            style={{
              width: "100%",
              opacity: .65
            }}
          >
            QR Scan Functionality — Phase 2
          </button>
        </div>

        <div
          className="glass-panel"
          style={{
            padding: 22
          }}
        >
          <h3
            style={{
              fontSize: ".95rem",
              display: "flex",
              alignItems: "center",
              gap: 7,
              marginBottom: 16
            }}
          >
            <History size={17} className="text-accent" />
            Attendance Logs
          </h3>

          <div
            style={{
              padding: 12,
              borderRadius: 10,
              background: "rgba(255, 255, 255, .035)",
              border: "1px solid var(--glass-border)",
              fontSize: ".72rem"
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontWeight: 700
              }}
            >
              <span>FitAccess Iron Hub</span>
              <span className="text-accent">Verified</span>
            </div>

            <div
              className="muted"
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 8,
                marginTop: 4
              }}
            >
              <span>Mumbai</span>
              <span>Yesterday, 07:45 AM</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 800px) {
          .section-container > div[style*="grid-template-columns:2fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
