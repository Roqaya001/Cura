import React, { useEffect } from "react";
import { useStore } from "./StoreContext";

function ProductModal({ product, onClose }) {
  const { addToCart } = useStore();

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (product) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close modal">×</button>

        <div className="modal-grid">
          <div className="modal-img">
            <img src={product.image} alt={product.name} />
          </div>

          <div className="modal-info">
            <span className="eyebrow">{product.category} • {product.skinType}</span>
            <h2>{product.name}</h2>
            <p className="modal-price">${product.price.toFixed(2)} · ★ {product.rating}</p>
            <p className="modal-desc">{product.description}</p>

            <div className="info-block">
              <h4>Key Ingredients</h4>
              <div className="ingredient-tags">
                {product.ingredients.map((ing) => (
                  <span key={ing} className="tag">{ing}</span>
                ))}
              </div>
            </div>

            <div className="info-block">
              <h4>How to Use</h4>
              <p>{product.howToUse}</p>
            </div>

            <button
              className="primary-btn full-width"
              onClick={() => {
                addToCart(product);
                onClose();
              }}
            >
              Add to Bag — ${product.price.toFixed(2)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductModal;