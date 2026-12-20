"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";
import { navItems } from "./nav-items";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "./theme-toggle";
import { MobileNav } from "./mobile-nav";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";

export function Header() {
  const t = useTranslations("nav");
  const tCommon = useTranslations("common");
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        {tCommon("skipToContent")}
      </a>
      <div className="mx-auto flex max-w-[1240px] items-center gap-4 rounded-full border border-border bg-background/75 py-2 pl-4 pr-2 shadow-[0_10px_40px_-18px_var(--glow)] backdrop-blur-[16px] sm:pl-5">
        <Link href="/" aria-label={`${tCommon("siteName")} — ${t("home")}`}>
          <Logo />
        </Link>

        <nav
          aria-label={t("mainNav")}
          className="ml-auto hidden items-center gap-1 nav:flex"
        >
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex min-h-11 items-center rounded-full px-3 text-sm font-medium transition-colors",
                  // Keng ekranda "Aloqa" o'rnida "So'rov yuborish" tugmasi turadi
                  item.key === "contact" && "min-[1240px]:hidden",
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {t(item.key)}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-1.5 nav:ml-0">
          <LanguageSwitcher className="hidden sm:flex" />
          <ThemeToggle />
          <Link
            href="/contact"
            className="hidden min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-shadow duration-200 hover:shadow-[0_8px_28px_var(--glow)] whitespace-nowrap min-[1240px]:inline-flex"
          >
            {t("cta")}
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
