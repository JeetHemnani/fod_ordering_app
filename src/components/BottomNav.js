// components/BottomNav.js
import React from "react";
import { useCart } from "../context/CartContext";

const s = {
  nav: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "var(--nav-height)",
    background: "#1A1A1A",
    borderTop: "1px solid var(--border)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-around",
    zIndex: 100,
    backdropFilter: "blur(20px)",
    paddingBottom: 8,
  },
  tab: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 4,
    padding: "8px 20px",
    cursor: "pointer",
    borderRadius: "var(--radius-md)",
    transition: "all 0.2s",
    border: "none",
    background: "none",
    position: "relative",
  },
  icon: { fontSize: 22, lineHeight: 1 },
  label: {
    fontFamily: "var(--font-body)",
    fontSize: 10,
    fontWeight: 600,
    letterSpacing: "0.3px",
    textTransform: "uppercase",
  },
  badge: {
    position: "absolute",
    top: 2,
    right: 10,
    width: 16,
    height: 16,
    borderRadius: "var(--radius-pill)",
    background: "var(--color-primary)",
    color: "#fff",
    fontFamily: "var(--font-display)",
    fontWeight: 700,
    fontSize: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "2px solid #1A1A1A",
  },
};

const TABS = [
  { id: "menu", icon: "🏠", label: "Menu" },
  { id: "cart", icon: "🛒", label: "Cart" },
  { id: "orders", icon: "📋", label: "Orders" },
];

export default function BottomNav({ activeTab, onTabChange }) {
  const { itemCount } = useCart();

  return (
    <div style={s.nav}>
      {TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            style={{
              ...s.tab,
              background: isActive ? "var(--color-primary-dim)" : "none",
            }}
            onClick={() => onTabChange(tab.id)}
          >
            <span style={s.icon}>{tab.icon}</span>
            <span
              style={{
                ...s.label,
                color: isActive ? "var(--color-primary)" : "var(--text-muted)",
              }}
            >
              {tab.label}
            </span>
            {tab.id === "cart" && itemCount > 0 && (
              <span style={s.badge}>{itemCount}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
