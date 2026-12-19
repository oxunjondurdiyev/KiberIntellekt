import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { getMedia } from "@/lib/content/media";
import type { AppLocale } from "@/i18n/routing";

const PLACEHOLDER_TYPES = ["article", "video", "article"] as const;

/** Video va maqolalar ro'yxati; bo'sh bo'lsa TO'LDIRING qatorlari chiqadi. */
export async function MediaList({
  locale,
  limit,
}: {
  locale: AppLocale;
  limit?: number;
}) {
  const t = await getTranslations({ locale, namespace: "media" });
  const items = getMedia().items.slice(0, limit);

  if (items.length === 0) {
    return (
      <ul className="flex flex-col gap-3">
        {PLACEHOLDER_TYPES.map((type, index) => (
          <li
            key={index}
            className="flex items-center justify-between gap-4 rounded-2xl border border-dashed border-border bg-card px-5 py-[18px] backdrop-blur-[10px]"
          >
            <span className="flex flex-col gap-1">
              <span className="text-[13px] font-semibold text-primary">
                {t(`types.${type}`)}
              </span>
              <span className="text-[17px] font-semibold leading-snug text-muted-foreground">
                {t("itemFill")}
              </span>
            </span>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li key={item.url}>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="card-hover flex items-center justify-between gap-4 rounded-2xl border border-border bg-card px-5 py-[18px] text-foreground"
          >
            <span className="flex flex-col gap-1">
              <span className="text-[13px] font-semibold text-primary">
                {t(`types.${item.type}`)}
                {item.publishedAt && (
                  <time
                    dateTime={item.publishedAt}
                    className="ml-2 font-normal text-muted-foreground"
                  >
                    {new Intl.DateTimeFormat(locale, {
                      dateStyle: "medium",
                    }).format(new Date(item.publishedAt))}
                  </time>
                )}
              </span>
              <span className="text-[17px] font-semibold leading-snug">
                {item.title[locale]}
              </span>
            </span>
            <ArrowUpRight
              size={20}
              aria-hidden="true"
              className="shrink-0 text-muted-foreground"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
