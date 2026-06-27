import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./Cart.css";

export default function Cart() {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQuantity, subtotal, shipping, total } = useCart();

  const isCartEmpty = cartItems.length === 0;

  return (
    <main className="cart-page">
      <div className="cart-container">

        {/* LEFT: CART ITEMS */}
        <section className="cart-items">
          <h2>Your Cart</h2>

          {isCartEmpty && <p className="empty-cart">Your cart is empty.</p>}

          {cartItems.map((item, index) => (
            <div className="cart-item" key={index}>

              {/* LEFT SIDE: Book Cover */}
<img
  src={item.cover}
  alt={item.title}
  className="book-cover"
/>
              {/* ITEM INFO */}
              <div className="item-info">
                <h3>{item.title}</h3>
                <p>${item.price.toFixed(2)}</p>

                {/* CHILD PERSONALIZATION */}
                {item.customization?.childName && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
                    {item.customization.photo && (
                      <img
                        src={item.customization.photo}
                        alt={item.customization.childName}
                        style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
                      />
                    )}
                    <span>Story for {item.customization.childName}</span>
                  </div>
                )}

                {/* QUANTITY */}
                <div className="quantity" style={{ marginTop: '8px' }}>
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
              </div>

              {/* ITEM ACTIONS */}
              <div className="item-actions">
                <span className="item-total">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
                <button className="remove-btn" onClick={() => removeFromCart(item.id)}>❌</button>
              </div>

            </div>
          ))}

          <button className="add-more-btn" onClick={() => navigate("/books")}>
            + Add More Books
          </button>
        </section>

        {/* RIGHT: ORDER SUMMARY */}
        <aside className="order-summary">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span>${shipping.toFixed(2)}</span>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <button className="checkout-btn" disabled={isCartEmpty}>
            Checkout
          </button>
        </aside>

      </div>
    </main>
  );
}
