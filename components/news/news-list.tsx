import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { getNews } from "@/lib/news";
import { pickNewsText } from "@/lib/news/schema";
import type { AppLocale } from "@/i18n/routing";

/** Avtopost lentasidagi yangiliklar; manba ulanmagan bo'lsa TO'LDIRING chiqadi. */
export async function NewsList({
  locale,
  limit,
}: {
  locale: AppLocale;
  limit?: number;
}) {
  const t = await getTranslations({ locale, namespace: "news" });
  const { items, failed } = await getNews();
  const visible = items.slice(0, limit);

  if (visible.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-border bg-card px-5 py-[18px] text-[17px] font-semibold text-muted-foreground backdrop-blur-[10px]">
        {failed ? t("unavailable") : t("sourceFill")}
      </p>
    );
  }

  const dateFormat = new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeZone: "Asia/Tashkent",
  });

  return (
    <ul className="grid gap-4 nav:grid-cols-2">
      {visible.map((item) => {
        const title = item.title && pickNewsText(item.title, locale);
        return (
          <li key={item.id}>
            <article className="flex h-full flex-col gap-3 rounded-2xl border border-border bg-card px-5 py-[18px] backdrop-blur-[10px]">
              <p className="text-[13px] font-semibold text-primary">
                <time dateTime={item.publishedAt}>
                  {dateFormat.format(new Date(item.publishedAt))}
                </time>
                {item.platform && (
                  <span className="ml-2 font-normal text-muted-foreground">
                    {item.platform}
                  </span>
                )}
              </p>
              {title && (
                <h3 className="text-[19px] font-semibold leading-snug">
                  {title}
                </h3>
              )}
              <p className="line-clamp-6 whitespace-pre-line text-[15px] leading-relaxed text-muted-foreground">
                {pickNewsText(item.text, locale)}
              </p>
              {item.url && (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                >
                  {t("readOriginal")}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </article>
          </li>
        );
      })}
    </ul>
  );
}
