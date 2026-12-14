import { PageHead } from "@/components/ui";
import { ThemeSwitch } from "@/components/ThemeSwitch";

export default function Page() {
  return (
    <>
      <PageHead title="設定" />
      <div className="card" style={{ maxWidth: 560 }}>
        <h2>画面の表示</h2>
        <p className="sub">画面全体の明るさを切り替えます。この端末のブラウザに保存されます。</p>
        <ThemeSwitch />
      </div>
    </>
  );
}
