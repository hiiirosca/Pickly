"use client";
import { useState } from "react";
import { CATEGORIES, LEVELS, courts } from "@/lib/data";
import { DemoButton } from "@/components/Toast";

export function PostForm() {
  const [mode, setMode] = useState("イベント型");
  return (
    <form className="card" onSubmit={(e) => e.preventDefault()}>
      <label>募集のタイプ</label>
      <div className="row">
        {["イベント型", "仲間探し型"].map((m) => <button type="button" key={m} className={"chip" + (mode === m ? " on" : "")} onClick={() => setMode(m)}>{m}</button>)}
      </div>
      <p className="sub">{mode === "イベント型" ? "日時・場所を決めて、参加者を募集します。" : "日時・場所は決めずに、継続して遊べる仲間を探します。"}</p>
      <label>募集タイトル</label><input placeholder="例:日曜朝のゆるっと練習会" />
      <label>カテゴリー</label><select>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
      {mode === "イベント型" && <>
        <label>開催日</label><input type="date" />
        <label>時間</label><input placeholder="例:9:30〜11:30" />
        <label>開催場所(施設を選択)</label>
        <select>{courts.map((c) => <option key={c.id}>{c.name}</option>)}<option>自由入力</option></select>
        <label>コート確保状況</label><select><option>予約済み</option><option>予定</option><option>未定</option></select>
      </>}
      {mode === "仲間探し型" && <><label>希望の曜日・時間帯・エリア</label><input placeholder="例:毎週土曜の午前、名古屋市中区周辺" /></>}
      <label>募集人数</label><input type="number" min={2} defaultValue={6} />
      <label>対象レベル</label><select>{LEVELS.map((l) => <option key={l}>{l}</option>)}</select>
      <label>プレイ形式</label><select><option>ダブルス</option><option>シングルス</option><option>練習</option><option>ゲーム形式</option></select>
      <label>参加費</label><input placeholder="例:500円(会場費)" />
      <label>道具の貸出</label><select><option>あり</option><option>なし</option></select>
      <label>参加方式</label><select><option>先着順</option><option>主催者承認制</option></select>
      <label>募集締切</label><input type="date" />
      <label>募集の詳細・注意事項</label><textarea placeholder="参加費・キャンセル条件も書いておくと安心です" />
      <div style={{ marginTop: 16 }}><DemoButton full label="この内容で投稿する" msg="デモ版のため、投稿は保存されません" /></div>
    </form>
  );
}
