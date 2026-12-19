"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { footerNavItems } from "./nav-items";
import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const t = useTranslations("nav");
  const tCommon = useTranslations("common");
  const pathname = usePathname();

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label={t("openMenu")}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground nav:hidden"
        >
          <Menu size={20} />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="radix-fade-animated fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" />
        <Dialog.Content className="radix-panel-animated fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col gap-6 overflow-y-auto border-l border-border bg-background p-6">
          <div className="flex items-center justify-between">
            <Dialog.Title className="sr-only">
              {tCommon("siteName")}
            </Dialog.Title>
            <Logo />
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label={t("closeMenu")}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border"
              >
                <X size={18} />
              </button>
            </Dialog.Close>
          </div>

          <nav className="flex flex-1 flex-col gap-1">
            {footerNavItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "flex min-h-12 items-center border-b border-border font-display text-xl font-semibold transition-colors",
                    isActive
                      ? "text-primary"
                      : "text-foreground hover:text-primary",
                  )}
                >
                  {t(item.key)}
                </Link>
              );
            })}
          </nav>

          <LanguageSwitcher className="self-start" />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
