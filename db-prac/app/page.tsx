"use client";

import Link from "next/link"
import { useState } from "react";
import {
  collection,
  getDocs,
  getDoc,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebase";


export default function ItemsList() {
  const [users, setUsers] = useState([]);
  const [status, setStatus] = useState("Ready to test Firestore operations.");

  const addStudent = async (name, age, grade, userId) => {
    try {
      const docRef = doc(db, "users", userId);
      await setDoc(docRef, {
        name,
        age,
        grade,
      });
      setStatus(`setDoc -> users/${userId} written.`);
    } catch (error) {
      console.error(error);
      setStatus(`setDoc failed: ${error.message}`);
    }
  };

  const editStudent = async (userId) => {
    try {
      const docRef = doc(db, "users", userId);
      await updateDoc(docRef, {
        age: 18,
      });
      setStatus(`updateDoc -> users/${userId} age set to 18.`);
    } catch (error) {
      console.error(error);
      setStatus(`updateDoc failed: ${error.message}`);
    }
  };

  const deleteStudent = async (userId) => {
    try {
      const docRef = doc(db, "users", userId);
      await deleteDoc(docRef);
      setUsers((prev) => prev.filter((u) => u.id !== userId));
      setStatus(`deleteDoc -> users/${userId} removed.`);
    } catch (error) {
      console.error(error);
      setStatus(`deleteDoc failed: ${error.message}`);
    }
  };

  const trackStudent = async (userId) => {
    try {
      const snap = await getDoc(doc(db, "users", userId));
      if (snap.exists()) {
        console.log(snap.data().name);
        setStatus(`getDoc -> ${snap.id}: ${snap.data().name}`);
      } else {
        setStatus(`getDoc -> users/${userId} not found.`);
      }
    } catch (error) {
      console.error(error);
      setStatus(`getDoc failed: ${error.message}`);
    }
  };

  const trackStudents = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "users"));
      const list = querySnapshot.docs.map((item) => ({
        id: item.id,
        ...item.data(),
      }));
      setUsers(list);
      setStatus(`getDocs -> fetched ${list.length} document(s) from "users".`);
    } catch (error) {
      console.error(error);
      setStatus(`getDocs failed: ${error.message}`);
    }
  };

  return (
    <main
      className="min-h-screen bg-[#0c0d10] text-zinc-100 px-6 py-12 selection:bg-amber-400/20 selection:text-amber-200"
      style={{
        backgroundImage:
          "radial-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }}
    >
      <div className="mx-auto max-w-4xl space-y-8">
        {/* Header */}
        <header className="border-b border-white/10 pb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-400/90">
              Firestore Sandbox // Function Lab
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-medium tracking-tight text-white">
              Firebase Practice Lab — CRUD &amp; Query Mastery
            </h1>
            <p className="mt-1.5 text-sm text-zinc-400">
              Dedicated playground for testing document writes, updates, single/collection reads, and deletes.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-white/10 bg-[#14161b] px-3 py-1 font-mono text-xs text-zinc-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            collection: users
          </span>
          <Link href="/main" className="border border-zinc-800 rounded-full w-[50%] text-zinc-400 text-xs p-2">prototype multi db</Link>
        </header>

        {/* Action Deck */}
        <section className="rounded-xl border border-white/10 bg-[#121419]/95 p-5 shadow-[0_1px_0_0_rgba(255,255,255,0.04)_inset]">
          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={() =>
                addStudent("Leeyam Zedrik S. Dela Vega", 17, "12-STEM 2", "2")
              }
              className="rounded-lg bg-white px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-zinc-950 transition hover:bg-zinc-200 active:scale-[0.99] cursor-pointer"
            >
              setDoc · Add User
            </button>

            <button
              onClick={() => editStudent("2")}
              className="rounded-lg border border-white/12 bg-[#191c23] px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-zinc-200 transition hover:border-white/25 hover:bg-[#20242d] active:scale-[0.99] cursor-pointer"
            >
              updateDoc · Legal Age
            </button>

            <button
              onClick={() => deleteStudent("WamsXurxU5QR9fIw9zdv")}
              className="rounded-lg border border-rose-500/25 bg-rose-950/25 px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-rose-200 transition hover:border-rose-400/45 hover:bg-rose-950/40 active:scale-[0.99] cursor-pointer"
            >
              deleteDoc · Remove ID
            </button>

            <button
              onClick={() => trackStudent("2")}
              className="rounded-lg border border-white/12 bg-[#191c23] px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-zinc-200 transition hover:border-white/25 hover:bg-[#20242d] active:scale-[0.99] cursor-pointer"
            >
              getDoc · Track #2
            </button>

            <button
              onClick={() => trackStudents()}
              className="rounded-lg border border-amber-400/30 bg-amber-400/10 px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-amber-200 transition hover:border-amber-400/50 hover:bg-amber-400/15 active:scale-[0.99] cursor-pointer"
            >
              getDocs · All Users
            </button>
          </div>

          {/* Live Operation Readout */}
          <div className="mt-4 flex items-center justify-between gap-4 rounded-lg border border-white/[0.07] bg-[#0c0d10] px-3.5 py-2.5 font-mono text-xs text-zinc-400">
            <span className="truncate">{status}</span>
            <span className="shrink-0 text-zinc-500">{users.length} loaded</span>
          </div>
        </section>

        {/* Records Output */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
              Fetched Documents
            </h2>
          </div>

          {users.length === 0 ? (
            <div className="rounded-xl border border-dashed border-white/10 bg-[#121419]/60 px-6 py-10 text-center font-mono text-xs text-zinc-500">
              No records in state yet. Trigger <span className="text-zinc-300">getDocs · All Users</span> to inspect documents.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {users.map((user) => (
                <div
                  key={user.id}
                  className="group rounded-xl border border-white/10 bg-[#121419] p-4 transition hover:border-white/20"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-sm font-medium text-white truncate">
                      {user.name}
                    </p>
                    <span className="shrink-0 rounded bg-white/[0.06] px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                      ID: {user.id}
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center gap-4 font-mono text-xs text-zinc-400">
                    <span>Age: {user.age ?? "—"}</span>
                    <span>Grade: {user.grade ?? "—"}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}