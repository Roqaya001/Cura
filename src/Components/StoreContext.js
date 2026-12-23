import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

const StoreContext = createContext(null);
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem("cura_cart") || "[]"); } catch { return []; }
  });
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem("cura_favs") || "[]"); } catch { return []; }
  });
  const [token, setToken] = useState(() => localStorage.getItem("cura_token") || "");
  const [user, setUser] = useState(null);
  const [toast, setToast] = useState("");

  const showToast = useCallback((msg) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => { localStorage.setItem("cura_cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem("cura_favs", JSON.stringify(favorites)); }, [favorites]);

  useEffect(() => {
    if (!token) {
      localStorage.removeItem("cura_token");
      setUser(null);
      return;
    }
    localStorage.setItem("cura_token", token);
    fetch(`${API_URL}/api/auth/me`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => setUser(d.user))
      .catch(() => { setToken(""); setUser(null); });
  }, [token]);

  const authSubmit = async (endpoint, body) => {
    const res = await fetch(`${API_URL}${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Auth failed");
    setToken(data.token);
    setUser(data.user);
    return data.user;
  };

  const login = (email, password) => authSubmit("/api/auth/login", { email, password });
  const register = (name, email, password) => authSubmit("/api/auth/register", { name, email, password });

  const logout = () => {
    setToken("");
    setUser(null);
    showToast("Logged out");
  };

  const deleteAccount = async () => {
    const res = await fetch(`${API_URL}/api/auth/me`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!res.ok) throw new Error("Could not delete account");
    setToken("");
    setUser(null);
    showToast("Account deleted");
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const hit = prev.find((i) => i.id === product.id);
      return hit
        ? prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
        : [...prev, { ...product, qty: 1 }];
    });
    showToast(`Added ${product.name}`);
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0)
    );
  };

  const clearCart = () => setCart([]);

  const toggleFavorite = (id, name) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? `Removed ${name} from likes` : `Liked ${name}`);
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  return (
    <StoreContext.Provider
      value={{
        cart, addToCart, updateQty, clearCart,
        favorites, toggleFavorite,
        user, login, register, logout, deleteAccount,
        toast, showToast
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);