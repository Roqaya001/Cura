// src/Components/ProductModal.js
import React, { useEffect } from "react";
import { useStore } from "./StoreContext";

export default function ProductModal({ product, onClose }) {
  const { addToCart } = useStore();

  useEffect(() => {
    if (!product) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-x" onClick={onClose}>×</button>
        <div className="modal-grid">
          <div className="modal-photo"><img src={product.image} alt={product.name} /></div>
          <div className="modal-details">
            <span className="kicker">{product.category} · {product.skinType}</span>
            <h2>{product.name}</h2>
            <p className="modal-price">{product.price.toLocaleString()} DZD · ★ {product.rating}</p>
            <p>{product.description}</p>
            <h4>Key Ingredients</h4>
            <div className="tags">{product.ingredients.map((i) => <span key={i}>{i}</span>)}</div>
            <h4>How to Use</h4>
            <p>{product.howToUse}</p>
            <button type="button" className="primary-pill full" onClick={() => { addToCart(product); onClose(); }}>
              Add to bag — {product.price.toLocaleString()} DZD
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}