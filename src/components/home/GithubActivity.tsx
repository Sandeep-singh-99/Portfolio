"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { ArrowUpRight, Github } from "lucide-react";

const ActivityCalendar = dynamic(
  () =>
    import("react-activity-calendar").then(
      (mod) => mod.ActivityCalendar
    ),
  {
    ssr: false,
  }
);

type ContributionLevel =
  | "NONE"
  | "FIRST_QUARTILE"
  | "SECOND_QUARTILE"
  | "THIRD_QUARTILE"
  | "FOURTH_QUARTILE";

type ApiContribution = {
  date: string;
  contributionCount: number;
  contributionLevel: ContributionLevel;
};

type CalendarContribution = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

const levelMap: Record<
  ContributionLevel,
  CalendarContribution["level"]
> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

const CALENDAR_THEME = {
  light: ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
  dark: ["#1e2127", "#0e4429", "#006d32", "#26a641", "#39d353"],
};

interface GithubActivityProps {
  username?: string;
}

export default function GithubActivity({
  username = "Sandeep-singh-99",
}: GithubActivityProps) {
  const { resolvedTheme } = useTheme();
  const scheme = resolvedTheme === "dark" ? "dark" : "light";
  const legendColors = CALENDAR_THEME[scheme];

  const [data, setData] = useState<CalendarContribution[] | null>(null);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(false);

        const res = await fetch("/api/github", {
          cache: "no-store",
        });

        const json = await res.json();

        if (!res.ok) {
          throw new Error(
            json?.error || "Failed to fetch GitHub activity"
          );
        }

        const flat: ApiContribution[] =
          json.weeks?.flatMap(
            (week: {
              contributionDays: ApiContribution[];
            }) => week.contributionDays
          ) ?? [];

        const formatted: CalendarContribution[] = flat.map(
          (item) => ({
            date: item.date,
            count: item.contributionCount,
            level: levelMap[item.contributionLevel],
          })
        );

        if (formatted.length === 0) {
          throw new Error("GitHub returned empty contribution data");
        }

        setData(formatted);
        setTotal(json.totalContributions ?? 0);
      } catch (error) {
        console.error("GitHub activity error:", error);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [username]);

  return (
    <section className="w-full space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div className="flex flex-col">
          <p className="text-sm text-gray-700 dark:text-gray-400">
            Featured
          </p>
          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            GitHub Activity
          </h2>
        </div>

        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="
            group inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full
            text-xs font-medium text-zinc-600 dark:text-zinc-400
            hover:text-zinc-900 dark:hover:text-zinc-100
            border border-zinc-200/80 dark:border-zinc-800
            bg-white/70 dark:bg-[#161618]/70
            hover:border-zinc-300 dark:hover:border-zinc-700
            transition-colors
          "
        >
          <Github className="size-3.5" />
          <span className="hidden sm:inline">@{username}</span>
          <ArrowUpRight className="size-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>

      {loading ? (
        <div className="h-[178px] w-full animate-pulse rounded-2xl border border-zinc-200/90 dark:border-zinc-800/90 bg-zinc-100/70 dark:bg-[#161618]" />
      ) : error || !data || data.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-[#161618]/50 px-6 py-10 text-center text-sm text-muted-foreground">
          Failed to load GitHub activity
        </div>
      ) : (
        <div className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800/90 bg-white dark:bg-[#161618] p-4 shadow-sm">
          {/* Calendar wrapper: fits all 53 weeks (Jan-Dec) cleanly inside max-w-3xl */}
          <div
            className="w-full overflow-x-auto pb-1 focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring rounded-lg"
            role="region"
            tabIndex={0}
            aria-label="GitHub contribution calendar"
          >
            <div className="mx-auto w-fit">
              <ActivityCalendar
                data={data}
                blockSize={10}
                blockMargin={2}
                blockRadius={2}
                fontSize={11}
                showTotalCount={false}
                showColorLegend={false}
                colorScheme={scheme}
                theme={CALENDAR_THEME}
              />
            </div>
          </div>

          {/* Card Footer: Total Count & Legend */}
          <div className="mt-3 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-600 dark:text-zinc-400">
            <div className="inline-flex items-center gap-2 tabular-nums">
              <span
                className="size-2 rounded-full bg-emerald-500"
                aria-hidden="true"
              />
              <span>
                <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                  {total.toLocaleString()}
                </span>{" "}
                contributions in the last year
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5 text-[11px]">
              <span>Less</span>
              <div className="flex items-center gap-1" aria-hidden="true">
                {legendColors.map((color, idx) => (
                  <span
                    key={idx}
                    className="size-2.5 rounded-[2px]"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              <span>More</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}