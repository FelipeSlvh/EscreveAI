"use client";

import { useCallback, useState } from "react";

export interface HistoryItem {
  id: string;
  typeLabel: string;
  text: string;
  createdAt: number;
}

const MAX_ITEMS = 5;

export function useHistory() {
  const [items, setItems] = useState<HistoryItem[]>([]);

  const addItem = useCallback(
    (item: Omit<HistoryItem, "id" | "createdAt">) => {
      setItems((prev) =>
        [
          { ...item, id: crypto.randomUUID(), createdAt: Date.now() },
          ...prev,
        ].slice(0, MAX_ITEMS)
      );
    },
    []
  );

  return { items, addItem };
}
