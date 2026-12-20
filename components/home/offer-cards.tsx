import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { offers } from "./offers";

/**
 * Uchta taklif kartasi: Avtopost o'rnatish, AI agentlar, o'qishlar.
 * Har biri bosh sahifadagi batafsil bo'limga olib boradi.
 */
export async function OfferCards({ locale }: { locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: "home" });

  return (
    <ul className="grid gap-4 hero:grid-cols-3">
      {offers.map(({ key, anchor, Icon }, index) => (
        <li key={key}>
          <Link
            href={`/#${anchor}`}
            className="card-hover group flex h-full flex-col gap-4 rounded-3xl border border-border bg-card p-6 sm:p-7"
          >
            <span className="flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-glow text-primary">
                <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span
                aria-hidden="true"
                className="font-display text-sm font-semibold tabular-nums text-muted-foreground"
              >
                0{index + 1}
              </span>
            </span>
            <span className="text-[13px] font-semibold uppercase tracking-[0.08em] text-primary">
              {t(`offers.items.${key}.tag`)}
            </span>
            <strong className="font-display text-[22px] font-bold leading-tight tracking-tight text-foreground">
              {t(`offers.items.${key}.title`)}
            </strong>
            <span className="flex-1 text-[15px] text-muted-foreground">
              {t(`offers.items.${key}.short`)}
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
              {t("offers.more")}
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
              />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
