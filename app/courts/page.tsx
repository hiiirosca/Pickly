import { courts } from "@/lib/data";
import { PageHead } from "@/components/ui";
import { CourtList } from "@/components/CourtList";
export default function Page() {
  return (<><PageHead title="コートを探す" sub="予約は、各施設の公式予約先をご案内します。" /><CourtList items={courts} /></>);
}
