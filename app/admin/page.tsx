import { users, recruits } from "@/lib/data";
import { PageHead } from "@/components/ui";
import { DemoButton } from "@/components/Toast";

const reports = [
  { id: "p1", target: "募集「年末おさめピックル」", reason: "競技と無関係な勧誘の疑い", status: "未対応" },
  { id: "p2", target: "ユーザー「コウタ」", reason: "無断キャンセル", status: "対応中" },
  { id: "p3", target: "メッセージ", reason: "不適切な表現", status: "対応済み" },
];
const pend = [
  { id: "a1", kind: "イベント掲載申請", name: "春のオープン大会(デモ)", from: "デモ主催者A" },
  { id: "a2", kind: "施設情報の修正依頼", name: "昭和アリーナ(デモ)", from: "ミサキ" },
  { id: "a3", kind: "イベント掲載申請", name: "初心者交流会(デモ)", from: "デモ主催者B" },
];
export default function Page() {
  return (
    <>
      <PageHead title="管理者画面(デモ)" sub="ユーザー・投稿・施設・イベント・通報を管理する画面のイメージです。操作は反映されません。" />
      <div className="grid3" style={{ marginBottom: 16 }}>
        {[["ユーザー数", users.length], ["募集数", recruits.length], ["未対応の通報", reports.filter((r) => r.status === "未対応").length]].map(([k, v]) => <div key={k as string} className="card"><span className="sub">{k}</span><h1>{v}</h1></div>)}
      </div>
      <h2>通報</h2>
      <div className="card tw" style={{ marginBottom: 16 }}><table><thead><tr><th>対象</th><th>理由</th><th>状況</th><th></th></tr></thead><tbody>
        {reports.map((r) => <tr key={r.id}><td>{r.target}</td><td>{r.reason}</td><td>{r.status}</td><td><DemoButton cls="btn ghost sm" label="対応" /></td></tr>)}
      </tbody></table></div>
      <h2>承認待ち</h2>
      <div className="card tw" style={{ marginBottom: 16 }}><table><thead><tr><th>種別</th><th>内容</th><th>申請者</th><th></th></tr></thead><tbody>
        {pend.map((r) => <tr key={r.id}><td>{r.kind}</td><td>{r.name}</td><td>{r.from}</td><td><DemoButton cls="btn ghost sm" label="承認" /></td></tr>)}
      </tbody></table></div>
      <h2>ユーザー一覧</h2>
      <div className="card tw"><table><thead><tr><th>名前</th><th>エリア</th><th>参加</th><th>主催</th></tr></thead><tbody>
        {users.map((u) => <tr key={u.id}><td>{u.name}</td><td>{u.area}</td><td>{u.joined}</td><td>{u.hosted}</td></tr>)}
      </tbody></table></div>
    </>
  );
}
