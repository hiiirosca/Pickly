"use client";
import { useState } from "react";
import Link from "next/link";
import { Court } from "@/lib/data";

export function CourtMap({ items }: { items: Court[] }) {
  const [sel, setSel] = useState<string | null>(null);
  const s = items.find((c) => c.id === sel);
  return (
    <div className="stack">
      <div className="map" aria-label="地図(デモ表示)">
        {items.map((c) => <button key={c.id} className="pin" style={{ left: c.x + "%", top: c.y + "%", cursor: "pointer", fontFamily: "inherit" }} onClick={() => setSel(c.id)}>{c.name.slice(0, 8)}</button>)}
        <span className="chip gray" style={{ position: "absolute", left: 8, bottom: 8 }}>地図(デモ表示)</span>
      </div>
      {s && <Link href={`/courts/${s.id}`} className="card link"><h3>{s.name}</h3><p className="sub">{s.area} ・ {s.kind} ・ {s.courts}面 ・ {s.price}</p></Link>}
    </div>
  );
}
