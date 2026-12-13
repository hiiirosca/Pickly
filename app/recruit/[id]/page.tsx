import Link from "next/link";
import { notFound } from "next/navigation";
import { recruits, userById, courtById, users } from "@/lib/data";
import { Avatar, CourtLink, lvRange, statusCls, PageHead } from "@/components/ui";
import { DemoButton } from "@/components/Toast";
import { fmtDate } from "@/lib/data";

export function generateStaticParams() { return recruits.map((r) => ({ id: r.id })); }
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const r = recruits.find((x) => x.id === id);
  if (!r) notFound();
  const h = userById(r.host);
  const court = courtById(r.courtId);
  const members = users.filter((u) => u.id !== r.host).slice(0, Math.max(0, r.joined - 1));
  return (
    <>
      <div className="row"><span className={"chip " + statusCls(r.status)}>{r.status}</span><span className="chip">{r.category}</span><span className="chip gray">{r.mode}</span></div>
      <PageHead title={r.title} />
      <div className="card" style={{ marginBottom: 12 }}>
        <dl>
          <dt>日時</dt><dd>{fmtDate(r.date)} {r.time}</dd>
          <dt>場所</dt><dd><CourtLink id={r.courtId} fallback={r.place} /></dd>
          <dt>コート確保</dt><dd>{r.courtStatus}</dd>
          <dt>募集人数</dt><dd>{r.joined} / {r.capacity}人</dd>
          <dt>対象レベル</dt><dd>{lvRange(r.level)}</dd>
          <dt>プレイ形式</dt><dd>{r.format}</dd>
          <dt>参加費</dt><dd>{r.fee}</dd>
          <dt>道具の貸出</dt><dd>{r.rental ? "あり" : "なし"}</dd>
          <dt>参加方式</dt><dd>{r.approval}</dd>
          <dt>募集締切</dt><dd>{r.deadline}</dd>
        </dl>
      </div>
      <div className="card" style={{ marginBottom: 12 }}>
        <h2>募集の詳細</h2><p>{r.detail}</p>
        {r.notes && <><h3>注意事項</h3><p>{r.notes}</p></>}
        <p className="sub">※参加費やキャンセル条件は、参加前に必ず確認してください。無断キャンセルはご遠慮ください。</p>
      </div>
      <div className="card" style={{ marginBottom: 12 }}>
        <h2>主催者</h2>
        <Link href={`/players/${h.id}`} className="row"><Avatar u={h} /><div><h3>{h.name}さん</h3><span className="sub">{h.area} ・ 主催{h.hosted}回</span></div></Link>
      </div>
      <div className="card" style={{ marginBottom: 12 }}>
        <h2>参加者({r.joined}人)</h2>
        <div className="row">{[h, ...members].map((u) => <Link key={u.id} href={`/players/${u.id}`} className="row" style={{ marginRight: 8 }}><Avatar u={u} /><span>{u.name}</span></Link>)}</div>
        {r.status === "満員" && <p className="sub" style={{ marginTop: 8 }}>満員です。キャンセル待ちに登録できます。</p>}
      </div>
      <div className="stack">
        {r.status === "募集中" && <DemoButton full label={r.approval === "先着順" ? "参加する(先着順)" : "参加を申請する(承認制)"} msg="デモ版のため、申請は送信されません" />}
        {r.status === "満員" && <DemoButton full label="キャンセル待ちに登録する" />}
        <div className="row"><DemoButton cls="btn ghost sm" label="☆ お気に入り" /><DemoButton cls="btn ghost sm" label="メッセージを送る" /><DemoButton cls="btn ghost sm" label="LINEで共有" /><DemoButton cls="btn ghost sm" label="この募集を複製" /></div>
        <Link href="/recruit">← 募集一覧へ</Link>
      </div>
    </>
  );
}
