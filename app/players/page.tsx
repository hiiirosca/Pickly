import { users } from "@/lib/data";
import { PageHead } from "@/components/ui";
import { PlayerList } from "@/components/PlayerList";
export default function Page() {
  return (<><PageHead title="プレイヤー" sub="エリア・レベル・目的で探せます(公開設定をしている方のみ表示されます)。" /><PlayerList items={users} /></>);
}
