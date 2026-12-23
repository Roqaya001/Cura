import React from "react";
import { useStore } from "./StoreContext";

function ProductCard({ product, onSelect, index }) {
  const { addToCart, favorites, toggleFavorite } = useStore();
  const isFav = favorites.includes(product.id);

  return (
    <article
      className="product-card"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="card-image-wrap" onClick={() => onSelect(product)}>
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="skin-tag">{product.skinType}</span>
        <button
          className={`fav-btn ${isFav ? "active" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(product.id, product.name);
          }}
          aria-label="Save product"
        >
          {isFav ? "♥" : "♡"}
        </button>
      </div>

      <div className="card-body">
        <div className="card-meta">
          <span>{product.category}</span>
          <span>★ {product.rating}</span>
        </div>

        <h3 onClick={() => onSelect(product)}>{product.name}</h3>
        <p className="card-desc">{product.description}</p>

        <div className="card-footer">
          <span className="price">${product.price.toFixed(2)}</span>
          <button className="add-btn" onClick={() => addToCart(product)}>
            + Add
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;