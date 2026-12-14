"use client";
import { useMemo, useState } from "react";
import { CATEGORIES, LEVELS, Recruit } from "@/lib/data";
import { RecruitCard } from "@/components/ui";
import { AreaSelect } from "@/components/AreaSelect";
import { matchArea } from "@/lib/areas";

export function RecruitList({ items, initialCat = "" }: { items: Recruit[]; initialCat?: string }) {
  const [cat, setCat] = useState(initialCat);
  const [lv, setLv] = useState("");
  const [mode, setMode] = useState("");
  const [area, setArea] = useState("");
  const [onlyOpen, setOnlyOpen] = useState(true);
  const list = useMemo(() => items.filter((r) =>
    (!cat || r.category === cat) && matchArea(r.area, area) && (!mode || r.mode === mode) && (!onlyOpen || r.status === "募集中") &&
    (lv === "" || (Number(lv) >= r.level[0] && Number(lv) <= r.level[1]))), [items, cat, lv, mode, area, onlyOpen]);
  return (
    <>
      <div className="card" style={{ marginBottom: 12 }}>
        <div className="row" style={{ marginBottom: 8 }}>
          <button className={"chip" + (cat === "" ? " on" : "")} onClick={() => setCat("")}>すべて</button>
          {CATEGORIES.map((c) => <button key={c} className={"chip" + (cat === c ? " on" : "")} onClick={() => setCat(c)}>{c}</button>)}
        </div>
        <div className="grid3">
          <AreaSelect value={area} onChange={setArea} />
          <div><label>あなたのレベル</label><select value={lv} onChange={(e) => setLv(e.target.value)}><option value="">指定なし</option>{LEVELS.map((l, i) => <option key={l} value={i}>{l}</option>)}</select></div>
          <div><label>募集タイプ</label><select value={mode} onChange={(e) => setMode(e.target.value)}><option value="">指定なし</option><option>イベント型</option><option>仲間探し型</option></select></div>
          <div><label>表示</label><select value={onlyOpen ? "1" : ""} onChange={(e) => setOnlyOpen(e.target.value === "1")}><option value="1">募集中のみ</option><option value="">終了・中止も表示</option></select></div>
        </div>
      </div>
      <p className="sub">{list.length}件</p>
      <div className="grid2">{list.map((r) => <RecruitCard key={r.id} r={r} />)}</div>
      {list.length === 0 && <div className="card">条件に合う募集がありません。条件を変えてみてください。</div>}
    </>
  );
}
