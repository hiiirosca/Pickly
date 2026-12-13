"use client";
import { useState } from "react";
export function DemoButton({ label, msg = "デモ版のため、この操作は実際には行われません", cls = "btn", full }: { label: string; msg?: string; cls?: string; full?: boolean }) {
  const [on, setOn] = useState(false);
  return (
    <>
      <button type="button" className={cls} style={full ? { width: "100%" } : undefined} onClick={() => { setOn(true); setTimeout(() => setOn(false), 2200); }}>{label}</button>
      {on && <div className="toast" role="status">{msg}</div>}
    </>
  );
}
