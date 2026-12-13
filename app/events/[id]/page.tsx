import Link from "next/link";
import { notFound } from "next/navigation";
import { events, fmtDate, recruits } from "@/lib/data";
import { PageHead, statusCls, RecruitCard } from "@/components/ui";
import { DemoButton } from "@/components/Toast";

export function generateStaticParams() { return events.map((e) => ({ id: e.id })); }
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const e = events.find((x) => x.id === id);
  if (!e) notFound();
  const partner = recruits.filter((r) => r.category === "大会パートナー募集" && r.status === "募集中");
  return (
    <>
      <div className="row"><span className={"chip " + statusCls(e.status)}>{e.status}</span><span className="chip">{e.category}</span></div>
      <PageHead title={e.name} />
      <div className="card" style={{ marginBottom: 12 }}>
        <dl>
          <dt>開催日時</dt><dd>{fmtDate(e.date)} {e.time}</dd><dt>開催場所</dt><dd>{e.place}<div className="sub">{e.address}</div></dd>
          <dt>主催者</dt><dd>{e.organizer}</dd><dt>対象</dt><dd>{e.target}</dd><dt>参加費</dt><dd>{e.fee}</dd>
          <dt>定員</dt><dd>{e.capacity}</dd><dt>申込締切</dt><dd>{e.deadline}</dd><dt>申込方法</dt><dd>{e.apply}</dd>
        </dl>
      </div>
      <div className="card" style={{ marginBottom: 12 }}><h2>イベントの内容</h2><p>{e.detail}</p></div>
      <div className="stack" style={{ marginBottom: 16 }}>
        {e.status === "受付中" && <DemoButton full label="公式の申込先へ進む" msg="デモ版のため、外部サイトへは移動しません" />}
        <div className="row"><DemoButton cls="btn ghost sm" label="☆ お気に入り" /><DemoButton cls="btn ghost sm" label="SNSで共有" /></div>
      </div>
      {e.category === "大会" && e.status === "受付中" && partner.length > 0 && <><h2>この大会に向けたパートナー募集</h2><div className="grid2">{partner.map((r) => <RecruitCard key={r.id} r={r} />)}</div></>}
      <p style={{ marginTop: 16 }}><Link href="/events">← イベント一覧へ</Link></p>
    </>
  );
}
