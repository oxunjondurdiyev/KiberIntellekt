"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing, localeLabels, type AppLocale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const shortLabels: Record<AppLocale, string> = {
  uz: "O'z",
  ru: "Рус",
  en: "Eng",
};

/** Til almashtirgich: uchta "pill" havola (O'z / Рус / Eng). */
export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("nav");
  const pathname = usePathname();

  return (
    <div
      role="group"
      aria-label={t("switchLanguage")}
      className={cn(
        "flex gap-0.5 rounded-full border border-border p-[3px]",
        className,
      )}
    >
      {routing.locales.map((loc) => {
        const active = loc === locale;
        return (
          <Link
            key={loc}
            href={pathname}
            locale={loc}
            lang={loc}
            hrefLang={loc}
            aria-label={localeLabels[loc]}
            aria-current={active ? "true" : undefined}
            scroll={false}
            className={cn(
              "flex min-h-11 min-w-11 items-center justify-center rounded-full border px-3 text-[13px] font-semibold transition-colors",
              active
                ? "border-border bg-card text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            {shortLabels[loc]}
          </Link>
        );
      })}
    </div>
  );
}
