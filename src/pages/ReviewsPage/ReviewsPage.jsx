/* ReviewsPage.jsx: Educational & professional Reviews Page demonstrating:
 * 1. Navigation Layout and Page Structure (Multi-page SPA layout & routing)
 * 2. Context API & State Management (Global Context vs. Local State, Async Loading & Error Handling)
 * 3. Form Handling in React (Validation strategies & Reusable Input Components)
 */
import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Star,
  ShieldCheck,
  CheckCircle2,
  ThumbsUp,
  Search,
  SlidersHorizontal,
  X,
  MapPin,
  Sparkles,
  Award,
  MessageSquarePlus,
  RotateCcw,
  Check,
  ArrowRight,
  Loader2,
  AlertCircle,
} from "lucide-react";

// TOPIC 2: Context API & State Management (Consuming Global App Context)
import { useApp } from "../../context/AppContext";
import "./ReviewsPage.css";

// TOPIC 3: Form Handling in React (Importing Reusable Input Components)
import {
  TextInput,
  TextAreaInput,
  SelectInput,
  StarRatingInput,
} from "../../components/FormControls/FormControls";

// Static category and gym options for dropdowns
const CATEGORY_OPTIONS = [
  "All",
  "Multi-City Access",
  "QR Speed",
  "Equipment & Hygiene",
  "Flagship Arena",
  "Store & Fuel",
  "CrossFit & Amenities",
  "Day Passes",
];

const GYM_OPTIONS = [
  "All-Access Network Pass",
  "FitAccess Iron Hub (Bandra West, Mumbai)",
  "FitAccess Titan Zone (Connaught Place, Delhi)",
  "FitAccess Cyber Studio (Indiranagar, Bengaluru)",
  "FitAccess High-Tech Arena (Hitec City, Hyderabad)",
  "Olympus Powerhouse Partner (Andheri East, Mumbai)",
  "Alpha Forge Partner (Koramangala, Bengaluru)",
  "MetroFlex Fitness Partner (Hauz Khas, Delhi)",
];

export default function ReviewsPage() {
  /* ==========================================================================
   * TOPIC 2: CONTEXT API & STATE MANAGEMENT
   * Global State vs. Local Component State
   * ========================================================================== */

  // GLOBAL STATE (Provided via Context API in AppContext.jsx)
  const { reviews, addReview, user, setNotice } = useApp();

  // LOCAL STATE (Managed locally with standard useState for UI controls)
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedRating, setSelectedRating] = useState("All");
  const [selectedCity, setSelectedCity] = useState("All");
  const [sortBy, setSortBy] = useState("helpful"); // 'helpful' | 'newest' | 'highest' | 'lowest'
  const [composerOpen, setComposerOpen] = useState(false);

  // ASYNCHRONOUS STATE MANAGEMENT (Loading, Error & Success states)
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Local state for tracking upvoted reviews on this device
  const [helpfulVotes, setHelpfulVotes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("fitaccess_helpful_votes") || "{}");
    } catch {
      return {};
    }
  });

  /* ==========================================================================
   * TOPIC 3: FORM HANDLING & VALIDATION STRATEGIES
   * Controlled Inputs, Field Validation & Reusable Components
   * ========================================================================== */

  // 1. Controlled Form State: single object holds all form fields
  const [formData, setFormData] = useState({
    name: user?.name || "",
    city: user?.city || "",
    rating: 5,
    tag: "Multi-City Access",
    gym: GYM_OPTIONS[0],
    title: "",
    comment: "",
  });

  // 2. Validation Errors State: maps field name to error message
  const [formErrors, setFormErrors] = useState({});

  // 3. Touched State: tracks which inputs the user has interacted with
  const [touched, setTouched] = useState({});

  // Form Validation Strategy: validates fields against rules
  const validateField = (name, value) => {
    switch (name) {
      case "name":
        if (!user && (!value || value.trim().length < 2)) {
          return "Name is required (at least 2 characters).";
        }
        return "";
      case "title":
        if (!value || value.trim().length < 4) {
          return "Title must be at least 4 characters long.";
        }
        return "";
      case "comment":
        if (!value || value.trim().length < 15) {
          return "Review must be at least 15 characters long.";
        }
        if (value.trim().length > 500) {
          return "Review cannot exceed 500 characters.";
        }
        return "";
      default:
        return "";
    }
  };

  // Run full validation across all form fields
  const validateForm = () => {
    const errors = {};
    if (!user) {
      const nameErr = validateField("name", formData.name);
      if (nameErr) errors.name = nameErr;
    }
    const titleErr = validateField("title", formData.title);
    if (titleErr) errors.title = titleErr;

    const commentErr = validateField("comment", formData.comment);
    if (commentErr) errors.comment = commentErr;

    return errors;
  };

  // Handle generic input changes for controlled inputs
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Real-time validation if the field was already touched
    if (touched[name]) {
      const errorMsg = validateField(name, value);
      setFormErrors((prev) => ({ ...prev, [name]: errorMsg }));
    }
  };

  // Mark field as touched when user blurs/leaves the input
  const handleInputBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const errorMsg = validateField(name, value);
    setFormErrors((prev) => ({ ...prev, [name]: errorMsg }));
  };

  /* ==========================================================================
   * ASYNCHRONOUS FORM SUBMISSION WITH LOADING & ERROR HANDLING
   * ========================================================================== */
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    setSubmitSuccess(false);

    // Step 1: Validate all fields
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      // Mark all fields as touched to show messages
      setTouched({ name: true, title: true, comment: true });
      setSubmitError("Please fix the validation errors before submitting.");
      return;
    }

    // Step 2: Trigger Asynchronous State (Loading state)
    setIsSubmitting(true);

    try {
      // Simulate realistic network delay (asynchronous state management)
      await new Promise((resolve) => setTimeout(resolve, 800));

      // Step 3: Add to Global State through Context API
      addReview({
        rating: formData.rating,
        title: formData.title.trim(),
        comment: formData.comment.trim(),
        tag: formData.tag,
        gym: formData.gym,
        name: user ? user.name : formData.name.trim(),
        city: user ? user.city || "India" : formData.city.trim() || "India",
      });

      // Step 4: Success handling & Form Reset
      setSubmitSuccess(true);
      setFormData({
        name: user?.name || "",
        city: user?.city || "",
        rating: 5,
        tag: "Multi-City Access",
        gym: GYM_OPTIONS[0],
        title: "",
        comment: "",
      });
      setFormErrors({});
      setTouched({});

      // Auto-close composer after short confirmation
      setTimeout(() => {
        setComposerOpen(false);
        setSubmitSuccess(false);
      }, 1200);
    } catch (err) {
      // Error handling
      setSubmitError("Failed to submit review. Please try again.");
    } finally {
      // Clear loading state
      setIsSubmitting(false);
    }
  };

  // Upvoting / Marking a review as helpful
  const handleToggleHelpful = (reviewId) => {
    setHelpfulVotes((prev) => {
      const isAlreadyVoted = !!prev[reviewId];
      const next = { ...prev, [reviewId]: !isAlreadyVoted };
      localStorage.setItem("fitaccess_helpful_votes", JSON.stringify(next));
      if (!isAlreadyVoted) {
        setNotice("Thank you for your feedback! Marked as helpful.");
      }
      return next;
    });
  };

  /* ==========================================================================
   * STATS & FILTER COMPUTATIONS
   * Simple, readable data processing using useMemo
   * ========================================================================== */

  // Dynamic Cities list from reviews
  const cities = useMemo(() => {
    const list = new Set(["All"]);
    reviews.forEach((r) => {
      if (r.city) {
        r.city.split("&").forEach((c) => list.add(c.trim()));
      }
    });
    return Array.from(list);
  }, [reviews]);

  // Aggregate scorecard statistics
  const stats = useMemo(() => {
    const total = reviews.length;
    if (total === 0) {
      return { avg: "5.0", total: 0, distribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }, percentages: { 5: 100, 4: 0, 3: 0, 2: 0, 1: 0 } };
    }
    const sum = reviews.reduce((acc, r) => acc + (Number(r.rating) || 5), 0);
    const avg = (sum / total).toFixed(1);

    const dist = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach((r) => {
      const val = Math.round(Number(r.rating) || 5);
      if (dist[val] !== undefined) dist[val]++;
      else if (val >= 5) dist[5]++;
      else if (val <= 1) dist[1]++;
    });

    const percentages = {
      5: Math.round((dist[5] / total) * 100),
      4: Math.round((dist[4] / total) * 100),
      3: Math.round((dist[3] / total) * 100),
      2: Math.round((dist[2] / total) * 100),
      1: Math.round((dist[1] / total) * 100),
    };

    return { avg, total, distribution: dist, percentages };
  }, [reviews]);

  // Filtered and sorted review list
  const filteredReviews = useMemo(() => {
    const q = search.trim().toLowerCase();

    return reviews
      .filter((r) => {
        const matchesCategory =
          selectedCategory === "All" ||
          (r.tag && r.tag.toLowerCase() === selectedCategory.toLowerCase());

        const matchesRating =
          selectedRating === "All" ||
          Math.round(Number(r.rating)) === Number(selectedRating);

        const matchesCity =
          selectedCity === "All" ||
          (r.city && r.city.toLowerCase().includes(selectedCity.toLowerCase()));

        const matchesSearch =
          !q ||
          [r.name, r.role, r.city, r.title, r.comment, r.gym, r.tag]
            .filter(Boolean)
            .join(" ")
            .toLowerCase()
            .includes(q);

        return matchesCategory && matchesRating && matchesCity && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === "highest") return Number(b.rating) - Number(a.rating);
        if (sortBy === "lowest") return Number(a.rating) - Number(b.rating);
        if (sortBy === "newest") {
          if (a.date === "Just now") return -1;
          if (b.date === "Just now") return 1;
          return 0;
        }
        // default: most helpful
        const aHelpful = (Number(a.helpfulCount) || 0) + (helpfulVotes[a.id] ? 1 : 0);
        const bHelpful = (Number(b.helpfulCount) || 0) + (helpfulVotes[b.id] ? 1 : 0);
        return bHelpful - aHelpful;
      });
  }, [reviews, search, selectedCategory, selectedRating, selectedCity, sortBy, helpfulVotes]);

  const resetAllFilters = () => {
    setSearch("");
    setSelectedCategory("All");
    setSelectedRating("All");
    setSelectedCity("All");
    setSortBy("helpful");
  };

  const hasActiveFilters =
    search.trim() !== "" ||
    selectedCategory !== "All" ||
    selectedRating !== "All" ||
    selectedCity !== "All" ||
    sortBy !== "helpful";

  const spotlightReview = reviews.find((r) => r.id === "rev-4") || reviews[0];

  return (
    /* ========================================================================
     * TOPIC 1: NAVIGATION LAYOUT AND PAGE STRUCTURE
     * Multi-page SPA Layout with Header, Main Content, Reusable Sections & Cards
     * ======================================================================== */
    <div
      className="section-container reviews-page-root"
      style={{ paddingTop: 48, paddingBottom: 90 }}
    >
      {/* ── 1. PAGE HEADER & CTA ────────────────────────────────────────────── */}
      <header className="reviews-hero-header">
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "5px 12px",
              borderRadius: 20,
              background: "rgba(16, 185, 129, 0.12)",
              color: "var(--accent-primary)",
              fontSize: ".75rem",
              fontWeight: 800,
              letterSpacing: 2,
              marginBottom: 10,
            }}
          >
            <Sparkles size={14} /> COMMUNITY VERIFIED · {stats.avg} / 5.0
          </div>
          <h1
            style={{
              fontSize: "clamp(2.2rem, 4.5vw, 3.2rem)",
              fontWeight: 850,
              letterSpacing: "-0.5px",
              margin: "4px 0 10px",
            }}
          >
            MEMBER <span className="text-gradient">EXPERIENCES</span>
          </h1>
          <p
            className="muted"
            style={{ maxWidth: 660, fontSize: ".92rem", lineHeight: 1.7 }}
          >
            Real workouts. Real reviews from consultants, engineers, athletes,
            and digital nomads training seamlessly across FitAccess hubs in India.
          </p>
        </div>

        <div className="reviews-hero-cta">
          <button
            id="write-review-btn"
            className="btn btn-primary"
            onClick={() => setComposerOpen((prev) => !prev)}
            style={{ gap: 8, padding: "12px 22px" }}
          >
            {composerOpen ? (
              <>
                <X size={17} /> Close Composer
              </>
            ) : (
              <>
                <MessageSquarePlus size={17} /> Write a Review
              </>
            )}
          </button>
        </div>
      </header>

      {/* ── 2. CONTROLLED REVIEW FORM (Reusable Form Components & Validation) ─ */}
      {composerOpen && (
        <section
          className="review-composer-panel"
          aria-labelledby="composer-heading"
        >
          <div className="composer-header">
            <div className="composer-title-group">
              <span className="text-accent" style={{ fontSize: ".72rem", fontWeight: 800, letterSpacing: 2 }}>
                FORM VALIDATION & HANDLING
              </span>
              <h2 id="composer-heading">Share Your Training Experience</h2>
              <p>Controlled inputs with real-time field validation and reusable components.</p>
            </div>
            <button
              className="composer-close-btn"
              onClick={() => setComposerOpen(false)}
              aria-label="Close form"
            >
              <X size={20} />
            </button>
          </div>

          {/* Form-level Error Banner */}
          {submitError && (
            <div
              style={{
                padding: "12px 16px",
                borderRadius: 10,
                background: "rgba(239, 68, 68, 0.12)",
                border: "1px solid rgba(239, 68, 68, 0.3)",
                color: "#f87171",
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: ".84rem",
                marginBottom: 18,
              }}
              role="alert"
            >
              <AlertCircle size={16} />
              {submitError}
            </div>
          )}

          {/* Form-level Success Banner */}
          {submitSuccess && (
            <div
              style={{
                padding: "12px 16px",
                borderRadius: 10,
                background: "rgba(16, 185, 129, 0.15)",
                border: "1px solid var(--accent-primary)",
                color: "var(--accent-primary)",
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: ".84rem",
                marginBottom: 18,
                fontWeight: 600,
              }}
              role="status"
            >
              <CheckCircle2 size={16} />
              Thank you! Your review has been successfully submitted and added to the community feed.
            </div>
          )}

          {/* User state banner */}
          <div className="composer-user-banner">
            <div className="composer-user-identity">
              <img
                src={
                  user?.avatar ||
                  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80"
                }
                alt={user ? user.name : "Guest"}
                className="composer-user-avatar"
              />
              <div>
                <div style={{ fontWeight: 700, fontSize: ".88rem", display: "flex", alignItems: "center", gap: 6 }}>
                  {user ? user.name : "Posting as Community Member"}
                  {user && (
                    <span className="account-status-pill" style={{ padding: "2px 7px", fontSize: ".65rem" }}>
                      <Check size={11} /> Verified Member
                    </span>
                  )}
                </div>
                <div className="muted" style={{ fontSize: ".74rem" }}>
                  {user
                    ? `${user.role === "owner" ? "Gym Owner" : "FitAccess Member"} · ${user.city || "India"}`
                    : "Sign in to earn an official 'Verified Member' badge on your review"}
                </div>
              </div>
            </div>

            {!user && (
              <Link
                to="/login"
                className="btn btn-outline"
                style={{ padding: "6px 14px", fontSize: ".76rem", borderRadius: 8 }}
              >
                Sign In for Verified Badge
              </Link>
            )}
          </div>

          {/* Controlled Form using Reusable Form Components */}
          <form id="review-composer-form" onSubmit={handleFormSubmit} noValidate>
            {/* Reusable Star Rating Picker */}
            <StarRatingInput
              label="Overall Rating"
              required
              value={formData.rating}
              onChange={(rating) => setFormData((prev) => ({ ...prev, rating }))}
            />

            {/* Non-logged in guest inputs using reusable TextInput */}
            {!user && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                <TextInput
                  id="review-guest-name"
                  name="name"
                  label="Your Name"
                  required
                  placeholder="e.g. Rohit Sharma"
                  value={formData.name}
                  onChange={handleInputChange}
                  onBlur={handleInputBlur}
                  error={touched.name ? formErrors.name : ""}
                />
                <TextInput
                  id="review-guest-city"
                  name="city"
                  label="Your City / Hub"
                  placeholder="e.g. Mumbai or Bengaluru"
                  value={formData.city}
                  onChange={handleInputChange}
                  onBlur={handleInputBlur}
                />
              </div>
            )}

            {/* Reusable Select Inputs for Category and Gym */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <SelectInput
                id="review-category-select"
                name="tag"
                label="Primary Category"
                required
                value={formData.tag}
                onChange={handleInputChange}
                options={CATEGORY_OPTIONS.filter((c) => c !== "All")}
              />
              <SelectInput
                id="review-gym-select"
                name="gym"
                label="Gym Location / Pass Used"
                required
                value={formData.gym}
                onChange={handleInputChange}
                options={GYM_OPTIONS}
              />
            </div>

            {/* Reusable TextInput for Review Headline */}
            <TextInput
              id="review-title-input"
              name="title"
              label="Review Headline"
              required
              placeholder="e.g. Instant QR scan, pristine sauna and clean platforms"
              maxLength={90}
              value={formData.title}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              error={touched.title ? formErrors.title : ""}
            />

            {/* Reusable TextAreaInput for Detailed Review */}
            <TextAreaInput
              id="review-comment-input"
              name="comment"
              label="Detailed Review"
              required
              placeholder="What did you like about your workout, check-in speed, equipment, or trainers?"
              minLength={15}
              maxLength={500}
              rows={4}
              value={formData.comment}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              error={touched.comment ? formErrors.comment : ""}
            />

            {/* Form Actions with Asynchronous Loading Indicator */}
            <div style={{ display: "flex", gap: 12, justifyContent: "flex-end", alignItems: "center" }}>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setComposerOpen(false)}
                disabled={isSubmitting}
              >
                Cancel
              </button>

              <button
                id="review-submit-btn"
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting}
                style={{ minWidth: 160, display: "inline-flex", alignItems: "center", gap: 8 }}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="spin" style={{ animation: "spin 1s linear infinite" }} />
                    Submitting...
                  </>
                ) : (
                  "Publish Review"
                )}
              </button>
            </div>
          </form>
        </section>
      )}

      {/* ── 3. SCORECARD & RATING BREAKDOWN GRID ───────────────────────────── */}
      <section className="reviews-scorecard-grid" aria-label="Rating Overview">
        {/* Overall Score */}
        <div className="glass-panel rating-overview-card">
          <span className="muted" style={{ fontSize: ".76rem", fontWeight: 800, letterSpacing: 2 }}>
            OVERALL SATISFACTION
          </span>
          <div className="rating-big-number">
            {stats.avg}
            <span>/5.0</span>
          </div>
          <div className="rating-stars-row">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                size={22}
                fill={s <= Math.round(Number(stats.avg)) ? "currentColor" : "none"}
                stroke="currentColor"
              />
            ))}
          </div>
          <div className="muted" style={{ fontSize: ".82rem", fontWeight: 600 }}>
            Based on {stats.total} verified reviews
          </div>
          <div className="rating-verified-note">
            <ShieldCheck size={16} color="var(--accent-primary)" />
            100% Authenticated Check-ins
          </div>
        </div>

        {/* Rating Breakdown Bar Chart */}
        <div className="glass-panel rating-bars-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
            <span style={{ fontSize: ".85rem", fontWeight: 700 }}>Rating Breakdown</span>
            <span className="muted" style={{ fontSize: ".72rem" }}>
              Click any bar to filter
            </span>
          </div>

          {[5, 4, 3, 2, 1].map((stars) => {
            const count = stats.distribution[stars] || 0;
            const pct = stats.percentages[stars] || 0;
            const isSelected = selectedRating === String(stars);

            return (
              <div
                key={stars}
                className={`rating-bar-row ${isSelected ? "active" : ""}`}
                onClick={() =>
                  setSelectedRating(isSelected ? "All" : String(stars))
                }
                title={`Filter by ${stars} star reviews`}
              >
                <div className="rating-bar-label">
                  <span>{stars}</span>
                  <Star size={13} fill="#fbbf24" stroke="#fbbf24" />
                </div>
                <div className="rating-bar-track">
                  <div className="rating-bar-fill" style={{ width: `${pct}%` }} />
                </div>
                <div className="rating-bar-percent">
                  {pct}% <span className="muted">({count})</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Community Key Pillars */}
        <div className="glass-panel rating-metrics-card">
          <div className="metric-pill-box">
            <div className="metric-pill-value">98.4%</div>
            <div className="metric-pill-label">Member recommendation rate</div>
          </div>
          <div className="metric-pill-box">
            <div className="metric-pill-value">15s</div>
            <div className="metric-pill-label">Average QR entry scan time</div>
          </div>
          <div className="metric-pill-box">
            <div className="metric-pill-value">500+</div>
            <div className="metric-pill-label">Verified gyms & studios in network</div>
          </div>
          <div className="metric-pill-box">
            <div className="metric-pill-value">4.9★</div>
            <div className="metric-pill-label">Equipment hygiene score</div>
          </div>
        </div>
      </section>

      {/* ── 4. FEATURED SPOTLIGHT STORY ────────────────────────────────────── */}
      {spotlightReview && (
        <section className="glass-panel review-spotlight-card" aria-label="Member Spotlight">
          <div className="spotlight-avatar-wrap">
            <img
              src={spotlightReview.avatar}
              alt={spotlightReview.name}
              className="spotlight-avatar"
            />
            <div className="spotlight-badge" title="Verified Member">
              <CheckCircle2 size={15} />
            </div>
          </div>

          <div className="spotlight-content">
            <div className="spotlight-kicker">
              <Award size={15} /> MEMBER OF THE MONTH SPOTLIGHT · {spotlightReview.tag || "Flagship Arena"}
            </div>

            <div style={{ display: "flex", gap: 3, color: "#fbbf24" }}>
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  size={15}
                  fill={s <= spotlightReview.rating ? "currentColor" : "none"}
                  stroke="currentColor"
                />
              ))}
            </div>

            <p className="spotlight-quote">“{spotlightReview.comment}”</p>

            <div className="spotlight-author-row">
              <strong style={{ fontSize: ".92rem" }}>{spotlightReview.name}</strong>
              <span className="muted" style={{ fontSize: ".8rem" }}>
                {spotlightReview.role} · {spotlightReview.city}
              </span>
              <span className="account-status-pill" style={{ marginLeft: "auto" }}>
                <MapPin size={12} /> {spotlightReview.gym || "FitAccess Network"}
              </span>
            </div>
          </div>
        </section>
      )}

      {/* ── 5. SEAMLESS MARQUEE TICKER ─────────────────────────────────────── */}
      <section className="review-marquee-container" aria-label="Live review highlights">
        <div className="review-marquee">
          <div className="review-marquee-track review-marquee-left">
            {[...reviews, ...reviews].map((r, idx) => (
              <span className="review-marquee-item" key={`m-left-${r.id}-${idx}`}>
                <span className="review-marquee-stars">
                  {"★".repeat(Math.round(r.rating))}
                </span>
                <span>“{r.title || r.comment.slice(0, 48) + "..."}”</span>
                <strong>— {r.name} ({r.city})</strong>
              </span>
            ))}
          </div>

          <div className="review-marquee-track review-marquee-right">
            {[...reviews, ...reviews].reverse().map((r, idx) => (
              <span className="review-marquee-item" key={`m-right-${r.id}-${idx}`}>
                <span className="review-marquee-stars">
                  {"★".repeat(Math.round(r.rating))}
                </span>
                <span>“{r.title || r.comment.slice(0, 48) + "..."}”</span>
                <strong>— {r.name} ({r.city})</strong>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. TOOLBAR: SEARCH, FILTERS & SORTING ──────────────────────────── */}
      <section className="glass-panel reviews-toolbar-container" aria-label="Review Filters">
        <div className="reviews-search-row">
          <div className="reviews-search-input-wrap">
            <Search size={17} className="reviews-search-icon" />
            <input
              id="review-search-input"
              type="text"
              className="form-input reviews-search-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search reviews by gym, feature, city, keyword..."
            />
            {search && (
              <button
                className="reviews-search-clear"
                onClick={() => setSearch("")}
                title="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>

          {/* Star Filter */}
          <select
            id="review-rating-filter"
            className="form-input"
            value={selectedRating}
            onChange={(e) => setSelectedRating(e.target.value)}
            style={{ width: "auto", minWidth: 140 }}
          >
            <option value="All">All Ratings</option>
            <option value="5">5 Stars only</option>
            <option value="4">4 Stars only</option>
            <option value="3">3 Stars only</option>
          </select>

          {/* City Filter */}
          <select
            id="review-city-filter"
            className="form-input"
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            style={{ width: "auto", minWidth: 140 }}
          >
            <option value="All">All Hubs & Cities</option>
            {cities.filter((c) => c !== "All").map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          {/* Sort By */}
          <select
            id="review-sort-select"
            className="form-input"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{ width: "auto", minWidth: 150 }}
          >
            <option value="helpful">Most Helpful</option>
            <option value="newest">Newest First</option>
            <option value="highest">Highest Rated</option>
            <option value="lowest">Lowest Rated</option>
          </select>
        </div>

        {/* Category Pills */}
        <div className="reviews-filter-chips">
          {CATEGORY_OPTIONS.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                className={`filter-chip-btn ${active ? "active" : ""}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* ── 7. FEED HEADER (Counters & Reset) ──────────────────────────────── */}
      <div className="reviews-feed-header">
        <div>
          Showing <strong>{filteredReviews.length}</strong>{" "}
          {filteredReviews.length === 1 ? "review" : "reviews"}
          {hasActiveFilters && (
            <span style={{ marginLeft: 8, color: "var(--accent-primary)" }}>
              (Filtered)
            </span>
          )}
        </div>

        {hasActiveFilters && (
          <button
            id="reset-filters-btn"
            onClick={resetAllFilters}
            className="account-text-button"
            style={{ display: "inline-flex", alignItems: "center", gap: 5 }}
          >
            <RotateCcw size={13} /> Reset all filters
          </button>
        )}
      </div>

      {/* ── 8. REVIEWS CARD GRID ───────────────────────────────────────────── */}
      {filteredReviews.length > 0 ? (
        <main className="reviews-cards-grid">
          {filteredReviews.map((r, i) => {
            const hasVoted = !!helpfulVotes[r.id];
            const currentCount = (Number(r.helpfulCount) || 0) + (hasVoted ? 1 : 0);

            return (
              <article
                key={r.id}
                className="review-item-card"
                style={{
                  animation: `fadeInUp .45s ease ${Math.min(i * 45, 450)}ms both`,
                }}
              >
                <div>
                  {/* Top: Stars + Date */}
                  <div className="review-item-top">
                    <div className="review-item-stars">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          size={15}
                          fill={s <= r.rating ? "currentColor" : "none"}
                          stroke="currentColor"
                        />
                      ))}
                    </div>
                    <span className="review-item-date">{r.date}</span>
                  </div>

                  {/* Tags row: Category & Gym */}
                  <div className="review-item-tags-row">
                    {r.tag && <span className="review-tag-badge">{r.tag}</span>}
                    {r.gym && (
                      <span className="review-gym-badge">
                        <MapPin size={11} color="var(--accent-primary)" />
                        {r.gym.split("(")[0].trim()}
                      </span>
                    )}
                  </div>

                  {/* Title & Comment */}
                  {r.title && <h3 className="review-item-title">{r.title}</h3>}
                  <p className="review-item-text">“{r.comment}”</p>
                </div>

                {/* Footer: User profile & Helpful counter */}
                <div className="review-item-footer">
                  <div className="review-author-wrap">
                    <img
                      src={r.avatar}
                      alt={r.name}
                      className="review-author-avatar"
                    />
                    <div className="review-author-info">
                      <div className="review-author-name">
                        {r.name}
                        {r.verified && (
                          <CheckCircle2
                            size={14}
                            color="var(--accent-primary)"
                            title="Verified Member"
                          />
                        )}
                      </div>
                      <div className="review-author-meta">
                        {r.role} · {r.city}
                      </div>
                    </div>
                  </div>

                  <button
                    className={`review-helpful-btn ${hasVoted ? "active" : ""}`}
                    onClick={() => handleToggleHelpful(r.id)}
                    title={hasVoted ? "Marked as helpful" : "Helpful review"}
                    aria-label={`Mark as helpful, currently ${currentCount} votes`}
                  >
                    <ThumbsUp size={13} fill={hasVoted ? "currentColor" : "none"} />
                    <span>{currentCount}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </main>
      ) : (
        /* Empty State */
        <div className="glass-panel reviews-empty-box">
          <div className="reviews-empty-icon">
            <SlidersHorizontal size={28} />
          </div>
          <h3 style={{ margin: 0, fontSize: "1.25rem" }}>No matching reviews found</h3>
          <p className="muted" style={{ maxWidth: 440, fontSize: ".88rem" }}>
            We could not find any reviews matching your current filters or search term. Try adjusting your query or resetting all filters.
          </p>
          <button className="btn btn-primary" onClick={resetAllFilters} style={{ marginTop: 8 }}>
            <RotateCcw size={15} /> Reset Filters
          </button>
        </div>
      )}

      {/* ── 9. BOTTOM TRUST BANNER & SPA NAVIGATION ────────────────────────── */}
      <footer
        className="glass-panel"
        style={{
          padding: "26px 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 20,
          flexWrap: "wrap",
          borderRadius: 18,
          border: "1px solid var(--glass-border)",
          background: "linear-gradient(135deg, rgba(16,185,129,0.06) 0%, var(--glass-bg) 100%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              background: "rgba(16, 185, 129, 0.12)",
              color: "var(--accent-primary)",
              display: "grid",
              placeItems: "center",
              flexShrink: 0,
            }}
          >
            <ShieldCheck size={26} />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: "1rem", color: "var(--text-primary)" }}>
              The FitAccess Authenticity Standard
            </div>
            <div className="muted" style={{ fontSize: ".82rem", marginTop: 2 }}>
              Every review is connected with genuine check-ins and passes in our multi-page SPA.
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          {/* React Router Link demonstrating Multi-Page Navigation */}
          <Link to="/memberships" className="btn btn-outline" style={{ fontSize: ".85rem" }}>
            Explore Passes <ArrowRight size={14} style={{ marginLeft: 6 }} />
          </Link>
          <button
            className="btn btn-primary"
            onClick={() => {
              setComposerOpen(true);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            style={{ fontSize: ".85rem" }}
          >
            Add Your Review
          </button>
        </div>
      </footer>
    </div>
  );
}
