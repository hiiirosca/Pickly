import Link from "next/link";
import { notFound } from "next/navigation";
import { courts, recruits } from "@/lib/data";
import { PageHead, RecruitCard } from "@/components/ui";
import { DemoButton } from "@/components/Toast";

export function generateStaticParams() { return courts.map((c) => ({ id: c.id })); }
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const c = courts.find((x) => x.id === id);
  if (!c) notFound();
  const related = recruits.filter((r) => r.courtId === c.id && r.status === "募集中");
  return (
    <>
      <div className="row"><span className="chip">{c.kind}</span><span className="chip gray">{c.type}</span></div>
      <PageHead title={c.name} sub={c.area} />
      <div className="card" style={{ marginBottom: 12, background: "var(--blue-l)", borderColor: "var(--blue-m)" }}>
        <h3>予約方法:{c.reserve}</h3>
        <p className="sub">Picklyでは直接の予約は行いません。施設の指定する方法でご予約ください(デモ版では遷移しません)。</p>
        <DemoButton label={`${c.reserve}へ進む`} msg="デモ版のため、外部サイトへは移動しません" />
      </div>
      <div className="card" style={{ marginBottom: 12 }}>
        <dl>
          <dt>住所</dt><dd>{c.address}</dd><dt>アクセス</dt><dd>{c.station}</dd><dt>駐車場</dt><dd>{c.parking}</dd>
          <dt>コート</dt><dd>{c.courts}面 ・ {c.floor}</dd><dt>営業時間</dt><dd>{c.hours}</dd><dt>定休日</dt><dd>{c.closed}</dd>
          <dt>利用料金</dt><dd>{c.price}</dd><dt>設備</dt><dd>{c.facilities.join("・")}</dd><dt>道具</dt><dd>{c.rental}</dd>
          <dt>利用条件</dt><dd>{c.terms}</dd><dt>最終確認日</dt><dd>{c.checked}</dd>
        </dl>
        <p className="sub" style={{ marginTop: 8 }}>情報が古い・違う場合は修正をご依頼ください。</p>
        <div className="row"><DemoButton cls="btn ghost sm" label="☆ お気に入り" /><DemoButton cls="btn ghost sm" label="情報の修正を依頼" /></div>
      </div>
      <div style={{ marginBottom: 12 }}><div className="row sp"><h2>この施設の募集</h2><Link href="/recruit/new" className="btn sm">この施設で募集する</Link></div>
        {related.length ? <div className="grid2">{related.map((r) => <RecruitCard key={r.id} r={r} />)}</div> : <div className="card sub">現在、この施設の募集はありません。</div>}
      </div>
      <Link href="/courts">← コート一覧へ</Link>
    </>
  );
}
