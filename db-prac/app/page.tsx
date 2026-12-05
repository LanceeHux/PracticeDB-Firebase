"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, addDoc, doc, setDoc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import "./globals.css"
export default function ItemsList() {
  const [users, setUsers] = useState([]);

  const addStudent = async (name, age, grade, userId) => {
    try {
      const docRef = doc(db, "users", userId);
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
  const editStudent = async (userId) => {
    try {
      const docRef = doc(db, "users", userId);
      await updateDoc(docRef, {
        age: 18
      })
    } catch (error) {
      alert(error)
    }
  }
  const deleteStudent = async (userId) => {
    try {
      const docRef = doc(db, "users", userId);
      await deleteDoc(docRef)
      alert("success deletion")
    } catch (error) {
      alert(error)
    }
  }

  return (
    <>
    <div className="flex justify-between gap-3 flex-wrap w-full">
      <button onClick={() => addStudent("Leeyam Zedrik S. Dela Vega", 17, "12-STEM 2", "2")}>Add User</button>
      <button onClick={() => editStudent("2")}>Legal age. (edit student)</button>
      <button onClick={() => deleteStudent("userID_1")}>Delete Student</button>
    </div>
    </>
  );
}