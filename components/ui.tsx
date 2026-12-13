import Link from "next/link";
import { LEVELS, User, Recruit, EventItem, userById, courtById, fmtDate } from "@/lib/data";

export const Avatar = ({ u, lg }: { u: User; lg?: boolean }) => <span className={"av" + (lg ? " lg" : "")}>{u.name.slice(0, 1)}</span>;
export const Lv = ({ n }: { n: number }) => <span className="chip">{LEVELS[n]}</span>;
export const lvRange = (r: [number, number]) => (r[0] === r[1] ? LEVELS[r[0]] : `${LEVELS[r[0]]}〜${LEVELS[r[1]]}`);
export const statusCls = (s: string) => (s === "募集中" || s === "受付中" ? "ok" : s === "満員" ? "warn" : "gray");

export function RecruitCard({ r }: { r: Recruit }) {
  const h = userById(r.host);
  return (
    <Link href={`/recruit/${r.id}`} className="card link">
      <div className="row" style={{ marginBottom: 8 }}>
        <span className={"chip " + statusCls(r.status)}>{r.status}</span>
        <span className="chip">{r.category}</span>
        <span className="chip gray">{r.mode}</span>
      </div>
      <h3>{r.title}</h3>
      <div className="meta">
        <span>📅 {fmtDate(r.date)} {r.time}</span>
        <span>📍 {r.place}</span>
        <span>👥 {r.joined}/{r.capacity}人 ・ {lvRange(r.level)} ・ {r.fee}</span>
      </div>
      <div className="row"><Avatar u={h} /><span className="sub">主催:{h.name}さん({h.area})</span></div>
    </Link>
  );
}
export function EventCard({ e }: { e: EventItem }) {
  return (
    <Link href={`/events/${e.id}`} className="card link">
      <div className="row" style={{ marginBottom: 8 }}>
        <span className={"chip " + statusCls(e.status)}>{e.status}</span>
        <span className="chip">{e.category}</span>
      </div>
      <h3>{e.name}</h3>
      <div className="meta">
        <span>📅 {fmtDate(e.date)} {e.time}</span>
        <span>📍 {e.place}</span>
        <span>💴 {e.fee} ・ 定員 {e.capacity}</span>
      </div>
    </Link>
  );
}
export function PlayerCard({ u }: { u: User }) {
  return (
    <Link href={`/players/${u.id}`} className="card link">
      <div className="row"><Avatar u={u} /><div><h3>{u.name}さん</h3><div className="sub">{u.area} ・ {u.age}</div></div></div>
      <div className="row" style={{ marginTop: 10 }}><Lv n={u.level} />{u.styles.map((s) => <span key={s} className="chip gray">{s}</span>)}</div>
      <p className="sub" style={{ marginTop: 8 }}>{u.bio}</p>
    </Link>
  );
}
export const CourtLink = ({ id, fallback }: { id?: string; fallback: string }) => {
  const c = courtById(id);
  return c ? <Link href={`/courts/${c.id}`}>{c.name}</Link> : <span>{fallback}</span>;
};
export const PageHead = ({ title, sub }: { title: string; sub?: string }) => (
  <div style={{ margin: "8px 0 16px" }}><h1>{title}</h1>{sub && <p className="sub">{sub}</p>}</div>
);
