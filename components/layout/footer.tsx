import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { footerNavItems } from "./nav-items";
import { Logo } from "./logo";
import { SocialLinks } from "@/components/shared/social-links";

export async function Footer() {
  const t = await getTranslations("nav");
  const tCommon = await getTranslations("common");
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-border bg-background">
      <div className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <Logo />
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              {tCommon("tagline")}
            </p>
          </div>

          <nav
            aria-label={tCommon("siteName")}
            className="grid grid-cols-2 gap-x-6 text-sm"
          >
            {footerNavItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className="flex min-h-11 items-center text-muted-foreground transition-colors hover:text-foreground"
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>

          <div>
            <SocialLinks />
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-sm text-muted-foreground">
          © {year} {tCommon("siteName")} · {tCommon("author")}.{" "}
          {tCommon("footerRights")}
        </div>
      </div>
    </footer>
  );
}
