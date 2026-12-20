/* LocationsPage.jsx: Gym search/filter UI and customer day-pass booking workflow. */
import React, { useMemo, useState } from "react";
import {
  MapPin,
  Star,
  Clock,
  CalendarDays,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { Link } from "react-router-dom";
import "./LocationsPage.css";

// Filter the available gym catalog and handle the customer booking dialog.
export default function LocationsPage() {
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All Cities");
  const [type, setType] = useState("All Types");
  const [rating, setRating] = useState("Any Rating");
  const { bookGymPass, user, gyms, ownerGyms, removeOwnerGym, apiLoading } = useApp();
  const [selectedGym, setSelectedGym] = useState(null);
  const [bookingDate, setBookingDate] = useState(new Date().toISOString().slice(0, 10));
  const [bookingSlot, setBookingSlot] = useState("06:00 AM - 08:00 AM");
  // Confirm the selected gym/date/time and let context validate and create the pass.
  const confirmBooking = () => {
    if (!user) { setSelectedGym(null); window.location.href = "/login"; return; }
    if (bookGymPass(selectedGym, bookingDate, bookingSlot)) setSelectedGym(null);
  };


  const cities = ["All Cities", ...new Set([...gyms.map((g) => g.city), ...ownerGyms.map(g => g.city)])];
  const filteredGyms = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...gyms, ...ownerGyms].filter((g) => {
      const matchesSearch =
        !q ||
        [g.name, g.city, g.area, g.address, ...g.amenities]
          .join(" ")
          .toLowerCase()
          .includes(q);
      const matchesCity = city === "All Cities" || g.city === city;
      const matchesType = type === "All Types" || g.type === type;
      const matchesRating =
        rating === "Any Rating" || g.rating >= Number(rating);
      return matchesSearch && matchesCity && matchesType && matchesRating;
    });
  }, [search, city, type, rating, gyms, ownerGyms]);

  if (user?.role === "owner") return <div className="section-container owner-public-page"><p className="text-accent owner-page-kicker">OWNER WORKSPACE</p><h1 className="section-title">YOUR <span className="text-gradient">GYM LISTINGS</span></h1><p className="section-subtitle">As a gym owner, manage the locations you publish instead of booking another gym.</p><div className="owner-listing-actions"><Link className="btn btn-primary" to="/account">Manage gyms in account</Link></div><div className="owner-published-grid">{ownerGyms.filter(gym => gym.ownerEmail === user.email).map(gym => <article className="glass-panel owner-published-card" key={gym.id}><span className="account-status-pill"><span/>{gym.status}</span><h3>{gym.name}</h3><p>{gym.address}</p><p className="muted">{gym.city} · {gym.type}</p><strong>₹{gym.pricePerDay}/day</strong><button className="btn btn-outline" onClick={() => removeOwnerGym(gym.id)}>Remove listing</button></article>)}</div>{!ownerGyms.some(gym => gym.ownerEmail === user.email) && <div className="glass-panel owner-empty-list"><h3>No gyms published yet</h3><p className="muted">Create your first gym listing from Account → Manage gyms.</p><Link className="btn btn-primary" to="/account">Open owner dashboard</Link></div>}</div>;

  return (
    <div
      className="section-container"
      style={{ paddingTop: 55, paddingBottom: 80 }}
    >
      <div style={{ marginBottom: 28 }}>
        <p
          className="text-accent"
          style={{
            fontWeight: 700,
            letterSpacing: 3,
            fontSize: ".82rem",
            marginBottom: 8,
          }}
        >
          GYM LOCATOR
        </p>
        <h1
          style={{
            fontSize: "clamp(2rem,4vw,3rem)",
            fontWeight: 800,
            marginBottom: 8,
          }}
        >
          FIND YOUR <span className="text-gradient">NEXT GYM</span>
        </h1>
        <p className="muted" style={{ maxWidth: 720 }}>
          Explore FitAccess flagship arenas and verified partner gyms across
          India.
        </p>
      </div>

      <div className="glass-panel" style={{ padding: 18, marginBottom: 28 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 14,
            fontWeight: 700,
          }}
        >
          <SlidersHorizontal size={16} className="text-accent" /> Find a gym
        </div>
        <div
          className="filter-grid"
          style={{
            display: "grid",
            gridTemplateColumns:
              "minmax(220px,2fr) repeat(3,minmax(140px,1fr))",
            gap: 10,
          }}
        >
          <div style={{ position: "relative" }}>
            <Search
              size={16}
              style={{
                position: "absolute",
                left: 12,
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--text-secondary)",
              }}
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search gym, city, area or amenity"
              className="form-input"
              style={{ paddingLeft: 36 }}
            />
          </div>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="form-input"
          >
            {cities.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="form-input"
          >
            <option>All Types</option>
            <option>Owned</option>
            <option>Partnered</option>
          </select>
          <select
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            className="form-input"
          >
            <option>Any Rating</option>
            <option value="4.8">4.8+ Rating</option>
            <option value="4.6">4.6+ Rating</option>
            <option value="4">4.0+ Rating</option>
          </select>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            marginTop: 14,
            flexWrap: "wrap",
          }}
        >
          <span className="muted" style={{ fontSize: ".78rem" }}>
            {apiLoading ? "Loading gyms..." : <>Showing <strong className="text-accent">{filteredGyms.length}</strong> of{" "}
            {gyms.length + ownerGyms.length} fitness centers</>}
          </span>
          <button
            className="btn btn-outline"
            onClick={() => {
              setSearch("");
              setCity("All Cities");
              setType("All Types");
              setRating("Any Rating");
            }}
            style={{ padding: "7px 12px", fontSize: ".75rem" }}
          >
            Clear Filters
          </button>
        </div>
      </div>

      {filteredGyms.length === 0 ? (
        <div
          className="glass-panel"
          style={{ padding: 40, textAlign: "center" }}
        >
          <h3>No gyms found</h3>
          <p className="muted">Try changing your search or filters.</p>
        </div>
      ) : (
        <div
          className="card-grid"
          style={{ gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}
        >
          {filteredGyms.map((gym, i) => (
            <article
              key={gym.id}
              className="glass-panel hover-card"
              style={{
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                animation: `fadeInUp .5s ease ${i * 50}ms both`,
              }}
            >
              <div
                style={{
                  height: 190,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <img
                  src={gym.image || gyms[0]?.image}
                  alt={gym.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <span
                  style={{
                    position: "absolute",
                    top: 12,
                    left: 12,
                    padding: "5px 9px",
                    borderRadius: 7,
                    fontSize: 10,
                    fontWeight: 800,
                    background: "rgba(0,0,0,.68)",
                    color: "#fff",
                  }}
                >
                  {gym.city}
                </span>
                <span
                  style={{
                    position: "absolute",
                    top: 12,
                    right: 12,
                    padding: "5px 9px",
                    borderRadius: 7,
                    fontSize: 10,
                    fontWeight: 800,
                    background:
                      gym.type === "Owned"
                        ? "var(--accent-primary)"
                        : "#0891b2",
                    color: "#fff",
                  }}
                >
                  {gym.type === "Owned" ? "Company Flagship" : "Partnered Gym"}
                </span>
              </div>
              <div style={{ padding: 20, display: "flex", flexDirection: "column", flex: 1 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 12,
                    alignItems: "flex-start",
                  }}
                >
                  <h3 style={{ fontSize: "1.05rem", margin: 0 }}>{gym.name}</h3>
                  <div style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                    <strong className="text-accent">₹{gym.pricePerDay}</strong>
                    <span
                      className="muted"
                      style={{ display: "block", fontSize: 10 }}
                    >
                      / day
                    </span>
                  </div>
                </div>
                <p
                  className="muted"
                  style={{
                    fontSize: ".78rem",
                    margin: "10px 0",
                    display: "flex",
                    gap: 6,
                  }}
                >
                  <MapPin size={14} className="text-accent" />
                  {gym.address}
                </p>
                <div
                  style={{
                    display: "flex",
                    gap: 12,
                    fontSize: ".76rem",
                    color: "var(--text-secondary)",
                  }}
                >
                  <span
                    style={{
                      display: "flex",
                      gap: 4,
                      alignItems: "center",
                      color: "#fbbf24",
                    }}
                  >
                    <Star size={13} fill="currentColor" />
                    {gym.rating} ({gym.reviewsCount})
                  </span>
                  <span
                    style={{ display: "flex", gap: 4, alignItems: "center" }}
                  >
                    <Clock size={13} />
                    {gym.timing}
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 6,
                    marginTop: 12,
                    marginBottom: 18,
                  }}
                >
                  {gym.amenities.map((a) => (
                    <span
                      key={a}
                      className="badge badge-green"
                      style={{ fontSize: 10 }}
                    >
                      {a}
                    </span>
                  ))}
                </div>
                <button
                  className="btn btn-outline"
                  onClick={() => { setBookingDate(new Date().toISOString().slice(0, 10)); setSelectedGym(gym); }}
                  style={{ background:"var(--accent-secondary)", width:"100%", marginTop:"auto", padding:"10px 14px", fontSize:".85rem" }}
                >
                  <CalendarDays size={15} style={{ marginRight: 7 }} />
                  Book Day Pass — ₹{gym.pricePerDay}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
      {selectedGym && <div className="booking-backdrop" onClick={() => setSelectedGym(null)}><section className="booking-modal glass-panel" role="dialog" aria-modal="true" aria-label="Book a gym day pass" onClick={event => event.stopPropagation()}>
        <div className="booking-heading"><div><p className="text-accent" style={{fontWeight:800,fontSize:11,letterSpacing:2}}>DAY PASS RESERVATION</p><h2 style={{margin:"5px 0"}}>Book your workout</h2><p className="muted" style={{fontSize:13}}>{selectedGym.name} · {selectedGym.city}</p></div><button className="btn btn-outline" onClick={() => setSelectedGym(null)} aria-label="Close booking">×</button></div>
        <p className="booking-price">₹{selectedGym.pricePerDay} <span className="muted">per visit · uses a pass credit first if available</span></p>
        <label className="booking-label">Workout date<input className="form-input" type="date" min={new Date().toISOString().slice(0,10)} value={bookingDate} onChange={event => setBookingDate(event.target.value)} required /></label>
        <label className="booking-label">Preferred time slot<select className="form-input" value={bookingSlot} onChange={event => setBookingSlot(event.target.value)}><option>06:00 AM - 08:00 AM</option><option>08:00 AM - 10:00 AM</option><option>10:00 AM - 12:00 PM</option><option>05:00 PM - 07:00 PM</option><option>07:00 PM - 09:00 PM</option><option>Flexible (operating hours)</option></select></label>
        <div className="booking-wallet"><span>Available pass credits</span><strong>{user?.passBalance || 0}</strong><span>Wallet balance</span><strong>₹{(user?.walletBalance || 0).toLocaleString("en-IN")}</strong></div>
        <div className="booking-actions"><button className="btn btn-outline" onClick={() => setSelectedGym(null)}>Cancel</button><button className="btn btn-primary" onClick={confirmBooking}>Confirm booking</button></div>
      </section><style>{`.booking-backdrop{position:fixed;inset:0;z-index:1500;background:rgba(2,6,23,.68);display:grid;place-items:center;padding:18px;backdrop-filter:blur(4px)}.booking-modal{width:min(510px,100%);padding:26px;background:var(--bg-primary);box-shadow:0 24px 70px #0005}.booking-heading{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}.booking-heading h2{font-size:1.35rem}.booking-price{font-weight:800;font-size:1.25rem;margin:20px 0}.booking-price span{font-size:.78rem;font-weight:400}.booking-label{display:grid;gap:7px;margin:14px 0;font-size:.85rem;font-weight:700}.booking-wallet{display:grid;grid-template-columns:1fr auto;gap:9px 16px;padding:14px;margin-top:18px;background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:10px;font-size:.82rem}.booking-wallet span{color:var(--text-secondary)}.booking-actions{display:flex;justify-content:flex-end;gap:10px;margin-top:20px;flex-wrap:wrap}.booking-actions .btn{min-width:130px}@media(max-width:480px){.booking-modal{padding:18px}.booking-actions .btn{flex:1;min-width:0}}`}</style></div>}
    </div>
  );
}
