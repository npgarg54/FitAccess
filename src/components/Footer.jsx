import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Dumbbell, ShieldCheck, MapPin, Heart, Sparkles, ArrowRight } from 'lucide-react';

export default function Footer() {
  const navigate = useNavigate();

  const handleNav = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const hubCities = [
    'Mumbai', 'Bengaluru', 'Delhi NCR', 'Hyderabad', 'Pune', 'Chennai'
  ];

  return (
    <footer className="fa-footer">
      <div className="fa-footer-inner">
        <div className="fa-footer-grid">
          {/* Brand Column */}
          <div className="fa-footer-col" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="fa-logo">
              <div className="fa-logo-icon" style={{ width: '34px', height: '34px' }}>
                <Dumbbell size={18} strokeWidth={2.5} />
              </div>
              <span style={{ fontSize: '1.25rem' }}>
                fit<span className="text-accent">Access</span>
              </span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: '1.7', maxWidth: '320px', margin: 0 }}>
              India & global unified fitness network. One flexible day pass to unlock high-tier gym facilities and recovery zones with zero relocation friction.
            </p>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '8px 12px', borderRadius: '10px',
              background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.2)',
              color: 'var(--accent-primary)', fontSize: '0.78rem', fontWeight: 600
            }}>
              <ShieldCheck size={16} />
              <span>100% Multi-City Flexibility Guarantee</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="fa-footer-col">
            <h4>Navigation</h4>
            <ul>
              <li><button onClick={() => handleNav('/locations')}>Gym Locator & Hubs</button></li>
              <li><button onClick={() => handleNav('/memberships')}>Memberships & Day Passes</button></li>
              <li><button onClick={() => handleNav('/dashboard')}>QR Turnstile Pass</button></li>
              <li><button onClick={() => handleNav('/store')}>Supplements & Store</button></li>
              <li><button onClick={() => handleNav('/reviews')}>Athlete Reviews</button></li>
            </ul>
          </div>

          {/* Active Hub Cities */}
          <div className="fa-footer-col">
            <h4>Active Hub Cities</h4>
            <div className="fa-hub-grid">
              {hubCities.map((city) => (
                <div key={city} className="fa-hub-tag">
                  <MapPin size={13} style={{ color: 'var(--accent-primary)' }} />
                  <span>{city}</span>
                </div>
              ))}
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '12px' }}>
              Zero transfer fee when switching primary work hubs.
            </p>
          </div>

          {/* Project Edition Box */}
          <div className="fa-footer-col">
            <div style={{
              padding: '18px 20px',
              borderRadius: '14px',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid var(--glass-border)',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-primary)', fontSize: '0.8rem', fontWeight: 700 }}>
                <Sparkles size={14} />
                <span>FitAccess Universal Edition</span>
              </div>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: '1.6', margin: 0 }}>
                Equipped with client state persistence, dynamic turnstile gate simulation, live wallet recharge, and unified multi-hub routing.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="fa-footer-bottom">
          <p>© {new Date().getFullYear()} FitAccess Technologies Inc. All rights reserved.</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span>Engineered for modern fitness nomads</span>
            <Heart size={14} style={{ color: '#ef4444', fill: '#ef4444' }} />
          </div>
        </div>
      </div>
    </footer>
  );
}
