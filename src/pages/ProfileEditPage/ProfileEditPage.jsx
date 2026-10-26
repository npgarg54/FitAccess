/* ProfileEditPage.jsx: Profile editor with country-code phone validation. */
import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { User, Mail, Phone, MapPin, Save, ArrowLeft } from "lucide-react";
import { useApp } from "../../context/AppContext";
import "./ProfileEditPage.css";

// Edit the signed-in user's contact information with international phone validation.
export default function ProfileEditPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState(null);
  const { user, saveProfile, setNotice } = useApp();
  
  // Simulated initial state
  const [profile, setProfile] = useState({
    name: user?.name || "Arjun Mehta",
    phone: user?.phone || "+91 98765 43210",
    email: user?.email || "user@test.com",
    city: user?.city || "Mumbai"
  });

  useEffect(() => {
    const storedRole = localStorage.getItem("fitaccess_role");
    if (!storedRole) {
      navigate("/login");
    } else {
      setRole(storedRole);
    }
  }, [navigate]);

  // Stop the browser form submit, validate contact data, and persist the profile.
  const handleSave = (e) => {
    e.preventDefault();
    // Validate international phone format before saving contact details.
    if (!/^\+[1-9]\d{7,14}$/.test(profile.phone.replace(/[\s()-]/g, ""))) { setNotice("Enter a valid phone number with country code, e.g. +91 98765 43210."); return; }
    saveProfile({ ...profile, email: user.email });
    setNotice("Profile saved on this device");
    navigate("/account");
  };

  if (!role) return null;

  return (
    <div className="section-container" style={{ paddingTop: '80px', paddingBottom: '80px', minHeight: 'calc(100vh - var(--nav-height))', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div className="glass-panel profile-edit-panel animate-fade-in" style={{ width: '100%', maxWidth: '600px', padding: '48px' }}>
        <div style={{ marginBottom: '32px' }}>
          <Link to="/account" className="btn btn-outline" style={{ display: 'inline-flex', alignItems: 'center', padding: '8px 16px', fontSize: '0.85rem', marginBottom: '24px', border: 'none', background: 'rgba(255,255,255,0.05)' }}>
            <ArrowLeft size={16} style={{ marginRight: '8px' }} /> Back to Dashboard
          </Link>
          <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.2rem)', fontWeight: 800, marginBottom: '8px' }}>Edit Profile</h1>
          <p className="muted">Update your personal information and contact details.</p>
        </div>

        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="input-group">
            <label className="profile-edit-label">Full Name</label>
            <div className="input-wrapper">
              <User size={18} className="input-icon" />
              <input
                type="text"
                className="premium-input"
                value={profile.name}
                onChange={e => setProfile({...profile, name: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label className="profile-edit-label">Email Address</label>
            <div className="input-wrapper">
              <Mail size={18} className="input-icon" />
              <input
                type="email"
                className="premium-input"
                value={user?.email || profile.email}
                disabled
                required
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            <div className="input-group">
              <label className="profile-edit-label">Phone Number</label>
              <div className="input-wrapper">
                <Phone size={18} className="input-icon" />
                <input
                  type="tel"
                  className="premium-input"
                  placeholder="+91 98765 43210"
                  pattern="\\+[1-9][0-9 ()-]{7,20}"
                  title="Include country code, e.g. +91 98765 43210"
                  value={profile.phone}
                  onChange={e => setProfile({...profile, phone: e.target.value})}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label className="profile-edit-label">City</label>
              <div className="input-wrapper">
                <MapPin size={18} className="input-icon" />
                <input
                  type="text"
                  className="premium-input"
                  value={profile.city}
                  onChange={e => setProfile({...profile, city: e.target.value})}
                  required
                />
              </div>
            </div>
          </div>

          <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'flex-end', gap: '16px' }}>
            <Link to="/account" className="btn btn-outline" style={{ padding: '12px 24px' }}>Cancel</Link>
            <button type="submit" className="btn btn-primary" style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Save size={18} /> Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
