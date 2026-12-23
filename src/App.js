import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import React, { useState, useMemo, useRef } from "react";
import "./App.css";
import productsData from "./Data";
import { StoreProvider, useStore } from "./Components/StoreContext";
import Navbar from "./Components/Navbar";
import ProductCard from "./Components/ProductCard";
import ProductModal from "./Components/ProductModal";
import { LikesPage, BagPage, ProfilePage, AuthPage } from "./Components/Pages";


const CATEGORIES = ["All", "Cleanser", "Toner & Essence", "Serum", "Moisturizer", "Sunscreen"];

function getTopRatedProducts(list, count = 3) {
  return [...list]
    .sort((a, b) => b.rating - a.rating || b.price - a.price)
    .slice(0, count);
}

function HomePage({ search, onSelect }) {
  const [category, setCategory] = useState("All");
  const shopRef = useRef(null);

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    return productsData.filter((p) => {
      const catOk = category === "All" || p.category === category;
      const qOk = !q || p.name.toLowerCase().includes(q) || p.ingredients.some((i) => i.toLowerCase().includes(q));
      return catOk && qOk;
    });
  }, [search, category]);

const bestSellers = useMemo(() => getTopRatedProducts(productsData, 3), []);

  return (
    <>
      <section className="split-hero">
        <div className="hero-left">
          <span className="kicker">THE BARRIER CARE COLLECTION</span>
          <h1>A little kinder to your skin.</h1>
          <p>Three everyday essentials to cleanse gently, replenish moisture, and care for your skin barrier.</p>
          <button type="button" className="dark-cta" onClick={() => shopRef.current?.scrollIntoView({ behavior: "smooth" })}>
            Shop the collection
          </button>
          <span className="hero-foot">• 01 / THE DAILY ESSENTIALS</span>
        </div>
        <div className="hero-right">
          <img src={productsData[5].image} alt="Cura daily essentials" />
        </div>
      </section>

      <main className="page-container" ref={shopRef}>
        <div className="section-head">
          <div>
            <span className="kicker">THE DAILY ESSENTIALS</span>
            <h2>The good stuff.</h2>
            <p className="muted">A gentler routine starts with these.</p>
          </div>
          <div className="cat-row">
            {CATEGORIES.map((c) => (
              <button key={c} type="button" className={`cat-pill ${category === c ? "active" : ""}`} onClick={() => setCategory(c)}>
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="products-3col">
          {visible.map((p, idx) => (
            <ProductCard key={p.id} product={p} code={`0${(idx % 9) + 1}`} onSelect={onSelect} />
          ))}
        </div>
      </main>

<section className="bestsellers-band" id="bestsellers">
        <div className="bestsellers-strip" aria-hidden="true" />
        <div className="bestsellers-main">
          <span className="kicker clay-kicker">THE CURA EDIT</span>
          <h2>Best Sellers</h2>
          <p className="bestsellers-sub">Three everyday essentials for a gentler routine.</p>

          <div className="bestsellers-grid">
            {bestSellers.map((p) => (
              <article
                className="bs-card"
                key={p.id}
                onClick={() => onSelect(p)}
              >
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
            onClick={() => {
              setCategory("All");
              shopRef.current?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Shop best sellers ↗
          </button>
        </div>
      </section>

<footer className="cura-footer">
        <div className="footer-top">
          <div>
            <strong className="cura-logo">Cura</strong>
            <p className="muted">Gentle skincare for everyday.</p>
          </div>
          <div className="footer-cols">
            <div>
              <h4>SHOP</h4>
              <Link to="/">Shop all</Link>
              <Link to="/#bestsellers">Bestsellers</Link>
              <Link to="/likes">TOP PRODUCTS</Link>
            </div>
          </div>
        </div>
        <hr className="footer-divider" />
        <div className="footer-bottom">
          <span>© 2026 Cura Skincare</span>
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
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  return (
    <div className="cura-app">
      <Navbar search={search} setSearch={setSearch} />
      <Routes>
        <Route path="/" element={<HomePage search={search} onSelect={setSelected} />} />
        <Route path="/likes" element={<LikesPage onSelect={setSelected} />} />
        <Route path="/bag" element={<BagPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/auth" element={<AuthPage />} />
      </Routes>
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