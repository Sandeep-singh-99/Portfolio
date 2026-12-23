"use client";

import React, { useMemo } from "react";
import { ISkill } from "../../../models/skill.model";
import {
  SKILL_CATEGORY_TITLES,
  SKILL_CATEGORY_VALUES,
} from "@/lib/skill-categories";

export default function SkillGrid({ skills }: { skills: ISkill[] }) {
  // Group skills by category
  const grouped = useMemo(() => {
    return skills.reduce(
      (acc, s) => {
        const cat = (s.skillCategory || "other").toLowerCase().trim();
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(s);
        return acc;
      },
      {} as Record<string, ISkill[]>
    );
  }, [skills]);

  // Order categories
  const categories = useMemo(() => {
    return Object.keys(grouped).sort((a, b) => {
      const ia = SKILL_CATEGORY_VALUES.indexOf(a);
      const ib = SKILL_CATEGORY_VALUES.indexOf(b);
      return ia === -1 && ib === -1
        ? a.localeCompare(b)
        : ia === -1
          ? 1
          : ib === -1
            ? -1
            : ia - ib;
    });
  }, [grouped]);

  return (
    <div className="space-y-6">
      {categories.map((category) => {
        const categorySkills = grouped[category] || [];
        if (categorySkills.length === 0) return null;

        const title =
          SKILL_CATEGORY_TITLES[category] ||
          category.charAt(0).toUpperCase() + category.slice(1);

        return (
          <div
            key={category}
            className="space-y-2.5"
          >
            {/* Category Subtitle */}
            <h3 className="text-xs font-semibold tracking-wider uppercase text-zinc-500 dark:text-zinc-400">
              {title}
            </h3>

            {/* Clean, Modern Pill Badges */}
            <div className="flex flex-wrap gap-2">
              {categorySkills.map((skill) => (
                <div
                  key={skill._id || skill.skillName}
                  className="
                    group inline-flex items-center gap-2 px-3 py-1.5 rounded-lg
                    border border-zinc-200 dark:border-zinc-800
                    bg-zinc-50/80 dark:bg-zinc-900/60
                    hover:border-zinc-400 dark:hover:border-zinc-700
                    hover:bg-white dark:hover:bg-zinc-850
                    transition-all duration-200 cursor-default select-none
                  "
                >
                  <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors">
                    {skill.skillName}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
