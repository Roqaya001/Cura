import React, { useMemo, useState } from "react";
import { useStore } from "./StoreContext";

const WILAYAS = [
  "01 - Adrar", "02 - Chlef", "03 - Laghouat", "04 - Oum El Bouaghi", "05 - Batna",
  "06 - Béjaïa", "07 - Biskra", "08 - Béchar", "09 - Blida", "10 - Bouira",
  "11 - Tamanrasset", "12 - Tébessa", "13 - Tlemcen", "14 - Tiaret", "15 - Tizi Ouzou",
  "16 - Algiers", "17 - Djelfa", "18 - Jijel", "19 - Sétif", "20 - Saïda",
  "21 - Skikda", "22 - Sidi Bel Abbès", "23 - Annaba", "24 - Guelma", "25 - Constantine",
  "26 - Médéa", "27 - Mostaganem", "28 - M'Sila", "29 - Mascara", "30 - Ouargla",
  "31 - Oran", "32 - El Bayadh", "33 - Illizi", "34 - Bordj Bou Arréridj", "35 - Boumerdès",
  "36 - El Tarf", "37 - Tindouf", "38 - Tissemsilt", "39 - El Oued", "40 - Khenchela",
  "41 - Souk Ahras", "42 - Tipaza", "43 - Mila", "44 - Aïn Defla", "45 - Naâma",
  "46 - Aïn Témouchent", "47 - Ghardaïa", "48 - Relizane", "49 - Timimoun", "50 - Bordj Badji Mokhtar",
  "51 - Ouled Djellal", "52 - Béni Abbès", "53 - In Salah", "54 - In Guezzam", "55 - Touggourt",
  "56 - Djanet", "57 - El M'Ghair", "58 - El Meniaa"
];

function PurchasePage({ onBackHome }) {
  const { cart, dispatch, user, showToast } = useStore();
  const [fullName, setFullName] = useState(user?.name || "");
  const [phone, setPhone] = useState("");
  const [wilaya, setWilaya] = useState("31 - Oran");
  const [done, setDone] = useState(false);

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  const handlePurchase = (e) => {
    e.preventDefault();
    if (!cart.length) return;
    dispatch({ type: "CLEAR" });
    setDone(true);
    showToast("Order confirmed!");
  };

  if (done) {
    return (
      <section className="page-card center-box">
        <h2>Purchase Confirmed</h2>
        <p>Thank you, {fullName}. Delivery to {wilaya} ({phone}).</p>
        <button type="button" className="wave-btn invisible-grad" onClick={onBackHome}>
          Back to Home
        </button>
      </section>
    );
  }

  return (
    <section className="purchase-layout">
      <div className="page-card">
        <h2>Checkout Details</h2>
        <form onSubmit={handlePurchase} className="form-stack">
          <label>
            Full Name
            <input value={fullName} onChange={(e) => setFullName(e.target.value)} required />
          </label>
          <label>
            Phone Number
            <input type="tel" placeholder="05 / 06 / 07..." value={phone} onChange={(e) => setPhone(e.target.value)} required />
          </label>
          <label>
            Wilaya
            <div className="select-wrap">
              <select value={wilaya} onChange={(e) => setWilaya(e.target.value)}>
                {WILAYAS.map((w) => (
                  <option key={w} value={w}>{w}</option>
                ))}
              </select>
            </div>
          </label>
          <button type="submit" className="wave-btn invisible-grad full" disabled={!cart.length}>
            Purchase — {subtotal.toLocaleString()} DZD
          </button>
        </form>
      </div>

      <div className="page-card">
        <h3>Your Bag</h3>
        {!cart.length ? (
          <p className="muted">Your bag is empty.</p>
        ) : (
          cart.map((item) => (
            <div className="bag-row" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div>
                <strong>{item.name}</strong>
                <p>{item.price} DZD × {item.qty}</p>
              </div>
              <div className="qty-controls">
                <button type="button" onClick={() => dispatch({ type: "UPDATE_QTY", id: item.id, delta: -1 })}>-</button>
                <button type="button" onClick={() => dispatch({ type: "UPDATE_QTY", id: item.id, delta: 1 })}>+</button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

export default PurchasePage;