"use client";

import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function ItemsList() {
  const [items, setItems] = useState<string[]>([]);

  useEffect(() => {
    async function loadItems() {
      const snapshot = await getDocs(collection(db, "items"));
      setItems(snapshot.docs.map((doc) => doc.id));
    }
    loadItems();
  }, []);

  return (
    <ul>
      hello
      {items.map((id) => (
        <li key={id}>{id}</li>
      ))}
    </ul>
  );
}