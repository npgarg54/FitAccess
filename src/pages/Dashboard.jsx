import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { useApp } from '../context/AppContext';
import {
  LogOut,
  QrCode,
  CreditCard,
  Activity,
  MapPin,
  TrendingUp,
  Calendar,
  Wallet,
  PlusCircle,
  ScanLine,
  CheckCircle2,
  History,
  Save,
  Sparkles,
  Zap,
  ShieldCheck,
  Building2,
  ChevronRight
} from 'lucide-react';

export default function Dashboard() {
  const {
    user,
    logout,
    updateUserProfile,
    topUpWallet,
    bookings,
    attendanceLogs,
    verifyAndCheckIn,
  } = useApp();

  const [topUpAmount, setTopUpAmount] = useState(500);
  const [profileName, setProfileName] = useState(user.name);
  const [profilePhone, setProfilePhone] = useState(user.phone);
  const [profileCity, setProfileCity] = useState(user.city || 'Mumbai');
  const [tokenTimer, setTokenTimer] = useState(15);

  useEffect(() => {
    const timer = setInterval(() => {
      setTokenTimer((prev) => (prev <= 1 ? 15 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);


  const activeBooking = bookings && bookings.length > 0 ? bookings[0] : null;

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    updateUserProfile({
      name: profileName,
      phone: profilePhone,
      city: profileCity,
    });
  };

  const handleQuickRecharge = (amt) => {
    topUpWallet(amt);
  };

  return (
    <div style={{ padding: '40px 24px 80px', maxWidth: 'var(--max-width)', margin: '0 auto', width: '100%' }}>
      {/* ══════════════════════════════════════
          1. ATHLETE PROFILE BANNER
      ══════════════════════════════════════ */}
      <div
        className="glass-panel"
        style={{
          padding: '28px 32px',
          marginBottom: '28px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px',
          background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.9) 100%)',
          border: '1px solid var(--glass-border)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '16px',
              background: 'var(--accent-gradient)',
              color: '#fff',
              fontSize: '1.8rem',
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 24px var(--accent-glow)',
            }}
          >
            {user.name.charAt(0)}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <h1 style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2.2rem)', fontWeight: 800, margin: 0 }}>
                {user.name}
              </h1>
              <span
                style={{
                  background: 'rgba(16, 185, 129, 0.15)',
                  color: 'var(--accent-primary)',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                }}
              >
                PRO ATHLETE
              </span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', margin: '4px 0 0' }}>
              {user.email} · Base City: <strong style={{ color: 'var(--accent-primary)' }}>{user.city}</strong> (Zero Relocation Friction)
            </p>
          </div>
        </div>

        <button
          onClick={logout}
          className="btn btn-outline"
          style={{
            color: '#f87171',
            borderColor: 'rgba(248, 113, 113, 0.3)',
            background: 'rgba(248, 113, 113, 0.08)',
            padding: '10px 20px',
            fontSize: '0.88rem',
          }}
        >
          <LogOut size={16} /> Sign Out
        </button>
      </div>

      {/* ══════════════════════════════════════
          2. WALLET & PASS BALANCES ROW
      ══════════════════════════════════════ */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px',
          marginBottom: '28px',
        }}
      >
        {/* Wallet Card */}
        <div
          className="glass-panel hover-card"
          style={{
            padding: '24px',
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(30, 41, 59, 0.7) 100%)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--accent-secondary)' }}>
              FitAccess Wallet
            </span>
            <Wallet size={20} style={{ color: 'var(--accent-primary)' }} />
          </div>

          <div>
            <div style={{ fontSize: '2.4rem', fontWeight: 900, lineHeight: 1, color: '#fff' }}>
              ₹{user.walletBalance}
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
              Universal credits for partner day passes & store gear
            </p>
          </div>

          {/* Quick Recharge controls */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {[500, 1000, 2000].map((amt) => (
              <button
                key={amt}
                onClick={() => handleQuickRecharge(amt)}
                style={{
                  padding: '6px 12px',
                  borderRadius: '6px',
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid var(--glass-border)',
                  color: '#fff',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                + ₹{amt}
              </button>
            ))}
            <div style={{ display: 'flex', gap: '6px', width: '100%', marginTop: '4px' }}>
              <input
                type="number"
                value={topUpAmount}
                onChange={(e) => setTopUpAmount(e.target.value)}
                placeholder="Custom ₹"
                style={{
                  flex: 1,
                  padding: '8px 12px',
                  borderRadius: '6px',
                  background: 'rgba(15, 23, 42, 0.7)',
                  border: '1px solid var(--glass-border)',
                  color: '#fff',
                  fontSize: '0.82rem',
                  outline: 'none',
                  fontFamily: 'inherit',
                }}
              />
              <button
                onClick={() => handleQuickRecharge(topUpAmount)}
                className="btn btn-primary"
                style={{ padding: '8px 16px', fontSize: '0.82rem' }}
              >
                Top Up
              </button>
            </div>
          </div>
        </div>

        {/* Day Passes Balance */}
        <div
          className="glass-panel hover-card"
          style={{
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--text-secondary)' }}>
              Day Pass Credits
            </span>
            <CreditCard size={20} style={{ color: 'var(--accent-primary)' }} />
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <span style={{ fontSize: '2.4rem', fontWeight: 900, lineHeight: 1, color: '#fff' }}>
                {user.passBalance}
              </span>
              <span style={{ fontSize: '0.9rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
                Passes Remaining
              </span>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
              Usable seamlessly across Mumbai, Delhi, Bengaluru & all 500+ gyms
            </p>
          </div>

          <Link
            to="/memberships"
            className="btn btn-outline"
            style={{ width: '100%', padding: '10px', fontSize: '0.85rem' }}
          >
            Buy More Day Passes
          </Link>
        </div>

        {/* Active Plan Status */}
        <div
          className="glass-panel hover-card"
          style={{
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--text-secondary)' }}>
              Current Active Plan
            </span>
            <Calendar size={20} style={{ color: '#38bdf8' }} />
          </div>

          <div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff' }}>
              {user.activePlan || 'City Nomad Monthly'}
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--accent-primary)', marginTop: '4px', fontWeight: 600 }}>
              Active until: {user.planExpiry || '2026-10-12'}
            </p>
          </div>

          <Link
            to="/memberships"
            className="btn btn-outline"
            style={{ width: '100%', padding: '10px', fontSize: '0.85rem' }}
          >
            Upgrade / Extend Tier
          </Link>
        </div>
      </div>

      {/* ══════════════════════════════════════
          3. ACTIVITY & PERFORMANCE STATS
      ══════════════════════════════════════ */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '16px',
          marginBottom: '28px',
        }}
      >
        {[
          { icon: <TrendingUp size={20} />, label: 'Workouts This Month', value: '14 Days' },
          { icon: <Building2 size={20} />, label: 'Gym Hubs Visited', value: '4 Gyms' },
          { icon: <Activity size={20} />, label: 'Active Streak', value: '5 Days' },
          { icon: <Zap size={20} />, label: 'Burn Output', value: '2,840 kcal' },
        ].map((s, i) => (
          <div
            key={i}
            className="glass-panel"
            style={{ padding: '18px 20px', display: 'flex', alignItems: 'center', gap: '14px' }}
          >
            <div
              style={{
                background: 'rgba(16, 185, 129, 0.12)',
                padding: '10px',
                borderRadius: '10px',
                color: 'var(--accent-primary)',
                flexShrink: 0,
              }}
            >
              {s.icon}
            </div>
            <div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.78rem', marginBottom: '2px' }}>
                {s.label}
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff', lineHeight: 1 }}>
                {s.value}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ══════════════════════════════════════
          4. MAIN GRID: TURNSTILE PASS & LOGS
      ══════════════════════════════════════ */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.4fr) minmax(0, 1fr)',
          gap: '28px',
          alignItems: 'start',
          marginBottom: '28px',
        }}
      >
        {/* Left Column: QR Turnstile Pass Ticket */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          <div
            className="glass-panel"
            style={{
              padding: '28px 32px',
              border: '2px solid rgba(16, 185, 129, 0.4)',
              background: 'linear-gradient(145deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.95) 100%)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <span
                  style={{
                    display: 'inline-block',
                    padding: '3px 10px',
                    borderRadius: '6px',
                    background: activeBooking && activeBooking.status === 'Checked-In' ? 'rgba(56, 189, 248, 0.15)' : 'rgba(16, 185, 129, 0.15)',
                    color: activeBooking && activeBooking.status === 'Checked-In' ? '#38bdf8' : 'var(--accent-primary)',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    marginBottom: '6px',
                  }}
                >
                  {activeBooking ? activeBooking.status : 'Active'} Day Pass
                </span>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, margin: 0, color: '#fff' }}>
                  {activeBooking ? activeBooking.gymName : 'FitAccess Universal Pass'}
                </h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: '2px 0 0' }}>
                  {activeBooking ? activeBooking.city : user.city} Center · Turnstile QR Access
                </p>
              </div>

              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '0.8rem', fontFamily: 'monospace', color: 'var(--text-muted)', display: 'block' }}>
                  ID: {activeBooking ? activeBooking.id : 'FA-9823-XYZ'}
                </span>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-primary)' }}>
                  {activeBooking ? activeBooking.slot : 'All-Day Access'}
                </span>
              </div>
            </div>

            {/* Dynamic Turnstile QR Matrix Box */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '28px 24px',
                borderRadius: '18px',
                background: '#070c14',
                border: '1px solid var(--glass-border)',
                marginBottom: '20px',
                position: 'relative',
              }}
            >
              {/* Genuine Scannable QR Frame with Corner Brackets & Laser Scan Line */}
              <div className="qr-scanner-frame" style={{ marginBottom: '18px' }}>
                <div className="qr-corner-tl" />
                <div className="qr-corner-tr" />
                <div className="qr-corner-bl" />
                <div className="qr-corner-br" />
                <div className="qr-laser-line" />

                <QRCodeSVG
                  value={`https://fitaccess.io/verify?passId=${activeBooking ? activeBooking.id : 'FA-9823-XYZ'}&token=${activeBooking ? activeBooking.qrCodeValue : 'FIT-MUMBAI-9823-VALID'}&athlete=${encodeURIComponent(user.name)}&hub=${encodeURIComponent(activeBooking ? activeBooking.gymName : 'FitAccess Iron Hub')}`}
                  size={195}
                  level="H"
                  includeMargin={true}
                  bgColor="#ffffff"
                  fgColor="#090e17"
                />
              </div>

              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '0.95rem', fontFamily: 'monospace', fontWeight: 800, letterSpacing: '2px', color: '#f8fafc', marginBottom: '8px' }}>
                  {activeBooking ? activeBooking.qrCodeValue : 'FIT-MUMBAI-9823-VALID'}
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--accent-primary)', fontWeight: 600, background: 'rgba(16, 185, 129, 0.1)', padding: '4px 12px', borderRadius: '20px', border: '1px solid rgba(16, 185, 129, 0.25)' }}>
                  <span
                    style={{
                      width: '7px',
                      height: '7px',
                      borderRadius: '50%',
                      background: 'var(--accent-primary)',
                      display: 'inline-block',
                      animation: 'pulse 1.5s infinite',
                    }}
                  />
                  <span>Dynamic turnstile token · Auto-refreshes in {tokenTimer}s</span>
                </div>
              </div>
            </div>

            {/* Receptionist Gate Simulator Box */}
            <div
              style={{
                padding: '18px 20px',
                borderRadius: '12px',
                background: 'rgba(16, 185, 129, 0.08)',
                border: '1px solid rgba(16, 185, 129, 0.25)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '14px',
              }}
            >
              <div style={{ maxWidth: '340px' }}>
                <strong style={{ fontSize: '0.85rem', color: '#fff', display: 'block', marginBottom: '2px' }}>
                  Receptionist Turnstile Scanner Simulator
                </strong>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  Click to simulate scanning this QR pass at any partner gym reception to verify entry & record attendance.
                </span>
              </div>

              <button
                disabled={activeBooking && activeBooking.status === 'Checked-In'}
                onClick={() => verifyAndCheckIn(activeBooking ? activeBooking.id : 'FA-9823-XYZ')}
                className="btn btn-primary"
                style={{
                  padding: '10px 20px',
                  fontSize: '0.82rem',
                  opacity: activeBooking && activeBooking.status === 'Checked-In' ? 0.6 : 1,
                  cursor: activeBooking && activeBooking.status === 'Checked-In' ? 'not-allowed' : 'pointer',
                }}
              >
                {activeBooking && activeBooking.status === 'Checked-In' ? (
                  <>
                    <CheckCircle2 size={16} /> Gate Unlocked
                  </>
                ) : (
                  <>
                    <ScanLine size={16} /> Simulate Scan & Deduct
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Attendance Logs & History */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          <div className="glass-panel" style={{ padding: '28px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <History size={18} style={{ color: 'var(--accent-primary)' }} />
                <h3 style={{ fontSize: '1.05rem', fontWeight: 800, margin: 0, color: '#fff' }}>
                  Turnstile Attendance Logs
                </h3>
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--accent-primary)', fontWeight: 700 }}>
                LIVE FEED
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {attendanceLogs && attendanceLogs.length > 0 ? (
                attendanceLogs.map((log) => (
                  <div
                    key={log.id}
                    style={{
                      padding: '12px 16px',
                      borderRadius: '10px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid var(--glass-border)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '4px',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ fontSize: '0.88rem', color: '#fff' }}>{log.gymName}</strong>
                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          color: 'var(--accent-primary)',
                          background: 'rgba(16, 185, 129, 0.12)',
                          padding: '2px 8px',
                          borderRadius: '12px',
                        }}
                      >
                        -1 Pass
                      </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      <span>{log.city} · {log.verificationType}</span>
                      <span style={{ color: 'var(--text-muted)' }}>{log.timestamp}</span>
                    </div>
                  </div>
                ))
              ) : (
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', textAlign: 'center', padding: '20px 0' }}>
                  No turnstile logs recorded yet.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          5. ACCOUNT & ZERO-COST RELOCATION SETTINGS
      ══════════════════════════════════════ */}
      <div className="glass-panel" style={{ padding: '32px' }}>
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: 0, color: '#fff' }}>
            Account & City Relocation Settings
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '4px 0 0' }}>
            Switch your primary working hub anytime with zero transfer or renewal penalties.
          </p>
        </div>

        <form onSubmit={handleProfileSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px' }}>
              Full Legal Name
            </label>
            <input
              type="text"
              value={profileName}
              onChange={(e) => setProfileName(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 14px',
                borderRadius: '8px',
                background: 'rgba(15, 23, 42, 0.8)',
                border: '1px solid var(--glass-border)',
                color: '#fff',
                fontSize: '0.88rem',
                outline: 'none',
                fontFamily: 'inherit',
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px' }}>
              Phone Number
            </label>
            <input
              type="text"
              value={profilePhone}
              onChange={(e) => setProfilePhone(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 14px',
                borderRadius: '8px',
                background: 'rgba(15, 23, 42, 0.8)',
                border: '1px solid var(--glass-border)',
                color: '#fff',
                fontSize: '0.88rem',
                outline: 'none',
                fontFamily: 'inherit',
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px' }}>
              Primary Working City (Zero Transfer Cost)
            </label>
            <select
              value={profileCity}
              onChange={(e) => setProfileCity(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 14px',
                borderRadius: '8px',
                background: '#0f172a',
                border: '1px solid var(--glass-border)',
                color: '#fff',
                fontSize: '0.88rem',
                outline: 'none',
                fontFamily: 'inherit',
                cursor: 'pointer',
              }}
            >
              <option value="Mumbai">Mumbai</option>
              <option value="Bengaluru">Bengaluru</option>
              <option value="Delhi NCR">Delhi NCR</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Pune">Pune</option>
              <option value="Chennai">Chennai</option>
            </select>
          </div>

          <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
            <button
              type="submit"
              className="btn btn-primary"
              style={{ padding: '12px 28px' }}
            >
              <Save size={16} />
              <span>Save Profile Updates</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
