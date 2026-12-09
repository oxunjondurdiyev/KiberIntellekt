import { Clock } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { FillMark } from "@/components/shared/fill-mark";
import type { Course } from "@/lib/content/schemas";
import type { AppLocale } from "@/i18n/routing";

export function CourseCard({
  course,
  locale,
}: {
  course: Course;
  locale: AppLocale;
}) {
  const t = useTranslations("courses");
  const tCommon = useTranslations("common");

  return (
    <Link
      href={`/courses/${course.slug}`}
      className="card-hover group flex h-full min-h-[280px] flex-col gap-4 rounded-2xl border border-border bg-card p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 text-[13px] font-semibold">
        <span className="text-primary">
          {t(`categories.${course.category}`)}
        </span>
        <span className="rounded-full border border-border px-2.5 py-1 text-muted-foreground">
          {t(`statuses.${course.status}`)}
        </span>
      </div>
      <h3 className="font-display text-[23px] font-bold leading-tight tracking-tight text-foreground">
        {course.name[locale]}
      </h3>
      <p className="line-clamp-4 flex-1 text-[15px] text-muted-foreground">
        {course.description[locale]}
      </p>
      {course.draft && (
        <FillMark className="self-start">{tCommon("sample")}</FillMark>
      )}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-border pt-3.5 text-sm">
        <span className="inline-flex items-center gap-1.5 text-muted-foreground">
          {t(`levels.${course.level}`)}
          <span aria-hidden="true">·</span>
          <Clock size={14} aria-hidden="true" />
          {course.durationHours} {t("hoursSuffix")}
        </span>
        {course.price ? (
          <span className="font-semibold text-foreground">
            {course.price[locale]}
          </span>
        ) : (
          <FillMark>
            {tCommon("priceLabel")}: {tCommon("fill")}
          </FillMark>
        )}
      </div>
    </Link>
  );
}
