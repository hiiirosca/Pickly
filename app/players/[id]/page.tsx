import Link from "next/link";
import { notFound } from "next/navigation";
import { users, recruits, LEVEL_DESC } from "@/lib/data";
import { Avatar, Lv, PageHead, RecruitCard } from "@/components/ui";
import { DemoButton } from "@/components/Toast";

export function generateStaticParams() { return users.map((u) => ({ id: u.id })); }
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const u = users.find((x) => x.id === id);
  if (!u) notFound();
  const hosted = recruits.filter((r) => r.host === u.id);
  return (
    <>
      <div className="row" style={{ margin: "8px 0 16px" }}><Avatar u={u} lg /><div><h1>{u.name}さん</h1><span className="sub">{u.area} ・ {u.age}</span></div></div>
      <div className="row" style={{ marginBottom: 12 }}><Lv n={u.level} />{u.styles.map((s) => <span key={s} className="chip gray">{s}</span>)}</div>
      <div className="card" style={{ marginBottom: 12 }}><h2>自己紹介</h2><p>{u.bio}</p></div>
      <div className="card" style={{ marginBottom: 12 }}>
        <dl>
          <dt>競技レベル</dt><dd>{["未経験", "初心者", "初級者", "中級者", "上級者"][u.level]}<div className="sub">{LEVEL_DESC[u.level]}(自己申告)</div></dd>
          <dt>ピックルボール歴</dt><dd>{u.history}</dd><dt>他のスポーツ</dt><dd>{u.other}</dd><dt>活動できる日時</dt><dd>{u.days}</dd>
          <dt>参加履歴</dt><dd>{u.joined}回</dd><dt>主催履歴</dt><dd>{u.hosted}回</dd>
        </dl>
      </div>
      <div className="row" style={{ marginBottom: 16 }}><DemoButton label="フォローする" msg="デモ版のため、フォローは保存されません" /><DemoButton cls="btn ghost" label="メッセージ" /><DemoButton cls="btn ghost" label="ブロック" msg="デモ版のため、ブロックは行われません" /></div>
      {hosted.length > 0 && <><h2>主催している募集</h2><div className="grid2">{hosted.slice(0, 4).map((r) => <RecruitCard key={r.id} r={r} />)}</div></>}
      <p style={{ marginTop: 16 }}><Link href="/players">← プレイヤー一覧へ</Link></p>
    </>
  );
}
