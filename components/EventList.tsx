"use client";
import { useMemo, useState } from "react";
import { EVENT_CATEGORIES, EventItem } from "@/lib/data";
import { EventCard } from "@/components/ui";

export function EventList({ items }: { items: EventItem[] }) {
  const [cat, setCat] = useState("");
  const list = useMemo(() => items.filter((e) => !cat || e.category === cat).sort((a, b) => a.date.localeCompare(b.date)), [items, cat]);
  return (
    <>
      <div className="row" style={{ marginBottom: 12 }}>
        <button className={"chip" + (cat === "" ? " on" : "")} onClick={() => setCat("")}>すべて</button>
        {EVENT_CATEGORIES.map((c) => <button key={c} className={"chip" + (cat === c ? " on" : "")} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <div className="grid2">{list.map((e) => <EventCard key={e.id} e={e} />)}</div>
      {list.length === 0 && <div className="card">該当するイベントはありません。</div>}
    </>
  );
}
