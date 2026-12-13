import Link from "next/link";
import { events } from "@/lib/data";
import { PageHead } from "@/components/ui";

function Month({ y, m }: { y: number; m: number }) {
  const first = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
  const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const cells: (number | null)[] = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  return (
    <section style={{ marginBottom: 24 }}>
      <h2>{y}年{m}月</h2>
      <div className="cal">
        {"日月火水木金土".split("").map((w) => <div key={w} className="h">{w}</div>)}
        {cells.map((d, i) => {
          const key = d ? `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}` : "";
          const es = d ? events.filter((e) => e.date === key) : [];
          return <div key={i}>{d}{es.map((e) => <Link key={e.id} href={`/events/${e.id}`} className="e">{e.name.replace("(デモ)", "").slice(0, 7)}</Link>)}</div>;
        })}
      </div>
    </section>
  );
}
export default function Page() {
  return (
    <>
      <PageHead title="イベントカレンダー" />
      <p><Link href="/events">← 一覧表示へ</Link></p>
      <Month y={2027} m={1} /><Month y={2027} m={2} />
    </>
  );
}
