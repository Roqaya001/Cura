import React, { createContext, useContext, useReducer, useEffect, useState, useCallback, useRef } from "react";

const StoreContext = createContext();
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const existing = state.find((item) => item.id === action.product.id);
      if (existing) {
        return state.map((item) =>
          item.id === action.product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...state, { ...action.product, qty: 1 }];
    }
    case "UPDATE_QTY":
      return state
        .map((item) => (item.id === action.id ? { ...item, qty: item.qty + action.delta } : item))
        .filter((item) => item.qty > 0);
    case "REMOVE":
      return state.filter((item) => item.id !== action.id);
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

export function StoreProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, [], () => {
    const saved = localStorage.getItem("lumi_cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("lumi_favs");
    return saved ? JSON.parse(saved) : [];
  });

  const [token, setToken] = useState(() => localStorage.getItem("lumi_token") || "");
  const [user, setUser] = useState(null);
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);

  const showToast = useCallback((msg) => {
    clearTimeout(toastTimer.current);
    setToast(msg);
    toastTimer.current = setTimeout(() => setToast(""), 2500);
  }, []);

  useEffect(() => {
    localStorage.setItem("lumi_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("lumi_favs", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    if (!token) {
      setUser(null);
      localStorage.removeItem("lumi_token");
      return;
    }
    localStorage.setItem("lumi_token", token);
    fetch(`${API_URL}/api/auth/me`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => setUser(data.user))
      .catch(() => {
        setToken("");
        setUser(null);
      });
  }, [token]);

  const authRequest = useCallback(async (endpoint, payload) => {
    const res = await fetch(`${API_URL}${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Authentication failed");
    setToken(data.token);
    setUser(data.user);
    return data.user;
  }, []);

  const login = useCallback((email, password) => authRequest("/api/auth/login", { email, password }), [authRequest]);
  const register = useCallback(
    (name, email, password) => authRequest("/api/auth/register", { name, email, password }),
    [authRequest]
  );
  const logout = useCallback(() => {
    setToken("");
    setUser(null);
    showToast("Signed out");
  }, [showToast]);

  const addToCart = useCallback(
    (product) => {
      dispatch({ type: "ADD", product });
      showToast(`Added ${product.name} to bag`);
    },
    [showToast]
  );

  const toggleFavorite = useCallback(
    (id, name) => {
      setFavorites((prev) => {
        const exists = prev.includes(id);
        showToast(exists ? `Removed ${name}` : `Saved ${name}`);
        return exists ? prev.filter((x) => x !== id) : [...prev, id];
      });
    },
    [showToast]
  );

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  return (
    <StoreContext.Provider
      value={{ cart, dispatch, addToCart, favorites, toggleFavorite, user, login, register, logout, toast, showToast }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);
export default StoreContext;