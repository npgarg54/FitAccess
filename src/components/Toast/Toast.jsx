/* Toast.jsx: App-wide temporary status message display. */
import React from "react";
import { CheckCircle2 } from "lucide-react";
import { useApp } from "../../context/AppContext";
import "./Toast.css";

// Subscribe to shared notice state and show temporary feedback messages.
export default function Toast() {
  const { notice } = useApp();
  if (!notice) return null;
  return <div role="status" style={{ position:"fixed", zIndex:3000, bottom:24, left:"50%", transform:"translateX(-50%)", background:"var(--bg-secondary)", border:"1px solid var(--accent-primary)", borderRadius:12, padding:"12px 18px", display:"flex", alignItems:"center", gap:8, boxShadow:"0 8px 30px #0005", maxWidth:"90vw" }}><CheckCircle2 size={18} color="var(--accent-primary)"/>{notice}</div>;
}
