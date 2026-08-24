import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  Dumbbell,
  MapPin,
  CreditCard,
  ShoppingBag,
  QrCode,
  Star,
  User,
  Menu,
  X,
  Sparkles,
  LogOut
} from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, cart, setIsCartOpen, setIsAuthOpen, logout } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const path = location.pathname;

  const navLinks = [
    { to: '/', label: 'Home', icon: Dumbbell },
    { to: '/locations', label: 'Locations', icon: MapPin },
    { to: '/memberships', label: 'Memberships', icon: CreditCard },
    { to: '/store', label: 'Store', icon: ShoppingBag },
    { to: '/dashboard', label: 'Scan Pass', icon: QrCode },
    { to: '/reviews', label: 'Reviews', icon: Star },
  ];

  const totalCartItems = cart.reduce((sum, item) => sum + item.qty, 0);

  const handleNavClick = (to) => {
    setMobileOpen(false);
    navigate(to);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fa-navbar">
      <div className="fa-navbar-inner">
        {/* Brand Logo */}
        <Link to="/" className="fa-logo">
          <div className="fa-logo-icon">
            <Dumbbell size={22} strokeWidth={2.5} />
          </div>
          <span>
            fit<span className="text-accent">Access</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="fa-nav-links">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive = path === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`fa-nav-link ${isActive ? 'active' : ''}`}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="fa-actions">
          {/* Cart Icon (Visual Option) */}
          <div
            className="fa-icon-btn"
            title="Cart"
            style={{ cursor: 'default' }}
          >
            <ShoppingBag size={18} />
          </div>

          {/* User Account / Sign In */}
          {user.isLoggedIn ? (
            <Link to="/dashboard" className="fa-user-badge">
              <div className="fa-avatar">
                {user.name.charAt(0)}
              </div>
              <div className="fa-user-text" style={{ textAlign: 'left', lineHeight: 1.2 }}>
                <p style={{ fontSize: '0.82rem', fontWeight: 700, margin: 0, color: '#f8fafc' }}>
                  {user.name.split(' ')[0]}
                </p>
                <p style={{ fontSize: '0.7rem', color: 'var(--accent-primary)', fontWeight: 600, margin: 0 }}>
                  {user.passBalance} Passes left
                </p>
              </div>
            </Link>
          ) : (
            <button
              onClick={() => setIsAuthOpen(true)}
              className="btn btn-primary"
              style={{ padding: '8px 18px', fontSize: '0.88rem' }}
            >
              Sign In
            </button>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="fa-mobile-toggle"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fa-mobile-drawer animate-fade-in">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = path === item.to;
              return (
                <button
                  key={item.to}
                  onClick={() => handleNavClick(item.to)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: 'none',
                    background: isActive ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                    color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    fontWeight: isActive ? 700 : 500,
                    fontSize: '0.95rem',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '16px' }}>
            {user.isLoggedIn ? (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link
                  to="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
                >
                  <div className="fa-avatar" style={{ width: '34px', height: '34px' }}>
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#fff' }}>{user.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
                      {user.passBalance} Passes · ₹{user.walletBalance}
                    </div>
                  </div>
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                  style={{
                    background: 'rgba(248, 113, 113, 0.1)',
                    border: '1px solid rgba(248, 113, 113, 0.25)',
                    color: '#f87171',
                    borderRadius: '8px',
                    padding: '6px 12px',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <LogOut size={14} />
                  <span>Out</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setMobileOpen(false);
                  setIsAuthOpen(true);
                }}
                className="btn btn-primary"
                style={{ width: '100%', padding: '12px' }}
              >
                Sign In / Register
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
