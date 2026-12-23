export const SKILL_CATEGORIES = [
  { value: "languages", label: "Languages" },
  { value: "frontend", label: "Frontend" },
  { value: "backend-apis", label: "Backend & APIs" },
  { value: "database-caching", label: "Database & Caching" },
  { value: "ai-llm", label: "AI & LLM" },
  { value: "tools-desktop-devops", label: "Tools, Desktop & DevOps" },
] as const;

export type SkillCategory = (typeof SKILL_CATEGORIES)[number]["value"];

export const SKILL_CATEGORY_VALUES: string[] = SKILL_CATEGORIES.map(
  (category) => category.value
);

export const SKILL_CATEGORY_TITLES: Record<string, string> =
  Object.fromEntries(
    SKILL_CATEGORIES.map((category) => [category.value, category.label])
  );
