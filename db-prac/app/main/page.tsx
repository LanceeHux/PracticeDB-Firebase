"use client";

import { useState, useEffect, Fragment } from "react"
import { db } from "@/lib/firebase"
import { getDocs, docs, getDoc, doc, collection, addDoc, setDoc, setDocs, deleteDoc, updateDoc} from "firebase/firestore"

const Main = () => {
  const [sundays, setSundays] = useState([])
  const [shift, setShift] = useState([])
  const [duty, setDuty] = useState({
    name: null,
    role: null,
    slot: null,
    date: null
  })
  const trackSundays = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "schedule"));
      const list = querySnapshot.docs.map(sunday => ({
        id: sunday.id,
        ... sunday.data()
      }))
      console.log(list)
      setSundays(list);
      console.log(sundays.length)
      console.log(list[0].id)
    } catch (err) {
      console.error(err)
    }
  }
  const submitSlot = async () => {
    alert(`hello there ${duty.name}, your role is ${duty.role}, at ${duty.date} ${duty.slot}`);
    const docRef = doc(db, "schedule", duty.date);

    const snap = await getDoc(docRef);
    const thatDuty = snap.data();
    if([`${thatDuty}.${duty.slot}.${duty.role}`] !== "OPEN") {
      console.log("occupied");
      return;
    }

    await setDoc(docRef, {
      [`${duty.slot}`]: {
        [`${duty.role}`]: duty.name
      }
    }, {merge: true})

  }

    return (
        <div className="flex flex-col gap-3 w-[80%]">
        <div className="border-b-4 border-[#ffcd00] py-3">
          <div className="flex justify-between items-center">
            <p className="font-bold uppercase text-sm text-[#ffcd00] tracking-wider">Monthly Sunday Schedule</p>
          </div>
          <h1 className="bg-gradient-to-l text-4xl font-bold uppercase from-white to-[#FFD700] bg-clip-text text-transparent">
            Sunday Service Rundown
          </h1>
          <button onClick={() => trackSundays()}>TrackSundays</button>
        </div>
        <div className='p-2 bg-[#424242] rounded-sm overflow-hidden'>
          <div className=" w-full overflow-x-auto touch-pan-x">
            <table className="w-full min-w-[640px] border border-zinc-500 border-collapse">
              <thead>
                <tr>
                  <th className="bg-[#1c1c1c] border-b border-zinc-800"></th>
                  {sundays.map(sunday => (
                    <th key={sunday.id} colSpan={2} className="bg-[#ffcd00] text-black uppercase tracking-wide text-sm p-3 border-r border-zinc-800">{sunday.id}</th>
                  ))}</tr>
                <tr>
                  <th className="bg-[#1c1c1c] border-b border-zinc-800"></th>
                  {sundays.map(sunday => (
                   <Fragment key={Math.random()}>
                    <th className="bg-[#1c1c1c] text-xs text-[#ffcd00]">AM</th>
                    <th className="bg-[#1c1c1c] text-xs text-[#ffcd00]">PM</th>
                   </Fragment>
                  ))}
                </tr>
              </thead>
              <tbody className="text-white">
                <tr>
                  <td className="p-3 text-center font-bold uppercase text-xs bg-[#363636] border-b border-zinc-800">LED</td>
                  {sundays.map(sunday => (
                    <Fragment key={sunday.id}>
                      <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">{sunday.AM.LED}</td>
                      <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">{sunday.PM.LED}</td>
                    </Fragment>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 text-center font-bold uppercase text-xs bg-[#363636] border-b border-zinc-800">Prompter</td>
                  {sundays.map(sunday => (
                    <Fragment key={sunday.id}>
                      <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">{sunday.AM.PROMPTER}</td>
                      <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">{sunday.PM.PROMPTER}</td>
                    </Fragment>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 text-center font-bold uppercase text-xs bg-[#363636] border-b border-zinc-800">Preaching Support</td>
                  {sundays.map(sunday => (
                    <Fragment key={sunday.id}>
                      <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">{sunday.AM.PC}</td>
                      <td className="px-2.5 py-3 text-center bg-[#1c1c1c] border-l border-zinc-800">{sunday.PM.PC}</td>
                    </Fragment>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
          
        </div>

        <form action={submitSlot} className="bg-[#1c1c1c] text-white flex flex-col p-3 gap-3">
          <label htmlFor="name">Name:</label>
          <input type="text" name="name" required onChange={(e) => setDuty({...duty, name: e.target.value})}/>
          <label htmlFor="role">Role:</label>
          <input list="roles" required onChange={(e) => setDuty({...duty, role: e.target.value})}/>
          <datalist id="roles">
            <option value="LED">LED</option>
            <option value="PROMPTER">Prompter</option>
            <option value="PC">Preaching Support</option>
          </datalist>
          <label htmlFor="slot">Slot:</label>
          <input list="slots" required onChange={(e) => setDuty({...duty, slot: e.target.value})} />
          <datalist id="slots">
            <option value="AM">AM (7:30AM - 1:30PM)</option>
            <option value="PM">PM (3:30AM - 7:30PM)</option>
          </datalist>
          <label htmlFor="date">Date:</label>
          <input list="sundays" required onChange={(e) => setDuty({...duty, date: e.target.value})} />
          <datalist id="sundays">
            {sundays.map(sunday => (
              <option value={`${sunday.id}`} key={sunday.id}>{sunday.id}</option>
            ))}
          </datalist>
          <button type="submit">Submit</button>
        </form>
      </div>
    )
}

export default Main;