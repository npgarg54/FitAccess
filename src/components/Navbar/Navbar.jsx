import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Dumbbell, Sun, Moon, MapPin, ShoppingBag, CreditCard, QrCode, Star, Menu, X } from "lucide-react";
import { useApp } from "../../context/AppContext";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { cart, setCartOpen, theme, setTheme } = useApp();
  const cartCount = cart.reduce((total, item) => total + Number(item.quantity || 0), 0);
  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  const links = [
    ["/", "Home", Dumbbell],
    ["/locations", "Gym Locator", MapPin],
    ["/memberships", "Memberships", CreditCard],
    ["/store", "Store", ShoppingBag],
    ["/scan-pass", "Scan Pass", QrCode],
    ["/reviews", "Reviews", Star],
  ];

  const go = (path) => {
    setMobileOpen(false);
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goHomeTop = () => { setMobileOpen(false); navigate("/"); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <header style={{
      position:"fixed", top:0, left:0, right:0, height:"var(--nav-height)", zIndex:1000,
      borderBottom:"1px solid var(--glass-border)", background:"rgba(30,41,59,.80)",
      backdropFilter:"blur(12px)", WebkitBackdropFilter:"blur(12px)"
    }}>
      <div style={{maxWidth:"var(--max-width)",height:"100%",margin:"0 auto",padding:"0 24px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:18}}>
        <Link to="/" onClick={goHomeTop} style={{display:"flex",alignItems:"center",gap:8,fontWeight:800,fontSize:"1.5rem",flexShrink:0}}>
          <Dumbbell className="text-accent" size={32}/>
          <span>fit<span className="text-accent">Access</span></span>
        </Link>

        <nav className="desktop-only" style={{display:"flex",alignItems:"center",gap:20,fontWeight:500}}>
          {links.map(([path,label,Icon]) => {
            const active = path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);
            return <button key={path} className="nav-btn" onClick={()=>go(path)} style={{
              display:"flex",alignItems:"center",gap:6,padding:"7px 4px",
              color:active?"var(--accent-primary)":"var(--text-primary)", fontWeight:active?700:500
            }}><Icon size={15}/>{label}</button>;
          })}
        </nav>

        <div className="desktop-only" style={{display:"flex",alignItems:"center",gap:8}}>
          <button aria-label="Toggle color theme" onClick={toggleTheme} title="Toggle light/dark theme"
            style={{background:"transparent",border:"none",color:"var(--text-secondary)",padding:8}}>
            {theme === "dark" ? <Sun size={19}/> : <Moon size={19}/>}
          </button>
          <button aria-label={`Open cart, ${cartCount} items`} onClick={() => setCartOpen(true)} title="Open cart"
            style={{position:"relative",background:"transparent",border:"none",color:"var(--text-secondary)",padding:8}}>
            <ShoppingBag size={19}/>{cartCount > 0 && <span className="nav-cart-count">{cartCount}</span>}
          </button>
          <button onClick={()=>go("/account")} style={{display:"flex",alignItems:"center",gap:8,padding:"7px 11px",border:"1px solid var(--glass-border)",borderRadius:999,background:"var(--glass-bg)",color:"var(--text-primary)"}}>
            {localStorage.getItem("fitaccess_role") ? (
              <>
                <span style={{width:25,height:25,borderRadius:"50%",background:"var(--accent-primary)",display:"grid",placeItems:"center",fontSize:12,fontWeight:800,color:"#fff"}}>
                  {localStorage.getItem("fitaccess_role") === "user" ? "A" : localStorage.getItem("fitaccess_role") === "admin" ? "S" : "I"}
                </span>
                <span style={{fontSize:12,fontWeight:700}}>
                  {localStorage.getItem("fitaccess_role") === "user" ? "Arjun" : localStorage.getItem("fitaccess_role") === "admin" ? "Admin" : "Iron Temple"}
                </span>
              </>
            ) : (
              <>
                <span style={{width:25,height:25,borderRadius:"50%",background:"rgba(255,255,255,0.1)",display:"grid",placeItems:"center",fontSize:12,fontWeight:800,color:"#fff"}}>?</span>
                <span style={{fontSize:12,fontWeight:700}}>Sign in</span>
              </>
            )}
          </button>
        </div>

        <div className="mobile-only" style={{alignItems:"center",gap:5}}>
          <button onClick={toggleTheme} aria-label="Toggle color theme" style={{background:"transparent",border:"none",color:"var(--text-secondary)",padding:7}}>{theme === "dark" ? <Sun size={19}/> : <Moon size={19}/>}</button>
          <button onClick={() => { setCartOpen(true); setMobileOpen(false); }} aria-label={`Open cart, ${cartCount} items`} style={{background:"transparent",border:"none",color:"var(--text-secondary)",padding:7}}><ShoppingBag size={19}/>{cartCount > 0 && <span className="nav-cart-count">{cartCount}</span>}</button>
          <button onClick={()=>setMobileOpen(!mobileOpen)} style={{background:"transparent",border:"none",color:"var(--text-primary)",padding:7}}>{mobileOpen?<X size={24}/>:<Menu size={24}/>}</button>
        </div>
      </div>

      {mobileOpen && <div style={{position:"absolute",top:"var(--nav-height)",left:0,right:0,padding:"10px 20px 18px",background:"rgba(15,23,42,.98)",borderBottom:"1px solid var(--glass-border)",backdropFilter:"blur(16px)"}}>
        {links.map(([path,label,Icon]) => <button key={path} onClick={()=>go(path)} style={{width:"100%",display:"flex",alignItems:"center",gap:12,padding:"12px",border:"none",borderRadius:9,background:location.pathname===path?"rgba(16,185,129,.1)":"transparent",color:location.pathname===path?"var(--accent-primary)":"var(--text-secondary)",textAlign:"left",fontWeight:600}}><Icon size={18}/>{label}</button>)}
        <button onClick={()=>go("/account")} style={{width:"100%",marginTop:8,padding:"12px",border:"1px solid var(--glass-border)",borderRadius:9,background:"var(--glass-bg)",color:"var(--text-primary)",textAlign:"left",fontWeight:700}}>
          {localStorage.getItem("fitaccess_role") ? "Account Dashboard" : "Sign In"}
        </button>
      </div>}
    </header>
  );
}
