import React from "react";
import { CheckCircle2, X } from "lucide-react";
import { useApp } from "../../context/AppContext";
import "./Toast.css";

export default function Toast() {
  const { notice, setNotice } = useApp();
  if (!notice) return null;
  return <div className="fitaccess-toast" role="status" aria-live="polite">
    <CheckCircle2 size={19} />
    <span>{notice}</span>
    <button type="button" aria-label="Dismiss notification" onClick={() => setNotice("")}><X size={16}/></button>
  </div>;
}
