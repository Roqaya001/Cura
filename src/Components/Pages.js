import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "./StoreContext";
import products from "../Data";

export function LikesPage({ onSelect }) {
  const { favorites, toggleFavorite, addToCart } = useStore();
  const liked = products.filter((p) => favorites.includes(p.id));

  return (
    <main className="page-container">
      <div className="section-head">
        <div>
          <span className="kicker">SAVED WISHLIST</span>
          <h1>Likes ({liked.length})</h1>
        </div>
        <Link to="/" className="ghost-link">Back to shop ↗</Link>
      </div>
      {liked.length === 0 ? (
        <div className="empty-panel">
          <p>No liked items yet.</p>
          <Link to="/" className="primary-pill">Explore collection</Link>
        </div>
      ) : (
        <div className="products-3col">
          {liked.map((p, idx) => (
            <article className="cura-card" key={p.id}>
              <div className="cura-card-media" onClick={() => onSelect(p)}>
                <img src={p.image} alt={p.name} />
                <button type="button" className="like-float liked" onClick={(e) => { e.stopPropagation(); toggleFavorite(p.id, p.name); }}>♥</button>
              </div>
              <div className="cura-card-meta"><span>0{idx + 1} / {p.category.toUpperCase()}</span><span>{p.size}</span></div>
              <div className="cura-card-title-row"><h3>{p.name}</h3><strong>{p.price.toLocaleString()} DZD</strong></div>
              <button type="button" className="add-row-btn" onClick={() => addToCart(p)}><span>Add to bag</span><span>+</span></button>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

export function BagPage() {
  const { cart, updateQty, clearCart, user, showToast } = useStore();
  const [fullName, setFullName] = useState(user?.name || "");
  const [phone, setPhone] = useState("");
  const [wilaya, setWilaya] = useState("31 - Oran");
  const [done, setDone] = useState(false);

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const submitOrder = (e) => {
    e.preventDefault();
    if (!cart.length) return;
    clearCart();
    setDone(true);
    showToast("Order placed");
  };

  if (done) {
    return (
      <main className="page-container">
        <div className="empty-panel">
          <span className="kicker">CONFIRMED</span>
          <h1>Thank you, {fullName}</h1>
          <p>Delivery to {wilaya} ({phone}).</p>
          <Link to="/" className="primary-pill">Continue shopping</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page-container bag-grid">
      <form className="panel" onSubmit={submitOrder}>
        <span className="kicker">CHECKOUT</span>
        <h1>My Bag</h1>
        <label>Full Name<input value={fullName} onChange={(e) => setFullName(e.target.value)} required /></label>
        <label>Phone Number<input value={phone} onChange={(e) => setPhone(e.target.value)} required /></label>
        <label>Wilaya<input value={wilaya} onChange={(e) => setWilaya(e.target.value)} required /></label>
        <button type="submit" className="primary-pill full" disabled={!cart.length}>
          Purchase — {total.toLocaleString()} DZD
        </button>
      </form>
      <div className="panel">
        <h2>Items ({cart.reduce((s, i) => s + i.qty, 0)})</h2>
        {cart.length === 0 ? <p className="muted">Your bag is empty.</p> : cart.map((item) => (
          <div className="bag-item" key={item.id}>
            <img src={item.image} alt={item.name} />
            <div><strong>{item.name}</strong><p className="muted">{item.price.toLocaleString()} DZD</p></div>
            <div className="qty-box">
              <button type="button" onClick={() => updateQty(item.id, -1)}>-</button>
              <span>{item.qty}</span>
              <button type="button" onClick={() => updateQty(item.id, 1)}>+</button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

export function ProfilePage() {
  const { user, cart, favorites, logout, deleteAccount, showToast } = useStore();
  const navigate = useNavigate();
  const [confirmDel, setConfirmDel] = useState(false);

  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, []);

  if (!user) {
    return (
      <main className="page-container">
        <div className="empty-panel">
          <span className="kicker">ACCOUNT</span>
          <h1>Sign in to view your profile</h1>
          <Link to="/auth" className="primary-pill">Sign In / Sign Up</Link>
        </div>
      </main>
    );
  }

  const likedItems = products.filter((p) => favorites.includes(p.id));

  const handleDelete = async () => {
    if (!confirmDel) return setConfirmDel(true);
    try { await deleteAccount(); navigate("/"); } catch (e) { showToast(e.message); }
  };

  return (
    <main className="page-container narrow">
      <section className="panel profile-top">
        <span className="kicker">PROFILE</span>
        <h1>{user.name}</h1>
        <p className="muted">{user.email}</p>
      </section>

      <section className="panel">
        <div className="row-between"><h2>My Bag ({cart.reduce((s, i) => s + i.qty, 0)})</h2><Link to="/bag" className="ghost-link">Open bag ↗</Link></div>
        {cart.length === 0 ? <p className="muted">No items in bag.</p> : cart.map((i) => <div className="mini-row" key={i.id}><span>{i.name}</span><span>×{i.qty}</span></div>)}
      </section>

      <section className="panel">
        <div className="row-between"><h2>Likes ({likedItems.length})</h2><Link to="/likes" className="ghost-link">Open likes ↗</Link></div>
        {likedItems.length === 0 ? <p className="muted">No liked items.</p> : likedItems.map((i) => <div className="mini-row" key={i.id}><span>{i.name}</span><span>{i.price.toLocaleString()} DZD</span></div>)}
      </section>

      <section className="profile-bottom">
        <button type="button" className="secondary-pill full" onClick={() => { logout(); navigate("/"); }}>
          Log Out
        </button>
        <button type="button" className="danger-pill full" onClick={handleDelete}>
          {confirmDel ? "Confirm Permanent Delete" : "Delete Account"}
        </button>
      </section>
    </main>
  );
}

export function AuthPage() {
  const { login, register, showToast } = useStore();
  const navigate = useNavigate();
  const [mode, setMode] = useState("register");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const u = mode === "login" ? await login(email, password) : await register(name, email, password);
      showToast(`Welcome, ${u.name}`);
      navigate("/profile");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="page-container narrow">
      <form className="panel" onSubmit={submit}>
        <span className="kicker">ACCOUNT</span>
        <h1>{mode === "register" ? "Create account" : "Sign in"}</h1>
        <div className="auth-switch">
          <button type="button" className={mode === "register" ? "active" : ""} onClick={() => setMode("register")}>Sign Up</button>
          <button type="button" className={mode === "login" ? "active" : ""} onClick={() => setMode("login")}>Sign In</button>
        </div>
        {mode === "register" && <label>Name<input value={name} onChange={(e) => setName(e.target.value)} required /></label>}
        <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
        <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={6} required /></label>
        {error && <p className="error-msg">{error}</p>}
        <button type="submit" className="primary-pill full">{mode === "register" ? "Create Account" : "Sign In"}</button>
      </form>
    </main>
  );
}