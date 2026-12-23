import React, { useMemo, useState } from "react";
import { useStore } from "./StoreContext";

function CartDrawer({ open, onClose }) {
  const { cart, dispatch } = useStore();
  const [checkedOut, setCheckedOut] = useState(false);

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      dispatch({ type: "CLEAR" });
      setCheckedOut(false);
      onClose();
    }, 2000);
  };

  return (
    <div className={`drawer-backdrop ${open ? "open" : ""}`} onClick={onClose}>
      <aside className={`drawer ${open ? "open" : ""}`} onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h2>Your Bag</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <div className="drawer-body">
          {checkedOut ? (
            <div className="checkout-success">
              <span>✨</span>
              <h3>Order Placed!</h3>
              <p>Thank you for glowing with LumiSkin.</p>
            </div>
          ) : cart.length === 0 ? (
            <div className="empty-bag">
              <p>Your skincare bag is empty.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <p>${item.price.toFixed(2)}</p>
                  <div className="qty-row">
                    <button onClick={() => dispatch({ type: "UPDATE_QTY", id: item.id, delta: -1 })}>-</button>
                    <span>{item.qty}</span>
                    <button onClick={() => dispatch({ type: "UPDATE_QTY", id: item.id, delta: 1 })}>+</button>
                  </div>
                </div>
                <button
                  className="remove-btn"
                  onClick={() => dispatch({ type: "REMOVE", id: item.id })}
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        {!checkedOut && cart.length > 0 && (
          <div className="drawer-footer">
            <div className="subtotal-row">
              <span>Subtotal</span>
              <strong>${subtotal.toFixed(2)}</strong>
            </div>
            <button className="primary-btn full-width" onClick={handleCheckout}>
              Checkout Now
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

export default CartDrawer;