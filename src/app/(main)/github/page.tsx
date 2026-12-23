import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";

const GithubActivity = dynamic(() => import("@/components/home/GithubActivity"), {
  loading: () => (
    <div className="space-y-4 w-full">
      <div className="space-y-1.5">
        <Skeleton className="h-4 w-16 rounded-md" />
        <Skeleton className="h-7 w-40 rounded-md" />
      </div>
      <div className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800/90 bg-white dark:bg-[#161618] p-4 shadow-sm w-full h-[178px]">
        <Skeleton className="h-full w-full rounded-lg" />
      </div>
    </div>
  ),
});

export default function GithubPage() {
  return (
    <section aria-label="GitHub Activity">
      <GithubActivity username="Sandeep-singh-99" />
    </section>
  );
}
