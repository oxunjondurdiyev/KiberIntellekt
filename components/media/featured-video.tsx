import { Play } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { getMedia } from "@/lib/content/media";
import type { AppLocale } from "@/i18n/routing";
import { YouTubeEmbed } from "./youtube-embed";

/** Asosiy video kartasi; video ID kiritilmagan bo'lsa TO'LDIRING holati. */
export async function FeaturedVideo({ locale }: { locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: "media" });
  const media = getMedia();

  return (
    <div className="relative grid aspect-video place-items-center overflow-hidden rounded-2xl border border-border bg-card backdrop-blur-[10px]">
      {media.featuredVideoId ? (
        <YouTubeEmbed
          videoId={media.featuredVideoId}
          title={media.featuredVideoTitle?.[locale] ?? t("title")}
          playLabel={t("playVideo")}
        />
      ) : (
        <div className="flex flex-col items-center gap-3 p-4 text-center text-sm text-muted-foreground">
          <span className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_0_40px_var(--glow)]">
            <Play size={26} fill="currentColor" aria-hidden="true" />
          </span>
          {t("videoFill")}
        </div>
      )}
    </div>
  );
}
