"use client";
import { useMemo, useState } from "react";
import { LEVELS, STYLES, User } from "@/lib/data";
import { PlayerCard } from "@/components/ui";
import { AreaSelect } from "@/components/AreaSelect";
import { matchArea } from "@/lib/areas";

export function PlayerList({ items }: { items: User[] }) {
  const [lv, setLv] = useState("");
  const [st, setSt] = useState("");
  const [area, setArea] = useState("");
  const list = useMemo(() => items.filter((u) => (lv === "" || u.level === Number(lv)) && (!st || u.styles.includes(st)) && matchArea(u.area, area)), [items, lv, st, area]);
  return (
    <>
      <div className="card grid3" style={{ marginBottom: 12 }}>
        <AreaSelect value={area} onChange={setArea} />
        <div><label>レベル</label><select value={lv} onChange={(e) => setLv(e.target.value)}><option value="">指定なし</option>{LEVELS.map((l, i) => <option key={l} value={i}>{l}</option>)}</select></div>
        <div><label>プレイの目的</label><select value={st} onChange={(e) => setSt(e.target.value)}><option value="">指定なし</option>{STYLES.map((s) => <option key={s}>{s}</option>)}</select></div>
      </div>
      <p className="sub">{list.length}人</p>
      <div className="grid2">{list.map((u) => <PlayerCard key={u.id} u={u} />)}</div>
    </>
  );
}
