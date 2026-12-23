import React from "react";
import type { Metadata } from "next";
import { ConnectDB } from "../../../../lib/db";
import Skill, { ISkill } from "../../../../models/skill.model";
import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Skills | Sandeep Singh",
  description:
    "Explore the technical stack, tools, languages, and frameworks used by Sandeep Singh.",
};

const SkillGrid = dynamic(() => import("@/components/home/SkillGrid"), {
  loading: () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800/90 bg-white dark:bg-[#161618] p-4 space-y-3"
        >
          <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800/80">
            <div className="flex items-center gap-2.5">
              <Skeleton className="size-8 rounded-lg" />
              <Skeleton className="h-4 w-28 rounded-md" />
            </div>
            <Skeleton className="h-5 w-6 rounded-full" />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[...Array(4)].map((_, j) => (
              <Skeleton key={j} className="h-7 w-16 rounded-lg" />
            ))}
          </div>
        </div>
      ))}
    </div>
  ),
});

async function fetchSkills(): Promise<ISkill[]> {
  await ConnectDB();
  const skills = await Skill.find().sort({ priority: 1 }).lean<ISkill[]>();
  return skills.map((skill) => ({
    ...skill,
    _id: skill._id?.toString(),
  }));
}

export const revalidate = 3600;

export default async function SkillPage() {
  const skills = await fetchSkills();

  return (
    <section aria-labelledby="skills-heading">
      <div className="flex items-end justify-between mb-4">
        <div className="flex flex-col">
          <p className="text-sm text-gray-700 dark:text-gray-400">Featured</p>
          <h2
            id="skills-heading"
            className="text-xl md:text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
          >
            Skills
          </h2>
        </div>
        {skills.length > 0 && (
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 tabular-nums">
            {skills.length} {skills.length === 1 ? "skill" : "skills"}
          </span>
        )}
      </div>

      <SkillGrid skills={skills} />
    </section>
  );
}
