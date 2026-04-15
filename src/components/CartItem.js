// components/CartItem.js
import React from "react";
import { useCart } from "../context/CartContext";

const s = {
  row: {
    display: "flex",
    alignItems: "center",
    gap: 14,
    background: "var(--bg-card)",
    borderRadius: "var(--radius-md)",
    padding: "12px 14px",
    border: "1px solid var(--border)",
    animation: "fadeIn 0.3s ease both",
  },
  emoji: {
    width: 52,
    height: 52,
    borderRadius: "var(--radius-sm)",
    background: "rgba(255,255,255,0.04)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 28,
    flexShrink: 0,
  },
  info: { flex: 1 },
  name: {
    fontFamily: "var(--font-display)",
    fontWeight: 700,
    fontSize: 14,
    color: "var(--text-primary)",
  },
  unitPrice: {
    fontFamily: "var(--font-body)",
    fontSize: 12,
    color: "var(--text-secondary)",
    marginTop: 2,
  },
  right: { display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 },
  total: {
    fontFamily: "var(--font-display)",
    fontWeight: 800,
    fontSize: 15,
    color: "var(--color-primary)",
  },
  controls: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    background: "rgba(255,87,34,0.10)",
    borderRadius: "var(--radius-pill)",
    padding: "4px 8px",
  },
  btn: {
    width: 22,
    height: 22,
    borderRadius: "var(--radius-pill)",
    background: "var(--color-primary)",
    border: "none",
    color: "#fff",
    cursor: "pointer",
    fontSize: 14,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "var(--font-display)",
    fontWeight: 700,
  },
  qty: {
    fontFamily: "var(--font-display)",
    fontWeight: 800,
    fontSize: 14,
    color: "var(--color-primary)",
    minWidth: 14,
    textAlign: "center",
  },
};

export default function CartItem({ item }) {
  const { increment, decrement } = useCart();

  return (
    <div style={s.row}>
      <div style={s.emoji}>{item.emoji}</div>
      <div style={s.info}>
        <div style={s.name}>{item.name}</div>
        <div style={s.unitPrice}>${item.price.toFixed(2)} each</div>
      </div>
      <div style={s.right}>
        <div style={s.total}>${(item.price * item.quantity).toFixed(2)}</div>
        <div style={s.controls}>
          <button style={s.btn} onClick={() => decrement(item.id)}>−</button>
          <span style={s.qty}>{item.quantity}</span>
          <button style={s.btn} onClick={() => increment(item.id)}>+</button>
        </div>
      </div>
    </div>
  );
}
