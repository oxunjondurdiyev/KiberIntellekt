import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function SectionHeading({
  id,
  title,
  subtitle,
  aside,
  className,
}: {
  id?: string;
  title: string;
  subtitle?: string;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-end justify-between gap-4",
        className,
      )}
    >
      <div className="flex max-w-2xl flex-col gap-2.5">
        <h2
          id={id}
          className="font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.05] tracking-tight"
        >
          {title}
        </h2>
        {subtitle && (
          <p className="text-[17px] text-muted-foreground">{subtitle}</p>
        )}
      </div>
      {aside}
    </div>
  );
}

export function SectionLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent"
    >
      {children}
      <ArrowRight size={16} aria-hidden="true" />
    </Link>
  );
}
