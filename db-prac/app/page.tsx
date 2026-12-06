"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, getDoc, addDoc, doc, setDoc, updateDoc, deleteDoc } from "firebase/firestore";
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
  const trackStudent = async (userId) => {
    try {
      const snap = await getDoc(doc(db, "users", "2"))
      console.log(snap.data().name)
    } catch (error) {
      console.error(error)
    }
  }
  const trackStudents = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "users"));
      const list = querySnapshot.docs.map(user => ({
        id: user.id,
        ... user.data()
      }))
      setUsers(list)
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <>
    <div className="flex justify-between gap-3 flex-wrap w-full w-[80%] bg-[#1c1c1c] p-5">
      <button onClick={() => addStudent("Leeyam Zedrik S. Dela Vega", 17, "12-STEM 2", "2")} className="p-2 px-2.5 py-3 rounded-md bg-white tracking-wide uppercase">Add User</button>
      <button onClick={() => editStudent("2")} className="p-2 px-2.5 py-3 rounded-md bg-white tracking-wide uppercase">Legal age. (edit student)</button>
      <button onClick={() => deleteStudent("WamsXurxU5QR9fIw9zdv")} className="p-2 px-2.5 py-3 rounded-md bg-white tracking-wide uppercase">Delete Student</button>
      <button onClick={() => trackStudent("2")} className="p-2 px-2.5 py-3 rounded-md bg-white tracking-wide uppercase">Track student</button>
      <button onClick={() => trackStudents()} className="p-2 px-2.5 py-3 rounded-md bg-white tracking-wide uppercase">Track Students</button>
    </div> 
    <div>
      {users.map((user, index) => (
        <div key={user.id}>
          <p>{user.name}</p>
          <p>{user.id}</p>
        </div>
      ))}
    </div>
    </>
  );
}