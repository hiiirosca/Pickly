import Link from "next/link";
import { ME, recruits, courts, events, LEVEL_DESC } from "@/lib/data";
import { Avatar, Lv, PageHead, RecruitCard } from "@/components/ui";
import { DemoButton } from "@/components/Toast";

export default function Page() {
  const joined = recruits.filter((r) => ["r1", "r6", "r8"].includes(r.id));
  const favC = courts.filter((c) => ["c1", "c3"].includes(c.id));
  const favE = events.filter((e) => ["e2", "e3"].includes(e.id));
  return (
    <>
      <PageHead title="マイページ" sub="デモ用のユーザー(ミサキさん)でログイン中の表示です。" />
      <div className="card" style={{ marginBottom: 12 }}>
        <div className="row"><Avatar u={ME} lg /><div><h2 style={{ margin: 0 }}>{ME.name}さん</h2><span className="sub">{ME.area} ・ {ME.age}</span><div className="row" style={{ marginTop: 6 }}><Lv n={ME.level} /></div></div></div>
        <p className="sub" style={{ marginTop: 8 }}>{LEVEL_DESC[ME.level]}(自己申告)</p>
        <div className="row"><Link href={`/players/${ME.id}`} className="btn ghost sm">公開プロフィールを見る</Link><DemoButton cls="btn ghost sm" label="プロフィールを編集" /></div>
      </div>
      <div className="card" style={{ marginBottom: 12 }}>
        <h2>公開範囲の設定(デモ)</h2>
        <dl><dt>ニックネーム</dt><dd>公開</dd><dt>活動エリア</dt><dd>公開</dd><dt>競技レベル</dt><dd>公開</dd><dt>メールアドレス</dt><dd>非公開</dd><dt>生年月日</dt><dd>非公開</dd></dl>
      </div>
      <h2>参加予定の募集</h2>
      <div className="grid2" style={{ marginBottom: 20 }}>{joined.map((r) => <RecruitCard key={r.id} r={r} />)}</div>
      <h2>お気に入り</h2>
      <div className="grid2" style={{ marginBottom: 20 }}>
        {favC.map((c) => <Link key={c.id} href={`/courts/${c.id}`} className="card link"><span className="chip">コート</span><h3 style={{ marginTop: 6 }}>{c.name}</h3><span className="sub">{c.area}</span></Link>)}
        {favE.map((e) => <Link key={e.id} href={`/events/${e.id}`} className="card link"><span className="chip">イベント</span><h3 style={{ marginTop: 6 }}>{e.name}</h3><span className="sub">{e.date}</span></Link>)}
      </div>
      <div className="card" style={{ marginBottom: 12 }}><h2>活動履歴</h2><dl><dt>参加履歴</dt><dd>{ME.joined}回</dd><dt>主催履歴</dt><dd>{ME.hosted}回</dd></dl></div>
      <div className="row"><Link href="/settings" className="btn ghost">⚙️ 設定(表示モード)</Link><DemoButton cls="btn ghost" label="ログアウト" /><DemoButton cls="btn ghost" label="退会する" msg="デモ版のため、退会は行われません" /></div>
    </>
  );
}
