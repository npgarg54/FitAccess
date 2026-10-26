/*
 * NotFoundPage.jsx
 * Friendly fallback page shown whenever a visitor enters an unknown URL.
 * The gym-themed artwork lives in /public so Vite can serve it as a static asset.
 */
import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Dumbbell, Home, Search } from "lucide-react";
import "./NotFoundPage.css";

/** Explain that the requested route does not exist and offer safe navigation back. */
export default function NotFoundPage() {
  const navigate = useNavigate();

  /** Return visitors to the FitAccess landing page and reset scroll position. */
  const goHome = () => {
    navigate("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /** Use browser history when available; otherwise take the visitor home. */
  const goBack = () => {
    if (window.history.length > 1) navigate(-1);
    else goHome();
  };

  return (
    <section className="not-found-page" aria-labelledby="not-found-title">
      <div className="not-found-content">
        <div className="not-found-art-wrap">
          <img
            className="not-found-art"
            src="/fitaccess-404-illustration.png"
            alt="A puzzled gym-goer sitting beside a large 404 sign in a gym"
          />
        </div>

        <p className="not-found-eyebrow"><Dumbbell size={16} /> WRONG TURN, RIGHT FITNESS JOURNEY</p>
        <h1 id="not-found-title">Oops! Page Not Found</h1>
        <p className="not-found-description">
          Looks like this page has skipped its workout. The link may be incorrect
          or the page may have moved. Let’s get you back on track.
        </p>

        <div className="not-found-actions">
          <button className="not-found-home-button" type="button" onClick={goHome}>
            <Home size={18} /> Go to Homepage
          </button>
          <button className="not-found-back-button" type="button" onClick={goBack}>
            <ArrowLeft size={17} /> Go Back
          </button>
        </div>

        <p className="not-found-help"><Search size={14} /> Try using the navigation menu to find gyms, memberships, or the store.</p>
      </div>
    </section>
  );
}
