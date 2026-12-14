import Link from "next/link";
import { recruits, courts, events, users } from "@/lib/data";
import { RecruitCard, EventCard } from "@/components/ui";

export default function Home() {
  const open = recruits.filter((r) => r.status === "募集中");
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="hero-lead">ピックルボールを、もっと身近に。</p>
          <h1>仲間が見つかる。<br />場所が見つかる。<br />楽しみが広がる。</h1>
          <p className="hero-sub">名古屋および近郊の人・施設・イベントをつなぎます。</p>
          <div className="row" style={{ marginTop: 10 }}>
            <Link href="/recruit" className="btn sm w">仲間を探す</Link>
            <Link href="/courts" className="btn sm w">コートを探す</Link>
          </div>
        </div>
        <div className="hero-pic" role="img" aria-label="体育館のコートに置かれたピックルボールのパドルと黄緑色のボール" />
      </section>

      <section className="grid2" style={{ marginBottom: 24 }}>
        {[["🤝", "仲間募集", `${open.length}件募集中`, "/recruit"], ["📍", "コート検索", `${courts.length}施設`, "/courts"], ["👤", "プレイヤー", `${users.length}人`, "/players"], ["📅", "大会・イベント", `${events.filter((e) => e.status === "受付中").length}件受付中`, "/events"]].map(([i, t, s, h]) => (
          <Link key={h} href={h} className="card link"><div className="row"><span style={{ fontSize: 28 }}>{i}</span><div><h3>{t}</h3><span className="sub">{s}</span></div></div></Link>
        ))}
      </section>

      <section style={{ marginBottom: 24 }}>
        <div className="row sp"><h2>新着の募集</h2><Link href="/recruit">一覧を見る</Link></div>
        <div className="grid2">{open.slice(0, 4).map((r) => <RecruitCard key={r.id} r={r} />)}</div>
      </section>

      <section style={{ marginBottom: 24 }}>
        <div className="row sp"><h2>近日のイベント</h2><Link href="/events">一覧を見る</Link></div>
        <div className="grid2">{events.filter((e) => e.status === "受付中").sort((a, b) => a.date.localeCompare(b.date)).slice(0, 2).map((e) => <EventCard key={e.id} e={e} />)}</div>
      </section>

      <section className="card" style={{ background: "var(--blue-l)", borderColor: "var(--blue-m)" }}>
        <h2>はじめてでも大丈夫</h2>
        <p>「初心者歓迎」の募集や体験会、道具を貸し出している施設をまとめて探せます。</p>
        <Link href="/recruit?c=初心者歓迎" className="btn sm">初心者向けの募集を見る</Link>
      </section>
    </>
  );
}
