import { notifications } from "@/lib/data";
import { PageHead } from "@/components/ui";
export default function Page() {
  return (
    <>
      <PageHead title="通知" />
      <div className="stack">{notifications.map((n) => (
        <div key={n.id} className="card"><div className="row sp"><span className="chip">{n.kind}</span><span className="sub">{n.time}</span></div><p style={{ margin: "8px 0 0" }}>{n.text}</p></div>
      ))}</div>
    </>
  );
}
