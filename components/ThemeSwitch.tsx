"use client";
import { useEffect, useState } from "react";

type Theme = "light" | "dark";
export function ThemeSwitch() {
  const [t, setT] = useState<Theme>("light");
  useEffect(() => { setT(document.documentElement.dataset.theme === "dark" ? "dark" : "light"); }, []);
  const apply = (v: Theme) => {
    setT(v);
    if (v === "dark") document.documentElement.dataset.theme = "dark"; else delete document.documentElement.dataset.theme;
    try { localStorage.setItem("pickly-theme", v); } catch {}
  };
  return (
    <div className="stack" role="radiogroup" aria-label="表示モード">
      <button type="button" role="radio" aria-checked={t === "light"} className={"opt" + (t === "light" ? " on" : "")} onClick={() => apply("light")}><i>☀️</i><span>通常モード{t === "light" && <span className="sub"> ・ 選択中</span>}</span></button>
      <button type="button" role="radio" aria-checked={t === "dark"} className={"opt" + (t === "dark" ? " on" : "")} onClick={() => apply("dark")}><i>🌙</i><span>ダークモード{t === "dark" && <span className="sub"> ・ 選択中</span>}</span></button>
    </div>
  );
}
