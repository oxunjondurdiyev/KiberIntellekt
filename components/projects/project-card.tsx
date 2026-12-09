import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { FillMark } from "@/components/shared/fill-mark";
import { CoverImage } from "@/components/shared/cover-image";
import type { Project } from "@/lib/content/schemas";
import type { AppLocale } from "@/i18n/routing";

export function ProjectCard({
  project,
  locale,
  categoryLabel,
  viewDetailsLabel,
}: {
  project: Project;
  locale: AppLocale;
  categoryLabel: string;
  viewDetailsLabel: string;
}) {
  const tCommon = useTranslations("common");

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="card-hover group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card"
    >
      <CoverImage
        src={project.coverImage}
        alt={project.title[locale]}
        className="aspect-video w-full border-b border-border"
      />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[13px] font-semibold text-primary">
            {categoryLabel}
          </span>
          {project.draft && <FillMark>{tCommon("sample")}</FillMark>}
        </div>
        <h3 className="mt-2 font-display text-xl font-bold leading-snug tracking-tight text-foreground">
          {project.title[locale]}
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm text-muted-foreground">
          {project.shortDescription[locale]}
        </p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
          {viewDetailsLabel}
          <ArrowUpRight
            size={14}
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </div>
    </Link>
  );
}
