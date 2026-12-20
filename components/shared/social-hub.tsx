import {
  SiTelegram,
  SiYoutube,
  SiInstagram,
  SiFacebook,
} from "@icons-pack/react-simple-icons";
import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { getSocialLinks } from "@/lib/content/social-links";
import { FillMark } from "@/components/shared/fill-mark";
import type { AppLocale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

// `core: true` — havolasi bo'lmasa ham "TO'LDIRING" belgisi bilan ko'rinadi;
// qolganlari faqat content/social-links.json da havolasi bo'lsa chiqadi.
const platforms = [
  { key: "telegram", Icon: SiTelegram, label: "Telegram", core: true },
  { key: "instagram", Icon: SiInstagram, label: "Instagram", core: true },
  { key: "youtube", Icon: SiYoutube, label: "YouTube", core: true },
  { key: "facebook", Icon: SiFacebook, label: "Facebook", core: false },
] as const;

/** Havoladan foydalanuvchi nomini ajratadi: https://t.me/nom → @nom */
function handleOf(href: string): string | null {
  try {
    const name = new URL(href).pathname.split("/").filter(Boolean)[0];
    return name ? `@${name.replace(/^@/, "")}` : null;
  } catch {
    return null;
  }
}

/**
 * Ijtimoiy tarmoqlar markazi. Havola content/social-links.json da
 * berilmagan bo'lsa karta bosilmaydi va "TO'LDIRING" belgisi chiqadi.
 */
export async function SocialHub({
  locale,
  followLabel,
}: {
  locale: AppLocale;
  followLabel?: string;
}) {
  const t = await getTranslations({ locale, namespace: "common" });
  const links = getSocialLinks();
  const items = platforms.filter(({ key, core }) => core || links[key]);

  return (
    <ul
      className={cn(
        "grid gap-4 sm:grid-cols-2",
        items.length === 3 ? "nav:grid-cols-3" : "nav:grid-cols-4",
      )}
    >
      {items.map(({ key, Icon, label }) => {
        const href = links[key];
        const handle = href ? handleOf(href) : null;
        const body = (
          <>
            <span className="flex items-center justify-between">
              <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[14px] bg-glow text-primary">
                <Icon size={24} aria-hidden="true" />
              </span>
              {href && (
                <ArrowUpRight
                  size={20}
                  aria-hidden="true"
                  className="text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary motion-reduce:transform-none"
                />
              )}
            </span>
            <span className="flex flex-col gap-0.5">
              <strong className="font-display text-xl">{label}</strong>
              {handle && (
                <span className="text-[15px] font-medium text-primary">
                  {handle}
                </span>
              )}
              <span className="text-sm text-muted-foreground">
                {t(`social.${key}`)}
              </span>
              {!href && <FillMark className="mt-1 self-start" />}
            </span>
            {href && followLabel && (
              <span className="text-sm font-semibold text-foreground">
                {followLabel}
              </span>
            )}
          </>
        );
        return (
          <li key={key}>
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="card-hover group flex h-full flex-col gap-4 rounded-3xl border border-border bg-card p-6 text-foreground"
              >
                {body}
              </a>
            ) : (
              <div className="flex h-full flex-col gap-4 rounded-3xl border border-dashed border-border bg-card p-6 backdrop-blur-[10px]">
                {body}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
