import { projects } from "../data";

/** True numbers for visitors, counted from the project list, so they follow every change in data.ts. */
export const PROJECT_NUMBERS = {
  projects: projects.length,
  live: projects.filter(({ deployed_url }) => deployed_url).length,
  code: projects.filter(({ github_url }) => github_url).length,
  nextjs: projects.filter(({ category }) => category.includes("Next")).length,
};
