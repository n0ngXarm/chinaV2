// ─────────────────────────────────────────────────────────
// DYNAMIC FEATURE TEMPLATE — copy this folder, rename [Feature]
// Shows the complete 5-layer pattern required by WORKFLOW.md §11
// ─────────────────────────────────────────────────────────

// ── LAYER 1: types/project.ts ─────────────────────────────
export interface ProjectItem {
  id:          string;
  slug:        string;
  title:       string;
  description: string;
  tags:        string[];
  stars:       number;
  updatedAt:   string;
}

export interface ProjectFilter {
  tag?:   string;
  sort:   "asc" | "desc";
  page:   number;
  limit:  number;
}

export interface ProjectListResult {
  items:  ProjectItem[];
  total:  number;
  pages:  number;
  page:   number;
}

// ── LAYER 2: services/project.service.ts ──────────────────
// import { db } from "@/lib/db"
// import type { ProjectItem, ProjectFilter, ProjectListResult } from "@/types/project"

export async function getProjects(
  filter: ProjectFilter
): Promise<ProjectListResult> {
  // Replace with real DB query
  // const items = await db.project.findMany({ where: ..., skip: ..., take: filter.limit })
  return { items: [], total: 0, pages: 0, page: filter.page };
}

export async function getProjectBySlug(
  slug: string
): Promise<ProjectItem | null> {
  // return await db.project.findUnique({ where: { slug } })
  return null;
}

// ── LAYER 3: components/Projects/Projects.tsx ─────────────
// "use client"
// import { copy } from "@/lib/copy"
// import { Section, GridRow } from "@/components/ui"
// import type { ProjectItem, ProjectFilter, ProjectListResult } from "@/types/project"

interface ProjectsProps extends ProjectListResult {
  filter:         ProjectFilter;
  isLoading?:     boolean;
  onFilterChange: (f: Partial<ProjectFilter>) => void;
}

// Every state handled — loading, empty, error, data
// export function Projects({ items, total, filter, isLoading, onFilterChange }: ProjectsProps) {
//   if (isLoading) return <ProjectsSkeleton />
//   if (!items.length) return <EmptyState message={copy.projects.empty} />
//   return (
//     <Section eyebrow="THE PROJECTS" title={copy.projects.title} count={total}>
//       {items.map(item => (
//         // GridRow only accepts standard div props + children — compose the
//         // row content yourself (it is a layout primitive, not a data-bound one).
//         <GridRow key={item.id}>
//           <a href={`/projects/${item.slug}`} className="flex-1">{item.title}</a>
//           <span className="text-content-secondary">{item.stars}</span>
//           <span className="text-content-disabled">{item.updatedAt}</span>
//         </GridRow>
//       ))}
//     </Section>
//   )
// }

// ── LAYER 3b: components/Projects/ProjectsSkeleton.tsx ────
// export function ProjectsSkeleton({ rows = 8 }: { rows?: number }) {
//   return (
//     <div className="border-t border-base-border">
//       {Array.from({ length: rows }).map((_, i) => (
//         <div key={i} className="grid-row flex gap-lg">
//           <div className="h-3 w-32 bg-base-hover" />
//           <div className="h-3 flex-1 bg-base-hover" />
//           <div className="h-3 w-8 bg-base-hover" />
//         </div>
//       ))}
//     </div>
//   )
// }

// ── LAYER 4: components/Projects/Projects.query.ts ────────
// "use client"
// import { useQuery } from "@tanstack/react-query"
// import type { ProjectFilter } from "@/types/project"

// export function useProjects(filter: ProjectFilter) {
//   return useQuery({
//     queryKey: ["projects", filter],
//     queryFn:  () => fetch(`/api/projects?${new URLSearchParams(filter as any)}`).then(r => r.json()),
//   })
// }

// ── LAYER 5: app/projects/page.tsx ───────────────────────
// import { getProjects } from "@/services/project.service"
// import { Projects } from "@/components/Projects"

// export default async function ProjectsPage() {
//   const data = await getProjects({ sort: "desc", page: 1, limit: 20 })
//   return <Projects {...data} filter={{ sort: "desc", page: 1, limit: 20 }} onFilterChange={() => {}} />
// }

export {};  // make this a module
