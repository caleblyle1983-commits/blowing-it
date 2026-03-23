import { MainFeed } from "@/components/MainFeed";
import stories from "@/../data/stories-seed.json";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0d1524] via-[#111827] to-[#0f172a] p-4 text-slate-100">
      <MainFeed stories={stories} />
    </main>
  );
}
