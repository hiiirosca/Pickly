"use client";
import { useState } from "react";
import { threads, userById } from "@/lib/data";
import { Avatar } from "@/components/ui";
import { DemoButton } from "@/components/Toast";

export function Messages() {
  const [sel, setSel] = useState<string | null>(null);
  const t = threads.find((x) => x.id === sel);
  if (t) {
    const o = userById(t.with);
    return (
      <div className="stack">
        <button className="chip" style={{ width: "fit-content" }} onClick={() => setSel(null)}>← 一覧へ</button>
        <div className="row"><Avatar u={o} /><div><h3>{o.name}さん</h3><span className="sub">{t.title}</span></div></div>
        <div className="stack">{t.msgs.map((m, i) => <div key={i} className={"bubble" + (m.from === "me" ? " me" : "")}>{m.text}</div>)}</div>
        <div className="card"><textarea placeholder="メッセージを入力(デモ版では送信されません)" style={{ minHeight: 70 }} /><div style={{ marginTop: 8 }}><DemoButton label="送信" msg="デモ版のため、メッセージは送信されません" /></div></div>
      </div>
    );
  }
  return (
    <div className="stack">
      {threads.map((x) => {
        const o = userById(x.with);
        return (
          <button key={x.id} className="card link" style={{ textAlign: "left", font: "inherit", cursor: "pointer" }} onClick={() => setSel(x.id)}>
            <div className="row sp"><div className="row"><Avatar u={o} /><div><h3>{o.name}さん</h3><div className="sub">{x.title}</div></div></div>
              <div style={{ textAlign: "right" }}><div className="sub">{x.time}</div>{x.unread > 0 && <span className="chip warn">未読{x.unread}</span>}</div></div>
            <p className="sub" style={{ marginTop: 8, marginBottom: 0 }}>{x.last}</p>
          </button>
        );
      })}
    </div>
  );
}
