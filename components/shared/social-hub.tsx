import {
  SiTelegram,
  SiYoutube,
  SiInstagram,
  SiFacebook,
} from "@icons-pack/react-simple-icons";
import { getTranslations } from "next-intl/server";
import { getSocialLinks } from "@/lib/content/social-links";
import { FillMark } from "@/components/shared/fill-mark";
import type { AppLocale } from "@/i18n/routing";

const platforms = [
  { key: "telegram", Icon: SiTelegram, label: "Telegram" },
  { key: "youtube", Icon: SiYoutube, label: "YouTube" },
  { key: "instagram", Icon: SiInstagram, label: "Instagram" },
  { key: "facebook", Icon: SiFacebook, label: "Facebook" },
] as const;

/**
 * Ijtimoiy tarmoqlar markazi. Havola content/social-links.json da
 * berilmagan bo'lsa karta bosilmaydi va "TO'LDIRING" belgisi chiqadi.
 */
export async function SocialHub({ locale }: { locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: "common" });
  const links = getSocialLinks();

  return (
    <ul className="grid gap-4 sm:grid-cols-2 nav:grid-cols-4">
      {platforms.map(({ key, Icon, label }) => {
        const href = links[key];
        const body = (
          <>
            <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[14px] bg-glow text-primary">
              <Icon size={24} aria-hidden="true" />
            </span>
            <span className="flex flex-col gap-0.5">
              <strong className="text-[17px]">{label}</strong>
              <span className="text-sm text-muted-foreground">
                {t(`social.${key}`)}
              </span>
              {!href && <FillMark className="mt-1 self-start" />}
            </span>
          </>
        );
        return (
          <li key={key}>
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="card-hover flex h-full items-center gap-4 rounded-2xl border border-border bg-card p-[22px] text-foreground"
              >
                {body}
              </a>
            ) : (
              <div className="flex h-full items-center gap-4 rounded-2xl border border-dashed border-border bg-card p-[22px] backdrop-blur-[10px]">
                {body}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
