import React, { useState, useMemo, useEffect } from "react";
import { useStore } from "./StoreContext";
import ProductCard from "./ProductCard";

export const CATEGORIES = [
  "All",
  "Cleanser",
  "Toner & Essence",
  "Serum",
  "Moisturizer",
  "Sunscreen"
];

export const SKIN_TYPES = [
  "All Skin",
  "Oily & Combo",
  "Dry & Sensitive",
  "Normal to Oily",
  "Normal to Dry",
  "Oily & Acne-Prone",
  "Sensitive & Acne-Prone",
  "Sensitive"
];

function normalizeCategory(cat = "") {
  if (cat === "Toners & Essences") return "Toner & Essence";
  if (cat === "Serums") return "Serum";
  if (cat === "Moisturizers") return "Moisturizer";
  return cat;
}

export default function ProductsPage({
  products,
  search = "",
  onSelect,
  showHeading = true,
  initialCategory = "All"
}) {
  const { favorites } = useStore();
  const [category, setCategory] = useState(initialCategory);
  const [skinType, setSkinType] = useState("All Skin");
  const [sortBy, setSortBy] = useState("featured");

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = products.filter((p) => {
      const normalized = normalizeCategory(p.category);
      const catOk = category === "All" || normalized === category;
      const skinOk = skinType === "All Skin" || p.skinType === skinType;
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        (p.description || "").toLowerCase().includes(q) ||
        (p.ingredients || []).some((i) => i.toLowerCase().includes(q));
      return catOk && skinOk && qOk;
    });

    if (sortBy === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    if (sortBy === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") list = [...list].sort((a, b) => b.price - a.price);

    return list;
  }, [products, search, category, skinType, sortBy]);

  return (
    <main className="page-container catalog-only">
      {showHeading && (
        <div className="catalog-head">
          <span className="kicker">FULL COLLECTION</span>
          <h1>All Products</h1>
        </div>
      )}

      <div className="catalog-filter-bar">
        <div className="cat-row" role="tablist" aria-label="Product categories">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              className={`cat-pill ${category === c ? "active" : ""}`}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="catalog-controls">
          <select
            className="skin-select"
            value={skinType}
            onChange={(e) => setSkinType(e.target.value)}
            aria-label="Filter by skin type"
          >
            {SKIN_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>

          <select
            className="skin-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort products"
          >
            <option value="featured">Featured</option>
            <option value="rating">Highest Rated</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>

          <span className="catalog-count">
            {filtered.length} {filtered.length === 1 ? "item" : "items"} · {favorites.length} liked
          </span>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-panel">
          <p>No products match that filter.</p>
          <button
            type="button"
            className="primary-pill"
            onClick={() => {
              setCategory("All");
              setSkinType("All Skin");
              setSortBy("featured");
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="products-3col">
          {filtered.map((p, idx) => (
            <ProductCard
              key={p.id}
              product={p}
              code={`0${(idx % 9) + 1}`}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </main>
  );
}