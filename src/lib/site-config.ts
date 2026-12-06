export const siteConfig = {
  name: "Syllaplan",
  tagline: "Turn any syllabus into a calendar in seconds.",
  description:
    "Upload a syllabus PDF and Syllaplan finds your class schedule, exams, readings, and deadlines. Built for college, graduate, MBA, law, nursing, and PhD students.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.syllaplan.com").replace(/\/$/, ""),
};

/** Date the marketing content was last meaningfully revised (ISO). Used for sitemap + Article schema. */
export const CONTENT_UPDATED = "2026-12-06";
