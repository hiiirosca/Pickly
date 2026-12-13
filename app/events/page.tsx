import Link from "next/link";
import { events } from "@/lib/data";
import { PageHead } from "@/components/ui";
import { EventList } from "@/components/EventList";
import { DemoButton } from "@/components/Toast";
export default function Page() {
  return (
    <>
      <PageHead title="大会・イベント" sub="各地の大会・体験会・交流会の情報をまとめています。申込は各主催者の申込先で行います。" />
      <div className="row" style={{ marginBottom: 12 }}><Link href="/events/calendar" className="btn ghost">📅 カレンダーで見る</Link><DemoButton label="イベントの掲載を申請" cls="btn ghost" msg="デモ版のため、申請は送信されません" /></div>
      <EventList items={events} />
    </>
  );
}
