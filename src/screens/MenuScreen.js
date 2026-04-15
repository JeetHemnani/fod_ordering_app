// screens/MenuScreen.js
import React, { useState, useMemo } from "react";
import Header from "../components/Header";
import FoodCard from "../components/FoodCard";
import LoadingSkeletons from "../components/LoadingSkeletons";
import { useMenuItems } from "../hooks/useMenuItems";
import { CATEGORIES } from "../data/constants";

const s = {
  searchWrap: {
    padding: "0 20px 16px",
  },
  searchBar: {
    width: "100%",
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-md)",
    padding: "12px 16px",
    color: "var(--text-primary)",
    fontFamily: "var(--font-body)",
    fontSize: 14,
    outline: "none",
    boxSizing: "border-box",
  },
  categoriesWrap: {
    padding: "0 0 16px",
    overflowX: "auto",
    display: "flex",
  },
  categories: {
    display: "flex",
    gap: 8,
    padding: "0 20px",
    flexWrap: "nowrap",
    minWidth: "min-content",
  },
  catBtn: {
    padding: "8px 16px",
    borderRadius: "var(--radius-pill)",
    fontFamily: "var(--font-display)",
    fontWeight: 700,
    fontSize: 13,
    cursor: "pointer",
    border: "1.5px solid transparent",
    transition: "all 0.2s",
    whiteSpace: "nowrap",
    flexShrink: 0,
  },
  list: {
    padding: "0 20px",
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  errorBox: {
    margin: "20px",
    padding: "16px",
    background: "rgba(244,67,54,0.1)",
    border: "1px solid rgba(244,67,54,0.3)",
    borderRadius: "var(--radius-md)",
    color: "#F44336",
    fontFamily: "var(--font-body)",
    fontSize: 13,
    textAlign: "center",
  },
  empty: {
    textAlign: "center",
    padding: "48px 20px",
    fontFamily: "var(--font-body)",
    color: "var(--text-secondary)",
  },
};

export default function MenuScreen({ onCartPress }) {
  const { items, loading, error } = useMenuItems();
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchCat = activeCategory === "All" || item.category === activeCategory;
      const matchSearch =
        !searchQuery ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [items, activeCategory, searchQuery]);

  return (
    <div className="screen">
      <Header onCartPress={onCartPress} />

      {/* Search */}
      <div style={s.searchWrap}>
        <input
          style={s.searchBar}
          placeholder="🔍  Search dishes, cuisines..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Categories */}
      <div style={s.categoriesWrap}>
        <div style={s.categories}>
          {CATEGORIES.map((cat) => {
            const active = cat === activeCategory;
            return (
              <button
                key={cat}
                style={{
                  ...s.catBtn,
                  background: active ? "var(--color-primary)" : "var(--bg-card)",
                  color: active ? "#fff" : "var(--text-secondary)",
                  borderColor: active ? "transparent" : "var(--border)",
                  boxShadow: active ? "0 4px 12px rgba(255,87,34,0.3)" : "none",
                }}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div style={s.list}>
        {error && (
          <div style={s.errorBox}>
            ⚠️ Could not load menu. Please check your connection.
          </div>
        )}
        {loading && <LoadingSkeletons count={5} />}
        {!loading && !error && filtered.length === 0 && (
          <div style={s.empty}>
            <div style={{ fontSize: 48 }}>🍽️</div>
            <div style={{ marginTop: 12 }}>No items found</div>
          </div>
        )}
        {!loading &&
          !error &&
          filtered.map((item, i) => (
            <FoodCard key={item.id} item={item} animationDelay={i * 60} />
          ))}
      </div>
    </div>
  );
}
