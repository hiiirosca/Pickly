"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Court } from "@/lib/data";
import { CourtMap } from "@/components/CourtMap";

export function CourtList({ items }: { items: Court[] }) {
  const [kind, setKind] = useState("");
  const [area, setArea] = useState("");
  const [rent, setRent] = useState(false);
  const [view, setView] = useState<"list" | "map">("list");
  const areas = Array.from(new Set(items.map((c) => c.area)));
  const list = useMemo(() => items.filter((c) => (!kind || c.kind === kind) && (!area || c.area === area) && (!rent || !c.rental.includes("なし"))), [items, kind, area, rent]);
  return (
    <>
      <div className="card" style={{ marginBottom: 12 }}>
        <div className="row" style={{ marginBottom: 8 }}>
          <button className={"chip" + (view === "list" ? " on" : "")} onClick={() => setView("list")}>一覧</button>
          <button className={"chip" + (view === "map" ? " on" : "")} onClick={() => setView("map")}>マップ</button>
        </div>
        <div className="grid3">
          <div><label>エリア</label><select value={area} onChange={(e) => setArea(e.target.value)}><option value="">指定なし</option>{areas.map((a) => <option key={a}>{a}</option>)}</select></div>
          <div><label>屋内・屋外</label><select value={kind} onChange={(e) => setKind(e.target.value)}><option value="">指定なし</option><option>屋内</option><option>屋外</option></select></div>
          <div><label>道具</label><select value={rent ? "1" : ""} onChange={(e) => setRent(e.target.value === "1")}><option value="">指定なし</option><option value="1">貸出ありのみ</option></select></div>
        </div>
      </div>
      <p className="sub">{list.length}件</p>
      {view === "map" ? <CourtMap items={list} /> : (
        <div className="grid2">{list.map((c) => (
          <Link key={c.id} href={`/courts/${c.id}`} className="card link">
            <div className="row" style={{ marginBottom: 6 }}><span className="chip">{c.kind}</span><span className="chip gray">{c.type}</span></div>
            <h3>{c.name}</h3>
            <div className="meta"><span>📍 {c.area} ・ {c.station}</span><span>🎾 {c.courts}面 ・ {c.floor}</span><span>💴 {c.price}</span><span>📞 予約:{c.reserve}</span></div>
            <span className="sub">情報最終確認日:{c.checked}</span>
          </Link>))}</div>
      )}
    </>
  );
}
