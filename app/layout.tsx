import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pickly | 名古屋のピックルボール 仲間・コート・イベント",
  description: "ピックルボールを、もっと身近に。名古屋および近郊の人・施設・イベントをつなぐWebアプリ(デモ版)",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#1d5fd6" };

const nav = [["/", "ホーム"], ["/recruit", "仲間募集"], ["/courts", "コート"], ["/players", "プレイヤー"], ["/events", "イベント"], ["/messages", "メッセージ"], ["/notifications", "通知"], ["/mypage", "マイページ"]];
const bnav = [["/", "🏠", "ホーム"], ["/recruit", "🤝", "募集"], ["/courts", "📍", "コート"], ["/events", "📅", "イベント"], ["/mypage", "👤", "マイページ"]];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('pickly-theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}" }} />
      </head>
      <body>
        <div className="demo">デモ版:掲載内容(施設・ユーザー・募集・イベント)はすべて架空です</div>
        <header className="top">
          <div className="top-in">
            <Link href="/" aria-label="Pickly ホーム"><img className="logo-l" src="/logo.svg" alt="Pickly" /><img className="logo-d" src="/logo-dark.svg" alt="" aria-hidden="true" /></Link>
            <nav className="nav" aria-label="メインメニュー">{nav.map(([h, l]) => <Link key={h} href={h}>{l}</Link>)}</nav>
            <Link href="/settings" className="gear" aria-label="設定">⚙️</Link>
          </div>
        </header>
        <main className="wrap">{children}</main>
        <footer>
          <p>© Pickly(デモ) ・ <Link href="/admin">管理者画面(デモ)</Link></p>
          <p>利用規約・プライバシーポリシー・お問い合わせは、正式版で整備します。</p>
        </footer>
        <nav className="bnav" aria-label="下部メニュー">
          {bnav.map(([h, i, l]) => <Link key={h} href={h}><b>{i}</b>{l}</Link>)}
        </nav>
      </body>
    </html>
  );
}
