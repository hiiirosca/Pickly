import Link from "next/link";
import { recruits } from "@/lib/data";
import { RecruitList } from "@/components/RecruitList";
import { PageHead } from "@/components/ui";

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const { c } = await searchParams;
  return (
    <>
      <PageHead title="仲間募集" sub="条件に合う募集を探して、参加申請できます。" />
      <div style={{ marginBottom: 12 }}><Link href="/recruit/new" className="btn">＋ 募集を投稿する</Link></div>
      <RecruitList items={recruits} initialCat={c ?? ""} />
    </>
  );
}
