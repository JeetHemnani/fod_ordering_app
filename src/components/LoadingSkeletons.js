// components/LoadingSkeletons.js
import React from "react";

function SkeletonCard() {
  return (
    <div
      style={{
        background: "var(--bg-card)",
        borderRadius: "var(--radius-lg)",
        padding: 14,
        display: "flex",
        gap: 14,
        border: "1px solid var(--border)",
      }}
    >
      <div
        className="shimmer"
        style={{ width: 80, height: 80, borderRadius: "var(--radius-md)", flexShrink: 0 }}
      />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8, paddingTop: 4 }}>
        <div className="shimmer" style={{ height: 14, borderRadius: 6, width: "70%" }} />
        <div className="shimmer" style={{ height: 11, borderRadius: 6, width: "95%" }} />
        <div className="shimmer" style={{ height: 11, borderRadius: 6, width: "80%" }} />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
          <div className="shimmer" style={{ height: 18, borderRadius: 6, width: 60 }} />
          <div className="shimmer" style={{ height: 32, width: 32, borderRadius: "var(--radius-sm)" }} />
        </div>
      </div>
    </div>
  );
}

export default function LoadingSkeletons({ count = 5 }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
