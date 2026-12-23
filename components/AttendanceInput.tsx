"use client";

import { useState } from "react";
import { useAttendify } from "@/lib/context";
import TargetCalculator from "./TargetCalculator";
import "./planner.css";

export default function AttendanceInput() {
  const { state: { attendance, storageBlocked }, setAttendanceRatio, setTarget } = useAttendify();
  const [attended, setAttended] = useState(attendance.totalCount ? String(attendance.attendedCount) : "");
  const [total, setTotal] = useState(attendance.totalCount ? String(attendance.totalCount) : "");
  const [goal, setGoal] = useState(String(attendance.targetPercentage));
  const a = Number(attended), t = Number(total), g = Number(goal);
  const validCounts = /^\d+$/.test(attended) && /^\d+$/.test(total) && [a,t].every(Number.isSafeInteger)
    && a >= 0 && t > 0 && t <= 1_000_000 && a <= t;
  const validGoal = g >= 1 && g <= 100 && /^\d+(\.\d{1,2})?$/.test(goal);
  const valid = validCounts && validGoal;
  const changed = a !== attendance.attendedCount || t !== attendance.totalCount || g !== attendance.targetPercentage;
  return (
    <section className="planner">
      <div className="planner-title">
        <h2>Plan your classes</h2>
        <button type="button" onClick={() => { setAttended("48"); setTotal("60"); setGoal("75"); }}>Try an example</button>
      </div>
      <div className="planner-sheet">
        <form onSubmit={e => {
          e.preventDefault();
          if (!valid) return;
          setAttendanceRatio(a,t);
          setTarget(g);
        }}>
          <h3>Your attendance</h3>
          <div className="counts">
            <label>Attended<input inputMode="numeric" value={attended} placeholder="48" onChange={e => setAttended(e.target.value)} /></label>
            <label>Total classes<input inputMode="numeric" value={total} placeholder="60" onChange={e => setTotal(e.target.value)} /></label>
          </div>
          {!!attended && !!total && !validCounts && <p role="alert">Use whole numbers. Total classes must be at least one and cover all attended classes.</p>}
          <label>Target (%)<input type="number" step="0.01" min="1" max="100" value={goal} onChange={e => setGoal(e.target.value)}/></label>
          <div className="presets">{[65,75,80,85].map(p => <button type="button" key={p} aria-pressed={p === g} onClick={() => setGoal(String(p))}>{p}%</button>)}</div>
          {!validGoal && <p role="alert">Enter 1 to 100 with up to two decimal places.</p>}
          {storageBlocked && <p role="status">Browser storage is unavailable. Changes last until you reload.</p>}
          <button className="save-counts" disabled={!valid || !changed}>{valid && !changed ? (storageBlocked ? "Applied for this session" : "Saved on this device") : "Save attendance"}</button>
        </form>
        <TargetCalculator attended={a} total={t} goal={g} valid={valid}/>
      </div>
    </section>
  );
}
