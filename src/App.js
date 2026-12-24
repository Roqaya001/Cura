import React, { useState, useMemo, useRef } from "react";
import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation } from "react-router-dom";
import "./App.css";
import productsData from "./Data";
import { StoreProvider, useStore } from "./Components/StoreContext";
import Navbar from "./Components/Navbar";
import ProductModal from "./Components/ProductModal";
import ProductsPage from "./Components/ProductsPage";
import { LikesPage, BagPage, ProfilePage, AuthPage } from "./Components/Pages";

function getTopRatedProducts(list, count = 3) {
  return [...list]
    .sort((a, b) => b.rating - a.rating || b.price - a.price)
    .slice(0, count);
}

function getHighestPricedProducts(list, count = 3) {
  return [...list]
    .sort((a, b) => b.price - a.price || b.rating - a.rating)
    .slice(0, count);
}
function TopProductsSection({ products, onSelect }) {
  const { addToCart, favorites, toggleFavorite } = useStore();
  const topThree = useMemo(() => getHighestPricedProducts (products, 3), [products]);

  return (
    <section className="page-container top-products-section">
      <div className="top-products-head">
        <div>
          <h2>Top products</h2>
          <p className="muted">The three-step routine our customers return to.</p>
        </div>
        <Link to="/products" className="view-all-link">
          View all products →
        </Link>
      </div>

      <div className="top-products-grid">
        {topThree.map((p) => {
          const liked = favorites.includes(p.id);
          return (
            <article className="top-card" key={p.id}>
              <div className="top-card-media" onClick={() => onSelect(p)}>
                <img src={p.image} alt={p.name} loading="lazy" />
                <button
                  type="button"
                  className={`like-float ${liked ? "liked" : ""}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(p.id, p.name);
                  }}
                  aria-label="Like product"
                >
                  {liked ? "♥" : "♡"}
                </button>
              </div>

              <div className="top-card-row">
                <h3 onClick={() => onSelect(p)}>{p.name}</h3>
                <span className="top-card-price">{p.price.toLocaleString()} DZD</span>
              </div>

              <p className="top-card-sub">
                {p.category}
                {p.size ? ` · ${p.size}` : ""}
              </p>

              <button
                type="button"
                className="top-add-btn"
                onClick={() => addToCart(p)}
              >
                Add to bag
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function HomePage({ search, searchFocused, onSelect }) {
  const navigate = useNavigate();
  const bestSellers = useMemo(() => getTopRatedProducts(productsData, 3), []);

  // When user clicks or types in the search bar, hide hero & show ALL products only
  if (searchFocused || search.trim().length > 0) {
    return (
      <ProductsPage
        products={productsData}
        search={search}
        onSelect={onSelect}
        showHeading={false}
      />
    );
  }

  return (
    <>
      <section className="split-hero">
        <div className="hero-left">
          <span className="kicker">THE BARRIER CARE COLLECTION</span>
          <h1>A little kinder to your skin.</h1>
          <p>
            Three everyday essentials to cleanse gently, replenish moisture, and care for your skin barrier.
          </p>
          <Link to="/products" className="dark-cta">
            Shop the collection
          </Link>
          <span className="hero-foot">• 01 / THE DAILY ESSENTIALS</span>
        </div>
        <div className="hero-right">
          <img src={productsData[47]?.image} alt="Cura daily essentials" />
        </div>
      </section>

      <TopProductsSection products={productsData} onSelect={onSelect} />

      <section className="bestsellers-band" id="bestsellers">
        <div className="bestsellers-strip" aria-hidden="true" />
        <div className="bestsellers-main">
          <span className="kicker clay-kicker">THE DERMURA EDIT</span>
          <h2>Best Sellers</h2>
          <p className="bestsellers-sub">Three everyday essentials for a gentler routine.</p>

          <div className="bestsellers-grid">
            {bestSellers.map((p) => (
              <article className="bs-card" key={p.id} onClick={() => onSelect(p)}>
                <div className="bs-photo">
                  <img src={p.image} alt={p.name} />
                </div>
                <div className="bs-title-row">
                  <h3>{p.name}</h3>
                  <span>{p.price.toLocaleString()} DZD</span>
                </div>
                <p className="bs-meta">
                  {(p.category || "Skincare").toUpperCase()}
                  {p.size ? ` / ${p.size.toUpperCase()}` : ""}
                </p>
              </article>
            ))}
          </div>

          <button
            type="button"
            className="bs-cta"
            onClick={() => navigate("/products")}
          >
            Shop best sellers
          </button>
        </div>
      </section>

      <footer className="cura-footer">
        <div className="footer-top">
          <div>
            <strong className="cura-logo">Dermua</strong>
            <p className="muted">Gentle skincare for everyday.</p>
          </div>
          <div className="footer-cols">
            <div>
              <h4>SHOP</h4>
              <Link to="/products">Shop all</Link>
              <Link to="/products">Bestsellers</Link>
              <Link to="/likes">TOP PRODUCTS</Link>
            </div>
          </div>
        </div>
        <hr className="footer-divider" />
        <div className="footer-bottom">
          <span>© 2026 Dermura Skincare</span>
          <div className="footer-legal">
            <Link to="/profile">Privacy policy</Link>
            <Link to="/auth">Terms of use</Link>
          </div>
        </div>
      </footer>
    </>
  );
}

function AppShell() {
  const { toast } = useStore();
  const location = useLocation();
  const [search, setSearch] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [selected, setSelected] = useState(null);
  const appRef = useRef(null);

  const isSearching = searchFocused || search.trim().length > 0;
  const stageKey = `${location.pathname}-${isSearching ? "search" : "browse"}`;

  return (
    <div className="cura-app" ref={appRef}>
      <Navbar
        search={search}
        setSearch={setSearch}
        setSearchFocused={setSearchFocused}
      />

      <div key={stageKey} className="page-stage">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                search={search}
                searchFocused={searchFocused}
                onSelect={setSelected}
              />
            }
          />
          <Route
            path="/products"
            element={<ProductsPage products={productsData} search="" onSelect={setSelected} />}
          />
          <Route path="/likes" element={<LikesPage onSelect={setSelected} />} />
          <Route path="/bag" element={<BagPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/auth" element={<AuthPage />} />
        </Routes>
      </div>

      <ProductModal product={selected} onClose={() => setSelected(null)} />
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <AppShell />
      </StoreProvider>
    </BrowserRouter>
  );
}