import React, { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useStore } from "./StoreContext";

function PersonOutlineIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-3.6 3.6-6 8-6s8 2.4 8 6" />
    </svg>
  );
}

export default function Navbar({ search, setSearch, setSearchFocused }) {
  const { cart, favorites, user } = useStore();
  const location = useLocation();
  const navigate = useNavigate();
  const [localFocus, setLocalFocus] = useState(false);

  const bagCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const handleFocus = () => {
    setLocalFocus(true);
    setSearchFocused(true);
    if (location.pathname !== "/") {
      navigate("/");
    }
  };

  const handleChange = (e) => {
    setSearch(e.target.value);
    setSearchFocused(true);
    if (location.pathname !== "/") {
      navigate("/");
    }
  };

  const handleClear = () => {
    setSearch("");
    setSearchFocused(false);
    setLocalFocus(false);
  };

  return (
    <header className="cura-nav">
      <Link to="/" className="cura-logo" onClick={handleClear}>
        Dermura
      </Link>

      <div className={`cura-search ${localFocus || search ? "is-active" : ""}`}>
        <input
          type="search"
          value={search}
          onFocus={handleFocus}
          onChange={handleChange}
          placeholder="Search cleansers, serums, ingredients..."
          aria-label="Search products"
        />
        {(localFocus || search) && (
          <button
            type="button"
            className="search-exit-btn"
            onClick={handleClear}
            aria-label="Exit search"
          >
            Done
          </button>
        )}
      </div>

      <nav className="cura-nav-links">
        <NavLink to="/products" className={({ isActive }) => (isActive ? "active" : "")}>
          Products
        </NavLink>
        <NavLink to="/likes" className={({ isActive }) => (isActive ? "active" : "")}>
          Likes ({favorites.length})
        </NavLink>
        <NavLink to="/bag" className={({ isActive }) => (isActive ? "active" : "")}>
          Bag ({bagCount})
        </NavLink>
        <Link
          to={user ? "/profile" : "/auth"}
          className={`profile-btn ${
            location.pathname === "/profile" || location.pathname === "/auth" ? "active" : ""
          }`}
          aria-label="Profile"
          title={user ? user.name : "Sign in"}
        >
          <PersonOutlineIcon />
        </Link>
      </nav>
    </header>
  );
}