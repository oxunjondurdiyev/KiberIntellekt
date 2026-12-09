import { getTranslations } from "next-intl/server";
import { PageHero } from "@/components/shared/page-hero";
import { SocialHub } from "@/components/shared/social-hub";
import { FeaturedVideo } from "@/components/media/featured-video";
import { MediaList } from "@/components/media/media-list";
import type { AppLocale } from "@/i18n/routing";
import { buildLanguageAlternates, canonicalUrl } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = (await params) as { locale: AppLocale };
  const t = await getTranslations({ locale, namespace: "media" });
  return {
    title: t("title"),
    description: t("subtitle"),
    alternates: {
      canonical: canonicalUrl(locale, "/media"),
      languages: buildLanguageAlternates("/media"),
    },
  };
}

export default async function MediaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = (await params) as { locale: AppLocale };
  const t = await getTranslations({ locale, namespace: "media" });
  const tHome = await getTranslations({ locale, namespace: "home" });

  return (
    <div>
      <PageHero title={t("title")} subtitle={t("subtitle")} />

      <div className="mx-auto flex max-w-[1240px] flex-col gap-16 px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 nav:grid-cols-2">
          <div className="flex flex-col gap-3">
            <FeaturedVideo locale={locale} />
            <p className="text-sm text-muted-foreground">
              {t("youtubeNotice")}
            </p>
          </div>
          <MediaList locale={locale} />
        </div>

        <section
          aria-labelledby="media-social-title"
          className="flex flex-col gap-8"
        >
          <div className="flex max-w-2xl flex-col gap-2.5">
            <h2
              id="media-social-title"
              className="font-display text-3xl font-bold tracking-tight sm:text-4xl"
            >
              {tHome("social.title")}
            </h2>
            <p className="text-[17px] text-muted-foreground">
              {tHome("social.subtitle")}
            </p>
          </div>
          <SocialHub locale={locale} />
        </section>
      </div>
    </div>
  );
}
