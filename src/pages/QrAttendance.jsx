import React, { useState } from "react";
import { QrCode, ScanLine, History, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

export default function QrAttendance() {
  const [scanned, setScanned] = useState(false);
  const [scanning, setScanning] = useState(false);

  const handleScan = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setScanned(true);
    }, 1200);
  };

  return (
    <div className="section-container qr-page-container">
      <p className="qr-page-tag">TURNSTILE VERIFICATION SYSTEM</p>
      <h1 className="qr-page-title">
        QR ENTRY & <span className="text-gradient">DAY PASS</span>
      </h1>
      <p className="qr-page-subtitle">
        Scan your access pass at the gym turnstile.
      </p>

      <div className="mb-4">
        <Link to="/account" className="btn btn-outline back-link-btn">
          &larr; Back to Dashboard
        </Link>
      </div>

      <div className="qr-grid">
        <div className="glass-panel qr-main-panel">
          <div className="qr-header-info">
            <div>
              <span className="badge badge-green">ACTIVE PASS</span>
              <h2 className="qr-gym-name">FitAccess Iron Hub</h2>
              <p className="muted qr-gym-loc">Mumbai Center</p>
            </div>
            <div className="qr-header-right">
              <span className="muted qr-id">ID: FA-9823-XYZ</span>
              <strong className="text-accent qr-time">07:00 AM - 09:00 AM</strong>
            </div>
          </div>

          <div className={`qr-display-box ${scanned ? 'scanned-success' : ''}`}>
            {scanned ? (
              <div className="scan-success-message animate-fade-in">
                <CheckCircle size={64} color="var(--accent-primary)" />
                <h3>Access Granted</h3>
                <p>Enjoy your workout!</p>
              </div>
            ) : (
              <div className={scanning ? 'scanning-animation' : ''} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                <div className="qr-code-wrapper">
                  <div className="qr-scan-line"></div>
                  <QrCode size={180} color="#0f172a" />
                </div>
                <span className="qr-code-text">FIT-MUMBAI-8902-VALID</span>
                <span className="text-accent qr-preview-label">
                  <ScanLine size={14} />
                  {scanning ? 'Scanning...' : 'Ready to scan'}
                </span>
              </div>
            )}
          </div>

          {!scanned && (
            <button
              onClick={handleScan}
              disabled={scanning}
              className="btn btn-primary qr-scan-btn w-full"
            >
              {scanning ? 'Processing...' : 'Simulate Scan'}
            </button>
          )}
          {scanned && (
            <button
              onClick={() => setScanned(false)}
              className="btn btn-outline qr-scan-btn mt-2 w-full"
            >
              Reset Scanner
            </button>
          )}
        </div>

        <div className="glass-panel qr-logs-panel">
          <h3 className="logs-title">
            <History size={17} className="text-accent mr-2" />
            Attendance Logs
          </h3>

          <div className="log-list mt-4">
            {scanned && (
              <div className="log-item animate-fade-in mb-3">
                <div className="log-item-header">
                  <span>FitAccess Iron Hub</span>
                  <span className="text-accent">Verified</span>
                </div>
                <div className="log-item-details muted">
                  <span>Mumbai</span>
                  <span>Just now</span>
                </div>
              </div>
            )}
            <div className="log-item">
              <div className="log-item-header">
                <span>FitAccess Iron Hub</span>
                <span className="text-accent">Verified</span>
              </div>
              <div className="log-item-details muted">
                <span>Mumbai</span>
                <span>Yesterday, 07:45 AM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
