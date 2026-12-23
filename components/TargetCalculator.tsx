"use client";

import { useState } from "react";
import { useAttendify } from "@/lib/context";
import { bunkBuffer, classesNeededForTarget, daysNeededForTarget } from "@/lib/engine";

type Props = { attended: number; total: number; goal: number; valid: boolean };

export default function TargetCalculator({ attended, total, goal, valid }: Props) {
  const { state } = useAttendify();
  const [miss, setMiss] = useState(0);
  const buffer = valid ? bunkBuffer(attended,total,goal) : 0;
  const needed = valid ? classesNeededForTarget(attended,total + miss,goal) : 0;
  const days = daysNeededForTarget(needed, state.timetable);
  const projected = valid ? 100 * attended / (total + miss) : 0;
  const label = (n: number, more = false) => n + (more ? " more " : " ") + (n === 1 ? "class" : "classes");

  return (
    <div className="projection">
      <h3>{miss ? "Projected attendance" : "Current attendance"}</h3>
      <div aria-live="polite">
        <strong>{valid ? Number(projected.toFixed(2)) + "%" : "—"}</strong>
        <div className="ruler" aria-hidden="true">
          <span style={{width: projected + "%"}} />
          {valid && <i style={{left: goal + "%"}}/>}
        </div>
        <p>{!valid ? "Enter your class counts to see how close you are to your target." :
          needed < 0 ? "You can’t reach 100% after missing a class." :
          needed > 0 ? "Attend the next " + label(needed) + " to reach " + goal + "%." :
          buffer === miss ? "You’re at your limit. Attend the next class to stay on target." :
          "You can miss " + label(buffer - miss, miss > 0) + " and stay at or above " + goal + "%."}</p>
        {days > 0 && <p>About {days} teaching {days === 1 ? "day" : "days"} at your weekly average.</p>}
      </div>
      <label>What if I miss <b>{label(miss)}</b>?
        <input type="range" min="0" max="20" value={miss} disabled={!valid} onChange={e => setMiss(Number(e.target.value))}/>
      </label>
      <div className="range-notes"><span>Preview only</span><button disabled={!miss} onClick={() => setMiss(0)}>Reset</button></div>
    </div>
  );
}
