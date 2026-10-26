/* QrAttendance.jsx: customer pass display and owner-only QR scan simulation. */
import React, { useMemo, useState } from "react";
import {
  QrCode,
  ScanLine,
  History,
  CheckCircle,
  CalendarDays,
  ShieldCheck,
} from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import "./QrAttendance.css";

export default function QrAttendance() {
  const { bookings, attendance, verifyBooking, user, ownerGyms, setNotice } =
    useApp();
  const [selectedId, setSelectedId] = useState("");
  const [scanned, setScanned] = useState(false);

  // Customers can only view their own passes. They never receive scan/verification controls.
  const customerBookings = useMemo(
    () => bookings.filter((item) => item.memberEmail === user?.email),
    [bookings, user?.email],
  );
  // The owner scanner is restricted to bookings for gym IDs owned by the signed-in owner.
  const ownedGyms = ownerGyms.filter((gym) => gym.ownerEmail === user?.email);
  const ownedGymIds = ownedGyms.map((gym) => gym.id);
  const ownerBookings = useMemo(
    () =>
      bookings.filter(
        (item) =>
          item.ownerEmail === user?.email && ownedGymIds.includes(item.gymId),
      ),
    [bookings, user?.email, ownerGyms],
  );
  const ownerAttendance = attendance.filter(
    (item) =>
      item.ownerEmail === user?.email && ownedGymIds.includes(item.gymId),
  );
  const list = user?.role === "owner" ? ownerBookings : customerBookings;
  const selectedBooking =
    list.find((item) => item.id === selectedId) ||
    list.find((item) => item.status === "Active") ||
    list[0];
  const activeBooking =
    selectedBooking?.status === "Active" ? selectedBooking : null;

  // Simulate a scan only in an owner session; context verifies exact gym ownership again.
  const handleScan = () => {
    if (user?.role !== "owner") {
      setNotice("Only a gym owner can scan passes.");
      return;
    }
    if (!activeBooking) {
      setNotice("Select an active booking from one of your gyms.");
      return;
    }
    if (verifyBooking(activeBooking.id)) setScanned(true);
  };

  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="section-container qr-page-container">
      <p className="qr-page-tag">
        {user.role === "owner"
          ? "OWNER VERIFICATION DESK"
          : "YOUR DIGITAL ACCESS PASS"}
      </p>
      <h1 className="qr-page-title">
        {user.role === "owner" ? (
          <>
            QR ENTRY <span className="text-gradient">SCANNER</span>
          </>
        ) : (
          <>
            YOUR <span className="text-gradient">GYM PASS</span>
          </>
        )}
      </h1>
      <p className="qr-page-subtitle">
        {user.role === "owner"
          ? "Review requests and verify passes only for gyms you own."
          : "Show your pass QR to the gym owner when you arrive. Check-in is completed by the owner."}
      </p>
      <div className="mb-4">
        <Link to="/account" className="btn btn-outline back-link-btn">
          &larr; Back to Dashboard
        </Link>
      </div>
      {user.role === "owner" && ownedGyms.length === 0 ? (
        <div className="glass-panel owner-empty-list">
          <h3>No gym listings assigned</h3>
          <p className="muted">
            Publish your gym in Account → Manage gyms before scanning passes.
          </p>
          <Link className="btn btn-primary" to="/account">
            Manage gyms
          </Link>
        </div>
      ) : (
        <div className="qr-grid">
          <div className="glass-panel qr-main-panel">
            {user.role === "owner" && (
              <label className="qr-booking-select">
                Booking requests for your gyms
                <select
                  className="form-input"
                  value={selectedBooking?.id || ""}
                  onChange={(event) => {
                    setSelectedId(event.target.value);
                    setScanned(false);
                  }}
                >
                  <option value="">Choose a booking</option>
                  {ownerBookings.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.gymName} — {item.memberName} — {item.date} (
                      {item.status})
                    </option>
                  ))}
                </select>
              </label>
            )}
            <div className="qr-header-info">
              <div>
                <span className="badge badge-green">
                  {user.role === "owner"
                    ? activeBooking
                      ? activeBooking.status.toUpperCase()
                      : "OWNER SCANNER"
                    : selectedBooking
                      ? selectedBooking.status.toUpperCase()
                      : "NO PASS YET"}
                </span>
                <h2 className="qr-gym-name">
                  {selectedBooking?.gymName || "FitAccess Pass"}
                </h2>
                <p className="muted qr-gym-loc">
                  {selectedBooking
                    ? `${selectedBooking.city} · ${selectedBooking.date}`
                    : user.role === "owner"
                      ? "No booking requests yet"
                      : "Book a gym to generate your pass"}
                </p>
              </div>
              <div className="qr-header-right">
                <span className="muted qr-id">
                  {selectedBooking?.id || "—"}
                </span>
                <strong className="text-accent qr-time">
                  {selectedBooking?.slot || ""}
                </strong>
              </div>
            </div>
            {user.role !== "owner" && customerBookings.length > 1 && (
              <label className="qr-booking-select">
                Your passes
                <select
                  className="form-input"
                  value={selectedBooking?.id || ""}
                  onChange={(event) => setSelectedId(event.target.value)}
                >
                  {customerBookings.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.gymName} — {item.date} ({item.status})
                    </option>
                  ))}
                </select>
              </label>
            )}
            {selectedBooking ? (
              <div
                className={`qr-display-box ${scanned ? "scanned-success" : ""}`}
              >
                {user.role === "owner" && scanned ? (
                  <div className="scan-success-message animate-fade-in">
                    <CheckCircle size={64} color="var(--accent-primary)" />
                    <h3>Access Granted</h3>
                    <p>Pass verified for {selectedBooking.memberName}.</p>
                  </div>
                ) : (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 12,
                    }}
                  >
                    <div className="qr-code-wrapper">
                      <QrCode size={180} color="#111827" />
                    </div>
                    <span className="qr-code-text">
                      {selectedBooking.qrCodeValue}
                    </span>
                    <span className="text-accent qr-preview-label">
                      {user.role === "owner" ? (
                        <>
                          <ScanLine size={14} /> Pass ready for owner
                          verification
                        </>
                      ) : (
                        <>
                          <ShieldCheck size={14} /> Show this pass to the gym
                          owner
                        </>
                      )}
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <div className="qr-display-box">
                <div className="scan-success-message">
                  <QrCode size={54} />
                  <h3>
                    {user.role === "owner"
                      ? "No requests yet"
                      : "No gym pass yet"}
                  </h3>
                  <p>
                    {user.role === "owner"
                      ? "Customer bookings for your gyms will appear here."
                      : "Find a gym and book a pass to see your QR pass here."}
                  </p>
                  {user.role !== "owner" && (
                    <Link className="btn btn-primary" to="/locations">
                      Find a gym
                    </Link>
                  )}
                </div>
              </div>
            )}
            {user.role === "owner" && (
              <>
                {!scanned ? (
                  <button
                    onClick={handleScan}
                    className="btn btn-primary qr-scan-btn w-full"
                    disabled={!activeBooking}
                  >
                    Simulate Owner Scan
                  </button>
                ) : (
                  <button
                    onClick={() => setScanned(false)}
                    className="btn btn-outline qr-scan-btn mt-2 w-full"
                  >
                    Ready for next pass
                  </button>
                )}
              </>
            )}
            {user.role === "owner" && (
              <p className="muted" style={{ fontSize: 12, marginTop: 12 }}>
                Only bookings associated with your published gym IDs are shown.
                The verification action checks ownership again before updating
                attendance.
              </p>
            )}
          </div>
          <div className="glass-panel qr-logs-panel">
            <h3 className="logs-title">
              <History size={17} className="text-accent mr-2" />
              {user.role === "owner"
                ? "Your gym attendance"
                : "Your check-in history"}
            </h3>
            <div className="log-list mt-4">
              {(user.role === "owner"
                ? ownerAttendance
                : attendance.filter((item) => item.memberEmail === user.email)
              ).map((log, index) => (
                <div
                  className="log-item mb-3"
                  key={log.id || `${log.timestamp}-${index}`}
                >
                  <div className="log-item-header">
                    <span>{log.gymName || log.gym || "FitAccess Gym"}</span>
                    <span className="text-accent">Verified</span>
                  </div>
                  <div className="log-item-details muted">
                    <span>{log.city || "India"}</span>
                    <span>{log.timestamp || log.time || "Just now"}</span>
                  </div>
                </div>
              ))}
              {!(
                user.role === "owner"
                  ? ownerAttendance
                  : attendance.filter((item) => item.memberEmail === user.email)
              ).length && (
                <div className="log-item">
                  <div className="log-item-header">
                    <span>No check-ins yet</span>
                    <CalendarDays size={15} className="text-accent" />
                  </div>
                  <p className="muted" style={{ fontSize: 12, marginTop: 6 }}>
                    {user.role === "owner"
                      ? "Successful scans at your own gyms will appear here."
                      : "Your gym owner will verify your pass when you arrive."}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      <style>{`.qr-booking-select{display:grid;gap:7px;margin:16px 0;font-size:.82rem;color:var(--text-primary)}.qr-booking-select .form-input{margin-top:0;color:var(--text-primary);background:var(--glass-bg)}.qr-booking-select .form-input option{color:#f8fafc;background:#111827}.qr-code-text{max-width:100%;overflow-wrap:anywhere;text-align:center;font-size:.75rem;color:var(--text-secondary)}.qr-header-info,.qr-header-info h2,.qr-gym-name,.qr-id,.qr-time{color:var(--text-primary)}.qr-gym-loc{color:var(--text-secondary)}:root.light-theme .qr-booking-select .form-input option{color:#0f172a;background:#fff}:root.dark-theme .qr-booking-select .form-input{color:#f8fafc;background:#111827;border-color:rgba(148,163,184,.35)}:root.dark-theme .qr-booking-select .form-input option{color:#f8fafc;background:#111827}:root.dark-theme .qr-gym-name{color:#f8fafc}:root.dark-theme .qr-header-info .muted{color:#cbd5e1}`}</style>
    </div>
  );
}
