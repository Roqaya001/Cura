// src/Components/ProductCard.js
import React from "react";
import { useStore } from "./StoreContext";

export default function ProductCard({ product, code, onSelect }) {
  const { addToCart, favorites, toggleFavorite } = useStore();
  const liked = favorites.includes(product.id);

  return (
    <article className="cura-card">
      <div className="cura-card-media" onClick={() => onSelect(product)}>
        <img src={product.image} alt={product.name} loading="lazy" />
        <button
          type="button"
          className={`like-float ${liked ? "liked" : ""}`}
          onClick={(e) => { e.stopPropagation(); toggleFavorite(product.id, product.name); }}
          aria-label="Like product"
        >
          {liked ? "♥" : "♡"}
        </button>
      </div>
      <div className="cura-card-meta">
        <span>{code} / {product.category.toUpperCase()}</span>
        <span>{product.size}</span>
      </div>
      <div className="cura-card-title-row">
        <h3 onClick={() => onSelect(product)}>{product.name}</h3>
        <strong>{product.price.toLocaleString()} DZD</strong>
      </div>
      <p className="cura-card-desc">{product.description}</p>
      <button type="button" className="add-row-btn" onClick={() => addToCart(product)}>
        <span>Add to bag</span>
        <span>+</span>
      </button>
    </article>
  );
}