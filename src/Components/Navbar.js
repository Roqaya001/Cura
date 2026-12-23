import React from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useStore } from "./StoreContext";

function PersonOutlineIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-3.6 3.6-6 8-6s8 2.4 8 6" />
    </svg>
  );
}

export default function Navbar({ search, setSearch }) {
  const { cart, favorites, user } = useStore();
  const location = useLocation();
  const navigate = useNavigate();
  const bagCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const onSearch = (e) => {
    setSearch(e.target.value);
    if (location.pathname !== "/") navigate("/");
  };

  return (
    <header className="cura-nav">
      <Link to="/" className="cura-logo" onClick={() => setSearch("")}>Cura</Link>

      <div className="cura-search">
        <input
          type="search"
          value={search}
          onChange={onSearch}
          placeholder="Search cleansers, serums, ingredients..."
          aria-label="Search products"
        />
      </div>

      <nav className="cura-nav-links">
        <NavLink to="/likes" className={({ isActive }) => (isActive ? "active" : "")}>
          Likes ({favorites.length})
        </NavLink>
        <NavLink to="/bag" className={({ isActive }) => (isActive ? "active" : "")}>
          Bag ({bagCount})
        </NavLink>
        <Link
          to={user ? "/profile" : "/auth"}
          className={`profile-btn ${location.pathname === "/profile" || location.pathname === "/auth" ? "active" : ""}`}
          aria-label="Profile"
          title={user ? user.name : "Sign in"}
        >
          <PersonOutlineIcon />
        </Link>
      </nav>
    </header>
  );
}