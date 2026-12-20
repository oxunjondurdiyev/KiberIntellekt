import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { footerNavItems } from "./nav-items";
import { Logo } from "./logo";
import { SocialLinks } from "@/components/shared/social-links";
import { offers } from "@/components/home/offers";

const linkClass =
  "flex min-h-11 items-center text-muted-foreground transition-colors hover:text-foreground";
const headingClass =
  "mb-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-foreground";

export async function Footer() {
  const t = await getTranslations("nav");
  const tCommon = await getTranslations("common");
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-border bg-background">
      <div className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 nav:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1.4fr)]">
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="max-w-xs text-sm text-muted-foreground">
              {tCommon("tagline")}
            </p>
            <SocialLinks />
          </div>

          <nav aria-label={t("offers")} className="text-sm">
            <h2 className={headingClass}>{t("offers")}</h2>
            {offers.map(({ key, anchor }) => (
              <Link key={key} href={`/#${anchor}`} className={linkClass}>
                {t(key)}
              </Link>
            ))}
          </nav>

          <nav aria-label={t("pages")} className="text-sm">
            <h2 className={headingClass}>{t("pages")}</h2>
            <div className="grid grid-cols-2 gap-x-6">
              {footerNavItems.map((item) => (
                <Link key={item.key} href={item.href} className={linkClass}>
                  {t(item.key)}
                </Link>
              ))}
            </div>
          </nav>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-sm text-muted-foreground">
          © {year} {tCommon("siteName")} · {tCommon("author")}.{" "}
          {tCommon("footerRights")}
        </div>
      </div>
    </footer>
  );
}
