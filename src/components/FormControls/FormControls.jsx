/* FormControls.jsx: Simple, reusable controlled form input components with built-in validation display. */
import React from "react";
import { Star, AlertCircle } from "lucide-react";
import "./FormControls.css";

/**
 * Reusable Text Input Component
 * Handles label, controlled value, change/blur events, and validation error message.
 */
export function TextInput({
  id,
  name,
  label,
  value,
  onChange,
  onBlur,
  error,
  placeholder = "",
  required = false,
  maxLength,
  disabled = false,
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 16 }}>
      {label && (
        <label
          htmlFor={id || name}
          style={{
            fontSize: "0.82rem",
            fontWeight: 600,
            color: "var(--text-primary)",
            display: "flex",
            alignItems: "center",
            gap: 4,
          }}
        >
          {label}
          {required && <span style={{ color: "var(--accent-primary)" }}>*</span>}
        </label>
      )}

      <input
        id={id || name}
        name={name}
        type="text"
        className="form-input"
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        maxLength={maxLength}
        disabled={disabled}
        style={{
          borderColor: error ? "var(--danger, #ef4444)" : undefined,
          boxShadow: error ? "0 0 0 1px rgba(239, 68, 68, 0.4)" : undefined,
        }}
      />

      {error && (
        <span
          style={{
            fontSize: "0.75rem",
            color: "var(--danger, #ef4444)",
            display: "flex",
            alignItems: "center",
            gap: 4,
            marginTop: 2,
          }}
          role="alert"
        >
          <AlertCircle size={13} />
          {error}
        </span>
      )}
    </div>
  );
}

/**
 * Reusable TextArea Component
 * Displays character counter, controlled text, and error states.
 */
export function TextAreaInput({
  id,
  name,
  label,
  value,
  onChange,
  onBlur,
  error,
  placeholder = "",
  rows = 4,
  required = false,
  minLength,
  maxLength,
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        {label && (
          <label
            htmlFor={id || name}
            style={{
              fontSize: "0.82rem",
              fontWeight: 600,
              color: "var(--text-primary)",
              display: "flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            {label}
            {required && <span style={{ color: "var(--accent-primary)" }}>*</span>}
          </label>
        )}

        {maxLength && (
          <span className="muted" style={{ fontSize: "0.72rem" }}>
            {value.length} / {maxLength}
            {minLength && value.length < minLength && ` (min ${minLength})`}
          </span>
        )}
      </div>

      <textarea
        id={id || name}
        name={name}
        className="form-input"
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        rows={rows}
        placeholder={placeholder}
        maxLength={maxLength}
        style={{
          borderColor: error ? "var(--danger, #ef4444)" : undefined,
          boxShadow: error ? "0 0 0 1px rgba(239, 68, 68, 0.4)" : undefined,
          resize: "vertical",
        }}
      />

      {error && (
        <span
          style={{
            fontSize: "0.75rem",
            color: "var(--danger, #ef4444)",
            display: "flex",
            alignItems: "center",
            gap: 4,
            marginTop: 2,
          }}
          role="alert"
        >
          <AlertCircle size={13} />
          {error}
        </span>
      )}
    </div>
  );
}

/**
 * Reusable Dropdown Select Component
 */
export function SelectInput({
  id,
  name,
  label,
  value,
  onChange,
  options = [],
  required = false,
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 16 }}>
      {label && (
        <label
          htmlFor={id || name}
          style={{
            fontSize: "0.82rem",
            fontWeight: 600,
            color: "var(--text-primary)",
            display: "flex",
            alignItems: "center",
            gap: 4,
          }}
        >
          {label}
          {required && <span style={{ color: "var(--accent-primary)" }}>*</span>}
        </label>
      )}

      <select
        id={id || name}
        name={name}
        className="form-input"
        value={value}
        onChange={onChange}
      >
        {options.map((opt) => (
          <option key={opt.value ?? opt} value={opt.value ?? opt}>
            {opt.label ?? opt}
          </option>
        ))}
      </select>
    </div>
  );
}

/**
 * Reusable Interactive Star Rating Input
 * Uses simple useState for hover preview and notifies parent on click.
 */
export function StarRatingInput({
  value = 5,
  onChange,
  label = "Your Rating",
  required = false,
}) {
  const [hoverValue, setHoverValue] = React.useState(0);

  const starDescriptions = {
    1: "1 Star - Needs Improvement",
    2: "2 Stars - Fair Experience",
    3: "3 Stars - Good & Convenient",
    4: "4 Stars - Great Facilities",
    5: "5 Stars - Outstanding & Seamless",
  };

  const activeValue = hoverValue || value;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 18 }}>
      <label
        style={{
          fontSize: "0.82rem",
          fontWeight: 600,
          color: "var(--text-primary)",
          display: "flex",
          alignItems: "center",
          gap: 4,
        }}
      >
        {label}
        {required && <span style={{ color: "var(--accent-primary)" }}>*</span>}
      </label>

      <div
        style={{ display: "flex", alignItems: "center", gap: 6 }}
        onMouseLeave={() => setHoverValue(0)}
      >
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = activeValue >= star;
          return (
            <button
              type="button"
              key={star}
              onClick={() => onChange(star)}
              onMouseEnter={() => setHoverValue(star)}
              aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
              style={{
                background: "transparent",
                border: "none",
                padding: "4px",
                cursor: "pointer",
                color: filled ? "#fbbf24" : "var(--text-secondary)",
                transition: "transform 0.15s ease, color 0.15s ease",
                transform: filled ? "scale(1.15)" : "scale(1)",
              }}
            >
              <Star
                size={26}
                fill={filled ? "currentColor" : "none"}
                stroke="currentColor"
              />
            </button>
          );
        })}
      </div>

      <span
        style={{
          fontSize: "0.8rem",
          color: "var(--accent-primary)",
          fontWeight: 600,
        }}
      >
        {starDescriptions[activeValue]}
      </span>
    </div>
  );
}
