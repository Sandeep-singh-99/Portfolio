"use client";

import React, { useMemo } from "react";
import {
  Code2,
  Database,
  Layers,
  Layout,
  Server,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { ISkill } from "../../../models/skill.model";
import {
  SKILL_CATEGORY_TITLES,
  SKILL_CATEGORY_VALUES,
} from "@/lib/skill-categories";

const CATEGORY_META: Record<
  string,
  { icon: LucideIcon; iconClass: string; hoverBorder: string }
> = {
  languages: {
    icon: Code2,
    iconClass:
      "text-sky-600 dark:text-sky-400 bg-sky-500/10 border-sky-500/20",
    hoverBorder: "hover:border-sky-500/30 dark:hover:border-sky-400/30",
  },
  frontend: {
    icon: Layout,
    iconClass:
      "text-violet-600 dark:text-violet-400 bg-violet-500/10 border-violet-500/20",
    hoverBorder: "hover:border-violet-500/30 dark:hover:border-violet-400/30",
  },
  "backend-apis": {
    icon: Server,
    iconClass:
      "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    hoverBorder:
      "hover:border-emerald-500/30 dark:hover:border-emerald-400/30",
  },
  "database-caching": {
    icon: Database,
    iconClass:
      "text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20",
    hoverBorder: "hover:border-amber-500/30 dark:hover:border-amber-400/30",
  },
  "ai-llm": {
    icon: Sparkles,
    iconClass:
      "text-rose-600 dark:text-rose-400 bg-rose-500/10 border-rose-500/20",
    hoverBorder: "hover:border-rose-500/30 dark:hover:border-rose-400/30",
  },
  "tools-desktop-devops": {
    icon: Wrench,
    iconClass:
      "text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
    hoverBorder: "hover:border-cyan-500/30 dark:hover:border-cyan-400/30",
  },
};

const DEFAULT_META = {
  icon: Layers,
  iconClass:
    "text-zinc-600 dark:text-zinc-400 bg-zinc-500/10 border-zinc-500/20",
  hoverBorder: "hover:border-zinc-300 dark:hover:border-zinc-700",
};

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

  if (categories.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-[#161618]/50 px-6 py-10 text-center">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          No skills added yet.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {categories.map((category) => {
        const categorySkills = grouped[category] || [];
        if (categorySkills.length === 0) return null;

        const title =
          SKILL_CATEGORY_TITLES[category] ||
          category.charAt(0).toUpperCase() + category.slice(1);
        const { icon: Icon, iconClass, hoverBorder } =
          CATEGORY_META[category] || DEFAULT_META;

        return (
          <article
            key={category}
            className={`
              group relative flex flex-col h-full rounded-2xl p-4
              border border-zinc-200/90 dark:border-zinc-800/90
              bg-white dark:bg-[#161618]
              ${hoverBorder}
              shadow-sm hover:shadow-lg dark:hover:shadow-2xl dark:hover:shadow-black/50
              hover:-translate-y-0.5
              transition-all duration-300
            `}
          >
            {/* Card Header */}
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-zinc-100 dark:border-zinc-800/80">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className={`inline-flex items-center justify-center size-8 shrink-0 rounded-lg border transition-transform duration-300 group-hover:scale-105 ${iconClass}`}
                  aria-hidden="true"
                >
                  <Icon className="size-4" />
                </span>
                <h3 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 truncate">
                  {title}
                </h3>
              </div>

              <span className="shrink-0 inline-flex items-center justify-center min-w-6 h-5 px-1.5 rounded-full text-[11px] font-medium tabular-nums bg-zinc-100 dark:bg-zinc-800/80 text-zinc-500 dark:text-zinc-400 border border-zinc-200/70 dark:border-zinc-700/50">
                {categorySkills.length}
              </span>
            </div>

            {/* Skill Pills */}
            <div className="flex flex-wrap gap-1.5 pt-3.5">
              {categorySkills.map((skill) => (
                <span
                  key={skill._id || skill.skillName}
                  className="
                    inline-flex items-center px-2.5 py-1 rounded-lg
                    border border-zinc-200/80 dark:border-zinc-700/60
                    bg-zinc-50 dark:bg-zinc-800/60
                    text-xs font-medium text-zinc-700 dark:text-zinc-200
                    hover:border-zinc-300 dark:hover:border-zinc-600
                    hover:bg-zinc-100 dark:hover:bg-zinc-800
                    hover:text-zinc-950 dark:hover:text-white
                    transition-colors duration-200 cursor-default select-none
                  "
                >
                  {skill.skillName}
                </span>
              ))}
            </div>
          </article>
        );
      })}
    </div>
  );
}
