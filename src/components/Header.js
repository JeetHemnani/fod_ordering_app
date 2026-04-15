// components/Header.js
import React from "react";
import { useCart } from "../context/CartContext";

const styles = {
  header: {
    position: "sticky",
    top: 0,
    zIndex: 50,
    background: "linear-gradient(180deg, #141414 70%, transparent)",
    padding: "52px 20px 12px",
  },
  top: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logoWrap: { display: "flex", alignItems: "center", gap: 8 },
  logoIcon: {
    width: 36,
    height: 36,
    background: "var(--color-primary)",
    borderRadius: "var(--radius-sm)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 18,
    boxShadow: "0 4px 12px rgba(255,87,34,0.4)",
  },
  logoText: {
    fontFamily: "var(--font-display)",
    fontWeight: 800,
    fontSize: 22,
    color: "var(--text-primary)",
    letterSpacing: "-0.5px",
  },
  logoSub: {
    fontFamily: "var(--font-body)",
    fontSize: 11,
    color: "var(--color-primary)",
    fontWeight: 600,
    letterSpacing: "0.5px",
    textTransform: "uppercase",
  },
  cartBtn: {
    position: "relative",
    width: 44,
    height: 44,
    borderRadius: "var(--radius-md)",
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    fontSize: 20,
    transition: "all 0.2s",
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -4,
    width: 20,
    height: 20,
    borderRadius: "var(--radius-pill)",
    background: "var(--color-primary)",
    color: "#fff",
    fontFamily: "var(--font-display)",
    fontWeight: 700,
    fontSize: 11,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "2px solid #141414",
  },
  greeting: {
    marginTop: 16,
    fontFamily: "var(--font-body)",
    color: "var(--text-secondary)",
    fontSize: 14,
  },
  title: {
    fontFamily: "var(--font-display)",
    fontWeight: 800,
    fontSize: 26,
    color: "var(--text-primary)",
    letterSpacing: "-0.5px",
    lineHeight: 1.2,
    marginTop: 2,
  },
  highlight: { color: "var(--color-primary)" },
};

export default function Header({ onCartPress }) {
  const { itemCount } = useCart();

  return (
    <div style={styles.header}>
      <div style={styles.top}>
        <div style={styles.logoWrap}>
          <div style={styles.logoIcon}>🍽️</div>
          <div>
            <div style={styles.logoText}>FeastFlow</div>
            <div style={styles.logoSub}>Order in minutes</div>
          </div>
        </div>
        <button style={styles.cartBtn} onClick={onCartPress}>
          🛒
          {itemCount > 0 && <span style={styles.badge}>{itemCount}</span>}
        </button>
      </div>
      <div style={styles.greeting}>Good evening, Jeet 👋</div>
      <div style={styles.title}>
        What would you like<br />to <span style={styles.highlight}>eat today?</span>
      </div>
    </div>
  );
}
