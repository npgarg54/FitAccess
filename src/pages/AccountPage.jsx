import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { QrCode, Activity, MapPin, TrendingUp, Calendar, Wallet, Save, Users, LogOut, DollarSign, Dumbbell, ShieldCheck, Settings } from "lucide-react";

export default function AccountPage() {
  const [role, setRole] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedRole = localStorage.getItem("fitaccess_role");
    if (!storedRole) {
      navigate("/login");
    } else {
      setRole(storedRole);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("fitaccess_role");
    navigate("/login");
  };

  if (!role) return null;

  return (
    <div className="account-page-container">
      <div className="account-header-bar">
        <div>
          <p className="account-preview-tag">ACCOUNT DASHBOARD</p>
          <h1 className="account-title">
            {role === "user" ? "Arjun Mehta" : role === "admin" ? "System Admin" : "Iron Temple Gym"}
          </h1>
        </div>
        <button onClick={handleLogout} className="btn btn-outline logout-btn">
          <LogOut size={16} /> Logout
        </button>
      </div>

      {role === "user" && <UserDashboard />}
      {role === "admin" && <AdminDashboard />}
      {role === "owner" && <OwnerDashboard />}
    </div>
  );
}

function UserDashboard() {
  const profile = {
    name: "Arjun Mehta",
    phone: "+91 98765 43210",
    email: "user@test.com",
    city: "Mumbai"
  };

  return (
    <>
      <div className="stats-grid">
        {[
          { icon: <TrendingUp size={22} />, label: "Workouts This Month", value: 13 },
          { icon: <MapPin size={22} />, label: "Gyms Visited", value: 3 },
          { icon: <Activity size={22} />, label: "Active Streak", value: "4d" },
          { icon: <Calendar size={22} />, label: "Classes Booked", value: 1 }
        ].map((s, i) => (
          <div key={i} className="glass-panel stat-card">
            <div className="stat-icon-wrapper">{s.icon}</div>
            <div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-value">{s.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-main-col">
          <div className="glass-panel dashboard-panel">
            <div className="panel-header-row">
              <h2 className="panel-title">Active Membership</h2>
              <span className="badge-active">ACTIVE</span>
            </div>
            <div className="membership-details">
              <div>
                <h3 className="membership-name">City Nomad Monthly</h3>
                <p className="membership-validity">Valid until 30 June 2026</p>
              </div>
              <div className="membership-price">
                <Wallet size={22} color="var(--accent-primary)" />
                <strong>₹1,500</strong>
              </div>
            </div>
          </div>

          <div className="glass-panel dashboard-panel">
            <h2 className="panel-title">Profile Summary</h2>
            
            <div className="profile-grid">
              <label className="profile-label">
                Full Name
                <div className="form-input read-only-input">{profile.name}</div>
              </label>
              <label className="profile-label">
                Phone
                <div className="form-input read-only-input">{profile.phone}</div>
              </label>
              <label className="profile-label">
                Email
                <div className="form-input read-only-input">{profile.email}</div>
              </label>
              <label className="profile-label">
                City
                <div className="form-input read-only-input">{profile.city}</div>
              </label>
            </div>
            
            <Link to="/profile-edit" className="btn btn-outline edit-btn" style={{ display: 'inline-flex', marginTop: '16px' }}>
              <Settings size={15} /> Edit Profile Details
            </Link>
          </div>
        </div>

        <div className="glass-panel pass-panel">
          <h2 className="panel-title mb-2">Your Access Pass</h2>
          <p className="pass-subtitle">Ready for your next workout?</p>
          
          <Link to="/scan-pass" className="btn btn-primary qr-link-btn">
            <QrCode size={20} className="mr-2" /> Show QR Code
          </Link>

          <p className="pass-id">ID: FA-9823-XYZ</p>
          <div className="pass-info-box">City Nomad Monthly · 12 passes</div>
        </div>
      </div>
    </>
  );
}

function AdminDashboard() {
  return (
    <>
      <div className="stats-grid">
        {[
          { icon: <Users size={22} />, label: "Total Users", value: "1,245" },
          { icon: <Dumbbell size={22} />, label: "Partner Gyms", value: "48" },
          { icon: <DollarSign size={22} />, label: "MRR", value: "₹4.5L" },
          { icon: <ShieldCheck size={22} />, label: "Active Issues", value: "2" }
        ].map((s, i) => (
          <div key={i} className="glass-panel stat-card">
            <div className="stat-icon-wrapper">{s.icon}</div>
            <div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-value">{s.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-panel dashboard-panel mb-4">
        <h2 className="panel-title">System Overview</h2>
        <p className="muted-text">Welcome to the FitAccess Administration portal. Here you can manage users, gyms, and view platform analytics.</p>
        <div className="admin-actions">
          <button className="btn btn-primary mr-2 mt-4">Manage Users</button>
          <button className="btn btn-outline mr-2 mt-4">Manage Gyms</button>
          <button className="btn btn-outline mt-4">View Reports</button>
        </div>
      </div>
    </>
  );
}

function OwnerDashboard() {
  return (
    <>
      <div className="stats-grid">
        {[
          { icon: <Activity size={22} />, label: "Check-ins Today", value: "142" },
          { icon: <Users size={22} />, label: "Active Members", value: "89" },
          { icon: <DollarSign size={22} />, label: "Revenue (MTD)", value: "₹85K" },
          { icon: <Calendar size={22} />, label: "Upcoming Classes", value: "4" }
        ].map((s, i) => (
          <div key={i} className="glass-panel stat-card">
            <div className="stat-icon-wrapper">{s.icon}</div>
            <div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-value">{s.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-main-col">
          <div className="glass-panel dashboard-panel">
            <div className="panel-header-row">
              <h2 className="panel-title">Gym Profile: Iron Temple</h2>
              <span className="badge-active">VERIFIED</span>
            </div>
            <div className="profile-grid mt-4">
              {[
                ["Manager", "Rajesh Kumar"],
                ["Location", "Andheri West, Mumbai"],
                ["Email", "owner@test.com"],
                ["Status", "Open (closes at 11PM)"]
              ].map(([label, value]) => (
                <label key={label} className="profile-label">
                  {label}
                  <div className="form-input read-only-input">{value}</div>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="glass-panel pass-panel">
          <h2 className="panel-title mb-2">Scanner Kiosk</h2>
          <p className="pass-subtitle">Verify user access passes.</p>
          <button className="btn btn-primary qr-link-btn mt-4">
            <QrCode size={20} className="mr-2" /> Launch Scanner
          </button>
        </div>
      </div>
    </>
  );
}

