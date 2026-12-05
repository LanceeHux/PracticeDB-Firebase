"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, addDoc, doc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function ItemsList() {
  const [users, setUsers] = useState([]);
  const addStudent = async (name, age, grade) => {
    try {
      const docRef = doc(db, "users", "userID_1");
      await setDoc(docRef, {
        name: name,
        age: age,
        grade: grade
      });
      alert("Success input user")
    } catch(error) {
      alert("error inputting");
    }
  }
  return (
    <>
    <button onClick={() => addStudent("Leeyam Zedrik S. Dela Vega", 17, "12-STEM 2")}>Add User</button>
    </>
  );
}