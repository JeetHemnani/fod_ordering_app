// screens/OrderSummaryScreen.js
import React, { useState } from "react";
import { useCart } from "../context/CartContext";
// Switch to firestoreService for live Firebase:
import { placeOrder } from "../data/mockFirebase";

const s = {
  headerPad: { padding: "52px 20px 16px" },
  backBtn: {
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-md)",
    padding: "8px 14px",
    color: "var(--text-secondary)",
    fontFamily: "var(--font-body)",
    fontSize: 13,
    cursor: "pointer",
    marginBottom: 16,
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
  },
  heading: {
    fontFamily: "var(--font-display)",
    fontWeight: 800,
    fontSize: 28,
    color: "var(--text-primary)",
    letterSpacing: "-0.5px",
  },
  section: { padding: "0 20px", marginBottom: 16 },
  sectionTitle: {
    fontFamily: "var(--font-display)",
    fontWeight: 700,
    fontSize: 13,
    color: "var(--text-secondary)",
    textTransform: "uppercase",
    letterSpacing: "1px",
    marginBottom: 10,
  },
  card: {
    background: "var(--bg-card)",
    borderRadius: "var(--radius-lg)",
    padding: "14px",
    border: "1px solid var(--border)",
  },
  orderRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "8px 0",
    borderBottom: "1px solid rgba(255,255,255,0.04)",
  },
  rowLeft: { display: "flex", alignItems: "center", gap: 10 },
  rowEmoji: { fontSize: 22 },
  rowName: { fontFamily: "var(--font-body)", fontSize: 14, color: "var(--text-primary)" },
  rowQty: { fontFamily: "var(--font-body)", fontSize: 12, color: "var(--text-secondary)" },
  rowPrice: {
    fontFamily: "var(--font-display)",
    fontWeight: 700,
    fontSize: 14,
    color: "var(--text-primary)",
  },
  addressCard: {
    background: "var(--bg-card)",
    borderRadius: "var(--radius-lg)",
    padding: "14px",
    border: "1px solid var(--border)",
  },
  addressRow: { display: "flex", gap: 10, alignItems: "flex-start" },
  addressText: {
    fontFamily: "var(--font-body)",
    fontSize: 13,
    color: "var(--text-primary)",
    lineHeight: 1.6,
  },
  paymentRow: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    background: "var(--bg-card)",
    borderRadius: "var(--radius-lg)",
    padding: "14px",
    border: "1px solid var(--border)",
  },
  payIcon: {
    width: 40,
    height: 28,
    background: "linear-gradient(135deg, #1A1F71, #2196F3)",
    borderRadius: 6,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 12,
    color: "#fff",
    fontWeight: 700,
    fontFamily: "var(--font-display)",
  },
  payInfo: { flex: 1 },
  payName: { fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, color: "var(--text-primary)" },
  payMask: { fontFamily: "var(--font-body)", fontSize: 12, color: "var(--text-secondary)" },
  totalCard: {
    background: "linear-gradient(135deg, var(--color-primary), #FF8A65)",
    borderRadius: "var(--radius-lg)",
    padding: "16px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalLabel: { fontFamily: "var(--font-body)", fontSize: 13, color: "rgba(255,255,255,0.8)" },
  totalAmt: { fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 24, color: "#fff" },
  placeBtn: {
    margin: "0 20px 12px",
    padding: "16px",
    width: "calc(100% - 40px)",
    fontSize: 16,
    letterSpacing: "0.3px",
  },
  estimateText: {
    fontFamily: "var(--font-body)",
    fontSize: 12,
    color: "var(--text-secondary)",
    textAlign: "center",
    marginBottom: 32,
  },
  /* Success overlay */
  successOverlay: {
    position: "absolute",
    inset: 0,
    background: "var(--bg-base)",
    zIndex: 200,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px 24px",
    gap: 16,
  },
  successIcon: {
    width: 100,
    height: 100,
    borderRadius: "50%",
    background: "rgba(76,175,80,0.12)",
    border: "2px solid #4CAF50",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 52,
    marginBottom: 8,
  },
  successTitle: {
    fontFamily: "var(--font-display)",
    fontWeight: 800,
    fontSize: 28,
    color: "var(--text-primary)",
    textAlign: "center",
  },
  successId: {
    fontFamily: "var(--font-body)",
    fontSize: 13,
    color: "var(--text-secondary)",
    textAlign: "center",
  },
  successDetail: {
    fontFamily: "var(--font-body)",
    fontSize: 14,
    color: "var(--text-secondary)",
    textAlign: "center",
    lineHeight: 1.6,
  },
  successCard: {
    background: "var(--bg-card)",
    borderRadius: "var(--radius-lg)",
    padding: "16px",
    width: "100%",
    border: "1px solid var(--border)",
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  etaRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontFamily: "var(--font-body)",
    fontSize: 14,
  },
  etaValue: {
    fontFamily: "var(--font-display)",
    fontWeight: 700,
    color: "var(--color-primary)",
  },
  trackBtn: {
    padding: "14px",
    width: "100%",
    fontSize: 15,
    marginTop: 8,
  },
};

function LoadingDots() {
  return (
    <div style={{ display: "flex", gap: 6 }}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#fff",
            animation: `bounce 0.8s ${i * 0.15}s infinite ease-in-out`,
          }}
        />
      ))}
      <style>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0.7); opacity: 0.5; }
          40% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export default function OrderSummaryScreen({ onBack, onOrderComplete }) {
  const { items, subtotal, delivery, tax, total, clearCart } = useCart();
  const [placing, setPlacing] = useState(false);
  const [result, setResult] = useState(null);

  const handlePlaceOrder = async () => {
    setPlacing(true);
    const orderData = {
      items: items.map((i) => ({
        id: i.id,
        name: i.name,
        price: i.price,
        quantity: i.quantity,
      })),
      subtotal,
      delivery,
      tax,
      total,
      deliveryAddress: "123 Main St, Bhopal, MP 462001",
      paymentMethod: "Visa •••• 4242",
    };
    const res = await placeOrder(orderData);
    setResult(res);
    if (res.success) clearCart();
    setPlacing(false);
  };

  if (result?.success) {
    return (
      <div className="screen" style={{ position: "relative" }}>
        <div style={s.successOverlay} className="fade-in">
          <div style={s.successIcon}>✓</div>
          <div style={s.successTitle}>Order Placed! 🎉</div>
          <div style={s.successId}>Order #{result.orderId}</div>
          <div style={s.successDetail}>
            Your food is being prepared by our chefs.<br />Estimated delivery: <strong style={{ color: "var(--color-primary)" }}>30–45 min</strong>
          </div>
          <div style={s.successCard}>
            <div style={s.etaRow}>
              <span>Order Total</span>
              <span style={s.etaValue}>${total.toFixed(2)}</span>
            </div>
            <div style={s.etaRow}>
              <span>Payment</span>
              <span>Visa •••• 4242</span>
            </div>
            <div style={s.etaRow}>
              <span>Status</span>
              <span style={{ color: "#4CAF50", fontWeight: 700 }}>Confirmed ✓</span>
            </div>
          </div>
          <button className="btn-primary" style={s.trackBtn} onClick={onOrderComplete}>
            Back to Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="screen">
      <div style={s.headerPad}>
        <button style={s.backBtn} onClick={onBack}>← Back to Cart</button>
        <div style={s.heading}>Order Summary</div>
      </div>

      {/* Order Items */}
      <div style={s.section}>
        <div style={s.sectionTitle}>Your Items</div>
        <div style={s.card}>
          {items.map((item, i) => (
            <div
              key={item.id}
              style={{
                ...s.orderRow,
                ...(i === items.length - 1 ? { border: "none" } : {}),
              }}
            >
              <div style={s.rowLeft}>
                <span style={s.rowEmoji}>{item.emoji}</span>
                <div>
                  <div style={s.rowName}>{item.name}</div>
                  <div style={s.rowQty}>x{item.quantity}</div>
                </div>
              </div>
              <div style={s.rowPrice}>${(item.price * item.quantity).toFixed(2)}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Delivery Address */}
      <div style={s.section}>
        <div style={s.sectionTitle}>Delivery To</div>
        <div style={s.addressCard}>
          <div style={s.addressRow}>
            <span style={{ fontSize: 20 }}>📍</span>
            <div style={s.addressText}>
              123 Main Street, Kowalpur<br />Bhopal, Madhya Pradesh 462001<br />
              <span style={{ color: "var(--color-primary)", fontWeight: 700 }}>Home</span>
            </div>
          </div>
        </div>
      </div>

      {/* Payment */}
      <div style={s.section}>
        <div style={s.sectionTitle}>Payment Method</div>
        <div style={s.paymentRow}>
          <div style={s.payIcon}>VISA</div>
          <div style={s.payInfo}>
            <div style={s.payName}>Visa Credit Card</div>
            <div style={s.payMask}>•••• •••• •••• 4242</div>
          </div>
          <span style={{ color: "#4CAF50", fontSize: 18 }}>✓</span>
        </div>
      </div>

      {/* Total */}
      <div style={s.section}>
        <div style={s.totalCard}>
          <div>
            <div style={s.totalLabel}>Total to Pay</div>
            <div style={s.totalAmt}>${total.toFixed(2)}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", fontFamily: "var(--font-body)" }}>
              Incl. ${delivery.toFixed(2)} delivery
            </div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", fontFamily: "var(--font-body)" }}>
              & ${tax.toFixed(2)} tax
            </div>
          </div>
        </div>
      </div>

      {/* Place Order */}
      <button
        className="btn-primary"
        style={s.placeBtn}
        onClick={handlePlaceOrder}
        disabled={placing}
      >
        {placing ? (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
            Placing Order <LoadingDots />
          </div>
        ) : (
          "🚀  Place Order Now"
        )}
      </button>
      <div style={s.estimateText}>Estimated delivery: 30–45 minutes</div>
    </div>
  );
}
