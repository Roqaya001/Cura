import React from "react";

const CATEGORIES = [
  "All",
  "Cleanser",
  "Toner & Essence",
  "Serum",
  "Moisturizer",
  "Sunscreen"
];

const SKIN_TYPES = [
  "All Skin",
  "Oily & Combo",
  "Dry & Sensitive",
  "Normal to Oily",
  "Normal to Dry",
  "Oily & Acne-Prone",
  "Sensitive & Acne-Prone",
  "Sensitive"
];

function FilterBar({ category, setCategory, skinType, setSkinType, sortBy, setSortBy, count }) {
  return (
    <div className="filter-bar">
      <div className="category-pills">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`pill ${category === cat ? "active" : ""}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="filter-controls">
        <select value={skinType} onChange={(e) => setSkinType(e.target.value)}>
          <option value="All">All Skin Types</option>
          {SKIN_TYPES.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="featured">Sort: Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>

        <span className="result-count">{count} items</span>
      </div>
    </div>
  );
}

export default FilterBar;