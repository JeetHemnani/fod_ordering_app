// useMenuItems.js
import { useState, useEffect } from "react";
// Switch this import to "../data/firestoreService" for live Firebase:
import { subscribeToMenuItems } from "../data/mockFirebase";

export function useMenuItems() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    const unsubscribe = subscribeToMenuItems(({ data, error }) => {
      if (error) {
        setError(error);
      } else {
        setItems(data);
        setError(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  return { items, loading, error };
}
