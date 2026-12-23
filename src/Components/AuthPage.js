import React, { useState } from "react";
import { useStore } from "./StoreContext";

function AuthPage({ onSuccess }) {
  const { login, register, showToast } = useStore();
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user =
        mode === "login"
          ? await login(email, password)
          : await register(name, email, password);
      showToast(`Welcome, ${user.name}!`);
      onSuccess();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-card auth-card">
      <div className="auth-tabs">
        <button type="button" className={mode === "login" ? "active" : ""} onClick={() => setMode("login")}>
          Sign In
        </button>
        <button type="button" className={mode === "register" ? "active" : ""} onClick={() => setMode("register")}>
          Create Account
        </button>
      </div>

      <form onSubmit={handleSubmit} className="form-stack">
        {mode === "register" && (
          <label>
            Full Name
            <input value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
        )}
        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={6} required />
        </label>

        {error && <p className="error-text">{error}</p>}

        <button type="submit" className="wave-btn invisible-grad full" disabled={loading}>
          {loading ? "Connecting..." : mode === "login" ? "Sign In" : "Sign Up"}
        </button>
      </form>
    </section>
  );
}

export default AuthPage;