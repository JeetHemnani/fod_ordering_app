// screens/CartScreen.js
import React from "react";
import CartItem from "../components/CartItem";
import { useCart } from "../context/CartContext";

const s = {
  screen: { overflowY: "auto", overflowX: "hidden" },
  headerPad: {
    padding: "52px 20px 16px",
  },
  heading: {
    fontFamily: "var(--font-display)",
    fontWeight: 800,
    fontSize: 28,
    color: "var(--text-primary)",
    letterSpacing: "-0.5px",
  },
  sub: {
    fontFamily: "var(--font-body)",
    fontSize: 13,
    color: "var(--text-secondary)",
    marginTop: 4,
  },
  empty: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "60px 20px",
    gap: 12,
  },
  emptyIcon: { fontSize: 64 },
  emptyText: {
    fontFamily: "var(--font-display)",
    fontWeight: 700,
    fontSize: 20,
    color: "var(--text-primary)",
  },
  emptyDesc: {
    fontFamily: "var(--font-body)",
    fontSize: 14,
    color: "var(--text-secondary)",
    textAlign: "center",
  },
  list: { display: "flex", flexDirection: "column", gap: 10, padding: "0 20px" },
  divider: { height: 1, background: "var(--border)", margin: "16px 20px" },
  summaryCard: {
    margin: "0 20px 20px",
    background: "var(--bg-card)",
    borderRadius: "var(--radius-lg)",
    padding: "16px",
    border: "1px solid var(--border)",
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  summaryTitle: {
    fontFamily: "var(--font-display)",
    fontWeight: 700,
    fontSize: 15,
    color: "var(--text-primary)",
    marginBottom: 4,
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    fontFamily: "var(--font-body)",
    fontSize: 14,
    color: "var(--text-secondary)",
  },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    fontFamily: "var(--font-display)",
    fontWeight: 800,
    fontSize: 17,
    color: "var(--text-primary)",
    paddingTop: 10,
    borderTop: "1px solid var(--border)",
  },
  totalAmount: { color: "var(--color-primary)" },
  checkoutBtn: {
    margin: "0 20px 32px",
    padding: "16px",
    borderRadius: "var(--radius-pill)",
    width: "calc(100% - 40px)",
    fontSize: 16,
    fontWeight: 700,
    letterSpacing: "0.2px",
  },
  promoBar: {
    margin: "0 20px 16px",
    background: "var(--color-accent-dim)",
    borderRadius: "var(--radius-md)",
    padding: "12px 14px",
    display: "flex",
    alignItems: "center",
    gap: 10,
    border: "1px solid rgba(255,193,7,0.2)",
  },
  promoText: {
    fontFamily: "var(--font-body)",
    fontSize: 13,
    color: "var(--color-accent)",
    fontWeight: 600,
  },
};

export default function CartScreen({ onCheckout }) {
  const { items, subtotal, delivery, tax, total } = useCart();

  if (items.length === 0) {
    return (
      <div className="screen">
        <div style={s.headerPad}>
          <div style={s.heading}>Your Cart</div>
        </div>
        <div style={s.empty}>
          <div style={s.emptyIcon}>🛒</div>
          <div style={s.emptyText}>Your cart is empty</div>
          <div style={s.emptyDesc}>Add some delicious items from our menu to get started!</div>
        </div>
      </div>
    );
  }

  return (
    <div className="screen">
      <div style={s.headerPad}>
        <div style={s.heading}>Your Cart</div>
        <div style={s.sub}>{items.length} item{items.length !== 1 ? "s" : ""} selected</div>
      </div>

      {/* Promo */}
      <div style={s.promoBar}>
        <span style={{ fontSize: 18 }}>🎉</span>
        <span style={s.promoText}>Free delivery on orders above $20!</span>
      </div>

      {/* Items */}
      <div style={s.list}>
        {items.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>

      <div style={s.divider} />

      {/* Price Summary */}
      <div style={s.summaryCard}>
        <div style={s.summaryTitle}>Price Summary</div>
        <div style={s.row}>
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div style={s.row}>
          <span>Delivery Fee</span>
          <span>{subtotal >= 20 ? <span style={{ color: "#4CAF50" }}>FREE</span> : `$${delivery.toFixed(2)}`}</span>
        </div>
        <div style={s.row}>
          <span>Tax (8%)</span>
          <span>${tax.toFixed(2)}</span>
        </div>
        <div style={s.totalRow}>
          <span>Total</span>
          <span style={s.totalAmount}>${total.toFixed(2)}</span>
        </div>
      </div>

      {/* Checkout */}
      <button
        className="btn-primary"
        style={s.checkoutBtn}
        onClick={onCheckout}
      >
        Proceed to Checkout →
      </button>
    </div>
  );
}
