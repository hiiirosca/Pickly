"use client";
import { AREA_GROUPS } from "@/lib/areas";

export function AreaSelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label>エリア</label>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">すべてのエリア</option>
        {AREA_GROUPS.map((g) => (
          <optgroup key={g.label} label={g.label}>{g.options.map((o) => <option key={o} value={o}>{o}</option>)}</optgroup>
        ))}
      </select>
    </div>
  );
}
