import React from "react";

function Hero({ onExplore }) {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="eyebrow">Gentle • Barrier-First Skincare</span>
        <h1>Rituals designed to make your skin feel calm & luminous.</h1>
        <p>
          Explore curated daily essentials crafted with thoughtful actives for every skin type.
        </p>
        <button className="primary-btn" onClick={onExplore}>
          Explore Collection ↓
        </button>
      </div>
    </section>
  );
}

export default Hero;