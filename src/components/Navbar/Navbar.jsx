/* Navbar.jsx: Shared site navigation, account entry, cart indicator, and theme toggle. */
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Dumbbell, MapPin, CreditCard, ShoppingBag, QrCode, Star, Moon, Sun, Menu, X } from "lucide-react";
import { useApp } from "../../context/AppContext";
import "./Navbar.css";

// Render global navigation and adapt its actions to the current user/theme.
export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, setTheme, cart, setCartOpen, user } = useApp();
  const links = [
    ["/", "Home", Dumbbell], ["/locations", "Gym Locator", MapPin],
    ["/memberships", "Memberships", CreditCard], ["/store", "Store", ShoppingBag],
    ["/scan-pass", "Scan Pass", QrCode], ["/reviews", "Reviews", Star],
  ];
  // Navigate to a page and keep route changes consistent with the navbar.
  const go = (path) => {
    setMobileOpen(false); navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const ThemeIcon = theme === "dark" ? Sun : Moon;

  return <header style={{ position:"fixed", top:0, left:0, right:0, height:"var(--nav-height)", zIndex:1000, borderBottom:"1px solid var(--glass-border)", background:"var(--nav-bg)", backdropFilter:"blur(12px)", WebkitBackdropFilter:"blur(12px)" }}>
    <div style={{ maxWidth:"var(--max-width)", height:"100%", margin:"0 auto", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", gap:18 }}>
      <Link to="/" onClick={() => go("/")} style={{ display:"flex", alignItems:"center", gap:8, fontWeight:800, fontSize:"1.65rem", flexShrink:0 }}>
        <Dumbbell className="text-accent" size={34}/><span>fit<span className="text-accent">Access</span></span>
      </Link>
      <nav className="desktop-only" style={{ display:"flex", alignItems:"center", gap:24, fontWeight:500 }}>
        {links.map(([path,label,Icon]) => {
          const active = path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);
          return <button key={path} className="nav-btn" onClick={() => go(path)} style={{ display:"flex", alignItems:"center", gap:7, padding:"7px 4px", color:active?"var(--accent-primary)":"var(--text-primary)", fontWeight:active?700:500 }}><Icon size={17}/>{label}</button>;
        })}
      </nav>
      <div className="desktop-only" style={{ display:"flex", alignItems:"center", gap:8 }}>
        <button aria-label="Toggle light and dark theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} title="Toggle theme" style={{ background:"transparent", border:0, color:"var(--text-secondary)", padding:8 }}><ThemeIcon size={19}/></button>
        <button aria-label="Open shopping cart" onClick={() => setCartOpen(true)} title="Shopping cart" style={{ position:"relative", background:"transparent", border:0, color:"var(--text-secondary)", padding:8 }}>
          <ShoppingBag size={19}/>{cartCount > 0 && <span style={{ position:"absolute", top:0, right:0, minWidth:18, height:18, borderRadius:99, background:"var(--accent-primary)", color:"#fff", fontSize:11, display:"grid", placeItems:"center" }}>{cartCount}</span>}
        </button>
        <button onClick={() => go(user ? "/account" : "/login")} style={{ display:"flex", alignItems:"center", gap:8, padding:"8px 14px", border:"1px solid var(--glass-border)", borderRadius:999, background:"var(--glass-bg)", color:"var(--text-primary)" }}>
          <span style={{ width:28, height:28, borderRadius:"50%", background:"var(--accent-primary)", display:"grid", placeItems:"center", fontSize:13, fontWeight:800, color:"#fff" }}>{user ? (user.name || "U").charAt(0).toUpperCase() : "?"}</span>
          <span style={{ fontSize:14, fontWeight:700 }}>{user ? (user.name || "Account").split(" ")[0] : "Sign in"}</span>
        </button>
      </div>
      <div className="mobile-only" style={{ alignItems:"center", gap:5 }}>
        <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Toggle theme" style={{ background:"transparent", border:0, color:"var(--text-secondary)", padding:7 }}><ThemeIcon size={19}/></button>
        <button onClick={() => setCartOpen(true)} aria-label="Open cart" style={{ background:"transparent", border:0, color:"var(--text-secondary)", padding:7, position:"relative" }}><ShoppingBag size={19}/>{cartCount > 0 && <span>{cartCount}</span>}</button>
        <button onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu" style={{ background:"transparent", border:0, color:"var(--text-primary)", padding:7 }}>{mobileOpen?<X size={24}/>:<Menu size={24}/>}</button>
      </div>
    </div>
    {mobileOpen && <div style={{ position:"absolute", top:"var(--nav-height)", left:0, right:0, padding:"10px 20px 18px", background:"var(--bg-secondary)", borderBottom:"1px solid var(--glass-border)", backdropFilter:"blur(16px)" }}>
      {links.map(([path,label,Icon]) => <button key={path} onClick={() => go(path)} style={{ width:"100%", display:"flex", alignItems:"center", gap:12, padding:12, border:0, borderRadius:9, background:location.pathname===path?"rgba(16,185,129,.1)":"transparent", color:location.pathname===path?"var(--accent-primary)":"var(--text-secondary)", textAlign:"left", fontWeight:600 }}><Icon size={18}/>{label}</button>)}
      <button onClick={() => go(user ? "/account" : "/login")} style={{ width:"100%", marginTop:8, padding:12, border:"1px solid var(--glass-border)", borderRadius:9, background:"var(--glass-bg)", color:"var(--text-primary)", textAlign:"left", fontWeight:700 }}>{user ? "Account Dashboard" : "Sign In"}</button>
    </div>}
  </header>;
}
