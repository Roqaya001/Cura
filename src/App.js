import React, { useState, useMemo, useRef } from "react";
import "./App.css";
import productsData from "./Data";
import { StoreProvider, useStore } from "./Components/StoreContext";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import FilterBar from "./Components/FilterBar";
import ProductCard from "./Components/ProductCard";
import ProductModal from "./Components/ProductModal";
import AuthPage from "./Components/AuthPage";
import PurchasePage from "./Components/PurchasePage";

function SkincareApp() {
  const { toast } = useStore();
  const [page, setPage] = useState("home");
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [skinType, setSkinType] = useState("All Skin");
  const [sortBy, setSortBy] = useState("featured");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const shopRef = useRef(null);
  const searchInputRef = useRef(null);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = productsData.filter((p) => {
      const catOk = category === "All" || p.category === category;
      const skinOk = skinType === "All Skin" || p.skinType === skinType;
      const searchOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.ingredients.some((i) => i.toLowerCase().includes(q));
      return catOk && skinOk && searchOk;
    });
    if (sortBy === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [search, category, skinType, sortBy]);

  return (
    <div className="app">
      <Navbar
        page={page}
        setPage={setPage}
        searchOpen={searchOpen}
        setSearchOpen={setSearchOpen}
        search={search}
        setSearch={setSearch}
        searchInputRef={searchInputRef}
      />

      {page === "auth" && <AuthPage onSuccess={() => setPage("home")} />}

      {page === "purchase" && <PurchasePage onBackHome={() => setPage("home")} />}

      {page === "home" && (
        <>
          {!searchOpen && (
            <Hero onExplore={() => shopRef.current?.scrollIntoView({ behavior: "smooth" })} />
          )}

          <main className="container" ref={shopRef}>
            <FilterBar
              category={category}
              setCategory={setCategory}
              skinType={skinType}
              setSkinType={setSkinType}
              sortBy={sortBy}
              setSortBy={setSortBy}
              count={filteredProducts.length}
            />

            <section className="product-grid">
              {filteredProducts.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} onSelect={setSelectedProduct} />
              ))}
            </section>
          </main>
        </>
      )}

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <SkincareApp />
    </StoreProvider>
  );
}