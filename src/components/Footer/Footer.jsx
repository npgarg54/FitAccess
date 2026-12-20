/* Footer.jsx: Shared footer links and brand/contact information. */
import React from "react";
import { Dumbbell, ShieldCheck, MapPin, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./Footer.css";

// Render shared footer links across every page.
export default function Footer() {
  const navigate = useNavigate();
  // Navigate from footer links and scroll the new page to its top.
  const go = (path) => { navigate(path); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <footer style={{
      background: "var(--footer-bg)",
      borderTop: "1px solid rgba(255,255,255,.11)",
      color: "var(--text-secondary)",
      fontSize: ".875rem"
    }}>
      <div style={{ maxWidth: "var(--max-width)", margin: "0 auto", padding: "48px 24px 24px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,minmax(0,1fr))", gap:32 }}>
          <div>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:16}}>
              <div style={{width:32,height:32,borderRadius:8,background:"#10b981",display:"grid",placeItems:"center",color:"var(--text-primary)"}}><Dumbbell size={16}/></div>
              <span className="footer-logo-text" style={{fontSize:"1.15rem",fontWeight:900,color:"var(--text-primary)"}}>FIT<span className="footer-logo-accent" style={{color:"#10b981"}}>ACCESS</span></span>
            </div>
            <p style={{fontSize:12,lineHeight:1.7}}>India's pioneer unified fitness subscription. One flexible pass to unlock high-tier company & partner gym facilities wherever you relocate.</p>
            <div style={{display:"flex",alignItems:"center",gap:8,marginTop:16,fontSize:12,fontWeight:700,color:"#34d399"}}><ShieldCheck size={15}/><span></span></div>
          </div>

          <div>
            <h4 style={{fontWeight:700,color:"var(--text-primary)",margin:"0 0 12px",fontSize:12,textTransform:"uppercase",letterSpacing:1}}>Navigation</h4>
            <ul style={{display:"grid",gap:8,fontSize:12}}>
              <li><button onClick={()=>go("/locations")} style={linkStyle}>Find Gyms Near You</button></li>
              <li><button onClick={()=>go("/memberships")} style={linkStyle}>Membership & Pricing</button></li>
              <li><button onClick={()=>go("/scan-pass")} style={linkStyle}>QR Attendance Scanner</button></li>
              <li><button onClick={()=>go("/store")} style={linkStyle}>Protein & Supplements Store</button></li>
              <li><button onClick={()=>go("/reviews")} style={linkStyle}>Community & Reviews</button></li>
              <li><button onClick={()=>go("/account")} style={linkStyle}>Profile Dashboard</button></li>
            </ul>
          </div>

          <div>
            <h4 style={{fontWeight:700,color:"var(--text-primary)",margin:"0 0 12px",fontSize:12,textTransform:"uppercase",letterSpacing:1}}>Active Hub Cities</h4>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,fontSize:12}}>
              {["Mumbai","Bengaluru","Delhi NCR","Hyderabad","Pune","Chennai"].map(c=><span key={c} style={{display:"flex",alignItems:"center",gap:5}}><MapPin size={12} color="#10b981"/><span>{c}</span></span>)}
            </div>
          </div>

          <div style={{padding:16,borderRadius:12,background:"var(--glass-bg)",border:"1px solid var(--glass-border)"}}>
            <h4 style={{fontWeight:800,color:"var(--text-primary)",fontSize:12,margin:"0 0 6px"}}>One Pass. 500+ Gyms.</h4>
            <p style={{fontSize:11,lineHeight:1.6,color:"var(--text-secondary)",marginBottom:10}}>Instant QR check-in, flexible day passes, and curated supplements across India's top fitness hubs.</p>
            <button onClick={()=>go("/memberships")} style={{background:"none",border:"none",padding:0,color:"var(--accent-primary)",fontSize:12,fontWeight:700,cursor:"pointer"}}>Explore Memberships →</button>
          </div>
        </div>

        <div style={{marginTop:32,paddingTop:20,borderTop:"1px solid rgba(255,255,255,.09)",display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,fontSize:11,color:"#64748b",flexWrap:"wrap"}}>
          <p>© 2026 FitAccess Technologies Inc. All rights reserved.</p>
          <p style={{display:"flex",alignItems:"center",gap:5}}><span>Engineered for modern fitness nomads</span><Heart size={13} color="#ef4444" fill="#ef4444"/></p>
        </div>
      </div>
      <style>{`@media(max-width:900px){footer>div>div:first-child{grid-template-columns:repeat(2,minmax(0,1fr))!important}} @media(max-width:600px){footer>div>div:first-child{grid-template-columns:1fr!important}}`}</style>
    </footer>
  );
}

const linkStyle = { background:"none", border:"none", padding:0, color:"#94a3b8", cursor:"pointer", textAlign:"left", font: "inherit" };
