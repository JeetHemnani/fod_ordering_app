// components/FoodCard.js
import React, { useState } from "react";
import { useCart } from "../context/CartContext";

const s = {
  card: {
    background: "var(--bg-card)",
    borderRadius: "var(--radius-lg)",
    padding: "14px",
    border: "1px solid var(--border)",
    display: "flex",
    gap: 14,
    transition: "all 0.2s",
    cursor: "pointer",
    position: "relative",
    overflow: "hidden",
  },
  emoji: {
    width: 80,
    height: 80,
    minWidth: 80,
    borderRadius: "var(--radius-md)",
    background: "rgba(255,255,255,0.04)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 42,
    flexShrink: 0,
  },
  body: { flex: 1, display: "flex", flexDirection: "column", gap: 4 },
  topRow: { display: "flex", justifyContent: "space-between", alignItems: "flex-start" },
  name: {
    fontFamily: "var(--font-display)",
    fontWeight: 700,
    fontSize: 15,
    color: "var(--text-primary)",
    lineHeight: 1.3,
    maxWidth: "75%",
  },
  badge: {
    fontSize: 9,
    fontFamily: "var(--font-display)",
    fontWeight: 700,
    padding: "3px 7px",
    borderRadius: "var(--radius-pill)",
    letterSpacing: "0.3px",
    textTransform: "uppercase",
  },
  desc: {
    fontFamily: "var(--font-body)",
    fontSize: 12,
    color: "var(--text-secondary)",
    lineHeight: 1.5,
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
  },
  meta: {
    display: "flex",
    gap: 10,
    alignItems: "center",
  },
  metaItem: {
    display: "flex",
    alignItems: "center",
    gap: 3,
    fontFamily: "var(--font-body)",
    fontSize: 11,
    color: "var(--text-secondary)",
  },
  bottomRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
  },
  price: {
    fontFamily: "var(--font-display)",
    fontWeight: 800,
    fontSize: 17,
    color: "var(--color-primary)",
  },
  addBtn: {
    width: 32,
    height: 32,
    borderRadius: "var(--radius-sm)",
    background: "var(--color-primary)",
    border: "none",
    color: "#fff",
    fontSize: 22,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    boxShadow: "0 4px 12px rgba(255,87,34,0.4)",
    transition: "all 0.15s",
    fontFamily: "var(--font-display)",
    lineHeight: 1,
  },
  qtyRow: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    background: "var(--color-primary-dim)",
    borderRadius: "var(--radius-pill)",
    padding: "4px 8px",
  },
  qtyBtn: {
    width: 24,
    height: 24,
    borderRadius: "var(--radius-pill)",
    border: "none",
    background: "var(--color-primary)",
    color: "#fff",
    cursor: "pointer",
    fontSize: 16,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "var(--font-display)",
    fontWeight: 700,
    lineHeight: 1,
  },
  qtyNum: {
    fontFamily: "var(--font-display)",
    fontWeight: 800,
    fontSize: 15,
    color: "var(--color-primary)",
    minWidth: 16,
    textAlign: "center",
  },
  highlight: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    background: "linear-gradient(90deg, var(--color-primary), transparent)",
    opacity: 0,
    transition: "opacity 0.2s",
  },
};

export default function FoodCard({ item, animationDelay = 0 }) {
  const { addItem, increment, decrement, getQuantity } = useCart();
  const [pressed, setPressed] = useState(false);
  const qty = getQuantity(item.id);

  const handleAdd = (e) => {
    e.stopPropagation();
    setPressed(true);
    setTimeout(() => setPressed(false), 150);
    addItem(item);
  };

  return (
    <div
      style={{
        ...s.card,
        transform: pressed ? "scale(0.99)" : "scale(1)",
        animationDelay: `${animationDelay}ms`,
      }}
      className="fade-in"
    >
      {qty > 0 && <div style={{ ...s.highlight, opacity: 1 }} />}
      <div style={s.emoji}>{item.emoji}</div>
      <div style={s.body}>
        <div style={s.topRow}>
          <div style={s.name}>{item.name}</div>
          {item.badge && (
            <span
              style={{
                ...s.badge,
                background: `${item.badgeColor}22`,
                color: item.badgeColor,
              }}
            >
              {item.badge}
            </span>
          )}
        </div>
        <div style={s.desc}>{item.description}</div>
        <div style={s.meta}>
          <span style={s.metaItem}>⭐ {item.rating}</span>
          <span style={s.metaItem}>⏱ {item.prepTime}</span>
          <span style={s.metaItem}>🔥 {item.calories} cal</span>
        </div>
        <div style={s.bottomRow}>
          <div style={s.price}>${item.price.toFixed(2)}</div>
          {qty === 0 ? (
            <button style={s.addBtn} onClick={handleAdd}>+</button>
          ) : (
            <div style={s.qtyRow}>
              <button style={s.qtyBtn} onClick={(e) => { e.stopPropagation(); decrement(item.id); }}>−</button>
              <span style={s.qtyNum}>{qty}</span>
              <button style={s.qtyBtn} onClick={(e) => { e.stopPropagation(); increment(item.id); }}>+</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
