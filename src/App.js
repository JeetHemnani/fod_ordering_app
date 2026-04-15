// App.js
import React, { useState } from "react";
import { CartProvider } from "./context/CartContext";
import BottomNav from "./components/BottomNav";
import MenuScreen from "./screens/MenuScreen";
import CartScreen from "./screens/CartScreen";
import OrderSummaryScreen from "./screens/OrderSummaryScreen";
import "./styles/theme.css";

export default function App() {
  const [activeTab, setActiveTab] = useState("menu");
  const [showSummary, setShowSummary] = useState(false);

  const handleTabChange = (tab) => {
    setShowSummary(false);
    setActiveTab(tab);
  };

  return (
    <CartProvider>
      <div style={{ position: "relative", width: "100%", height: "100%" }}>

        {/* Screens */}
        {showSummary ? (
          <OrderSummaryScreen
            onBack={() => { setShowSummary(false); setActiveTab("cart"); }}
            onOrderComplete={() => { setShowSummary(false); setActiveTab("menu"); }}
          />
        ) : activeTab === "menu" ? (
          <MenuScreen onCartPress={() => setActiveTab("cart")} />
        ) : activeTab === "cart" ? (
          <CartScreen onCheckout={() => setShowSummary(true)} />
        ) : (
          // Orders tab: simple placeholder
          <OrdersTab />
        )}

        {/* Bottom Navigation */}
        {!showSummary && (
          <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
        )}
      </div>
    </CartProvider>
  );
}

function OrdersTab() {
  return (
    <div className="screen">
      <div style={{ padding: "52px 20px 16px" }}>
        <div style={{
          fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 28,
          color: "var(--text-primary)", letterSpacing: "-0.5px"
        }}>
          My Orders
        </div>
        <div style={{
          fontFamily: "var(--font-body)", fontSize: 13,
          color: "var(--text-secondary)", marginTop: 4
        }}>
          Track your past & current orders
        </div>
      </div>

      {/* Past order card */}
      {[
        { id: "ORD-A7K2M1", date: "Today, 2:30 PM", status: "Delivered", total: 34.96, items: ["🍕 Margherita Pizza", "🍝 Carbonara"] },
        { id: "ORD-B3X9P4", date: "Yesterday, 7:45 PM", status: "Delivered", total: 22.47, items: ["🍔 Chicken Burger", "🥭 Mango Lassi"] },
      ].map((order) => (
        <div key={order.id} style={{
          margin: "0 20px 12px",
          background: "var(--bg-card)",
          borderRadius: "var(--radius-lg)",
          padding: 14,
          border: "1px solid var(--border)",
        }}
          className="fade-in"
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, color: "var(--text-primary)" }}>
              #{order.id}
            </div>
            <span style={{
              background: "rgba(76,175,80,0.12)", color: "#4CAF50",
              fontSize: 11, fontWeight: 700, fontFamily: "var(--font-display)",
              padding: "3px 10px", borderRadius: "var(--radius-pill)",
            }}>
              {order.status} ✓
            </span>
          </div>
          <div style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "var(--text-secondary)", marginTop: 4 }}>{order.date}</div>
          <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--text-secondary)", marginTop: 8 }}>
            {order.items.join(" · ")}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 16, color: "var(--color-primary)" }}>
              ${order.total.toFixed(2)}
            </div>
            <button style={{
              background: "var(--color-primary-dim)", color: "var(--color-primary)",
              border: "1px solid var(--border-active)", borderRadius: "var(--radius-pill)",
              padding: "6px 14px", fontSize: 12, fontFamily: "var(--font-display)",
              fontWeight: 700, cursor: "pointer",
            }}>
              Reorder
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
