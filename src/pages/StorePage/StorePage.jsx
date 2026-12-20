/* StorePage.jsx: Fitness product catalog and cart-add interactions. */
import React, { useMemo, useState } from "react";
import { ShoppingBag, Star, Search, SlidersHorizontal } from "lucide-react";
import { useApp } from "../../context/AppContext";
import "./StorePage.css";

// Render available products and connect product actions to the shared cart.
export default function StorePage() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("Featured");
  const { addToCart, products: storeProducts, apiLoading } = useApp();
  const categories = ["All", "Supplements", "Merchandise", "Accessories"];
  const products = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = storeProducts.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (!q ||
          `${p.name} ${p.description} ${p.category}`.toLowerCase().includes(q)),
    );
    if (sort === "Price: Low to High")
      list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "Price: High to Low")
      list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "Top Rated")
      list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [category, search, sort, storeProducts]);
  return (
    <div
      className="section-container store-page"
      style={{ paddingTop: 55, paddingBottom: 80 }}
    >
      <div
        style={{
          padding: 30,
          borderRadius: 22,
          background: "var(--store-hero-bg)",
          color: "var(--text-primary)",
          border: "1px solid var(--glass-border)",
          marginBottom: 28,
          overflow: "hidden",
        }}
      >
        <p
          className="text-accent"
          style={{
            fontSize: ".75rem",
            fontWeight: 800,
            letterSpacing: 3,
            textTransform: "uppercase",
            marginBottom: 7,
          }}
        >
          FITACCESS OFFICIAL STORE
        </p>
        <h1
          style={{
            fontSize: "clamp(2rem,4vw,3rem)",
            fontWeight: 800,
            marginBottom: 8,
            color: "var(--text-primary)",
          }}
          className="store-hero-title"
        >
          HIGH-GRADE FUEL{" "}
          <span className="store-hero-accent">& ATHLETE APPAREL</span>
        </h1>
        <p className="muted" style={{ maxWidth: 650, fontSize: ".85rem" }}>
          Browse supplements, merchandise and accessories.
        </p>
      </div>

      <div className="glass-panel" style={{ padding: 18, marginBottom: 22 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 14,
            fontWeight: 700,
          }}
        >
          <SlidersHorizontal size={16} className="text-accent" /> Store filters
        </div>
        <div
          className="filter-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(220px,2fr) minmax(150px,1fr)",
            gap: 10,
            marginBottom: 14,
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
              placeholder="Search products"
              className="form-input"
              style={{ paddingLeft: 36 }}
            />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="form-input"
          >
            <option>Featured</option>
            <option>Top Rated</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={category === c ? "btn btn-primary" : "btn btn-outline"}
              style={{ padding: "9px 16px", fontSize: ".82rem" }}
            >
              {c}
            </button>
          ))}
        </div>
        <div style={{ marginTop: 12, fontSize: ".78rem" }} className="muted">
          {apiLoading ? "Loading store..." : <>Showing <strong className="text-accent">{products.length}</strong> of{" "}
          {storeProducts.length} products</>}
        </div>
      </div>

      {products.length === 0 ? (
        <div
          className="glass-panel"
          style={{ padding: 40, textAlign: "center" }}
        >
          <h3>No products found</h3>
          <p className="muted">Try another search or category.</p>
        </div>
      ) : (
        <div
          className="card-grid"
          style={{ gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}
        >
          {products.map((p, i) => (
            <article
              key={p.id}
              className="glass-panel hover-card"
              style={{
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                animation: `fadeInUp .5s ease ${i * 60}ms both`,
              }}
            >
              <div
                style={{
                  height: 220,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <img
                  src={p.image}
                  alt={p.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <span
                  className="badge badge-green"
                  style={{
                    position: "absolute",
                    top: 12,
                    left: 12,
                    background: "rgba(0,0,0,.7)",
                  }}
                >
                  {p.category}
                </span>
              </div>
              <div style={{ padding: 20, display: "flex", flexDirection: "column", flex: 1 }}>
                <div
                  style={{
                    display: "flex",
                    gap: 4,
                    color: "#fbbf24",
                    fontSize: ".78rem",
                    fontWeight: 700,
                  }}
                >
                  <Star size={14} fill="currentColor" />
                  {p.rating}
                  <span className="muted">({p.reviewsCount} reviews)</span>
                </div>
                <h3 style={{ fontSize: "1rem", margin: "9px 0 5px" }}>
                  {p.name}
                </h3>
                <p
                  className="muted"
                  style={{ fontSize: ".8rem", lineHeight: 1.65, minHeight: 43 }}
                >
                  {p.description}
                </p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: 8,
                    marginTop: "auto",
                    paddingTop: 12,
                  }}
                >
                  <strong
                    className="text-accent"
                    style={{ fontSize: "1.15rem" }}
                  >
                    ₹{p.price.toLocaleString()}
                  </strong>
                  <span
                    className="muted"
                    style={{
                      textDecoration: "line-through",
                      fontSize: ".8rem",
                    }}
                  >
                    ₹{p.originalPrice.toLocaleString()}
                  </span>
                </div>
                <button
                  className="btn btn-primary store-add-cart-btn"
                  onClick={() => addToCart({ id: p.id, name: p.name, price: p.price, image: p.image })}
                  style={{ width: "100%", marginTop: 14 }}
                >
                  <ShoppingBag size={15} style={{ marginRight: 7 }} />
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
