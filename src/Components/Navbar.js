import React from "react";
import { useStore } from "./StoreContext";

function Navbar({
  page,
  setPage,
  searchOpen,
  setSearchOpen,
  search,
  setSearch,
  searchInputRef
}) {
  const { cart, user, logout } = useStore();
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  const handleSearchClick = () => {
    setPage("home");
    setSearchOpen(true);
    setTimeout(() => searchInputRef.current?.focus(), 40);
  };

  return (
    <header className="navbar">
      <button
        type="button"
        className="brand"
        onClick={() => {
          setPage("home");
          setSearchOpen(false);
          setSearch("");
        }}
      >
        <span className="blink-dot" />
        LumiSkin
      </button>

      {searchOpen && (
        <div className="search-bar-expanded">
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search cleansers, serums, ingredients..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            type="button"
            className="ghost-btn"
            onClick={() => {
              setSearch("");
              setSearchOpen(false);
            }}
          >
            Close
          </button>
        </div>
      )}

      <div className="nav-actions">
        {!searchOpen && (
          <button type="button" className="wave-btn invisible-grad" onClick={handleSearchClick}>
            Search
          </button>
        )}

        {user ? (
          <button type="button" className="outline-btn" onClick={logout}>
            {user.name.split(" ")[0]} · Out
          </button>
        ) : (
          <button
            type="button"
            className={`outline-btn ${page === "auth" ? "active-nav" : ""}`}
            onClick={() => setPage("auth")}
          >
            Sign In
          </button>
        )}

        <button
          type="button"
          className={`wave-btn invisible-grad ${page === "purchase" ? "active-nav" : ""}`}
          onClick={() => setPage("purchase")}
        >
          Bag ({totalItems})
        </button>
      </div>
    </header>
  );
}

export default Navbar;