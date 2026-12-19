import { cn } from "@/lib/utils";

/** KiberIntellekt belgisi: qalqon ichida uch tugunli neyron tarmoq. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={cn("h-[30px] w-[30px]", className)}
    >
      <path
        d="M16 3 27 8v8c0 7-5 11-11 13C10 27 5 23 5 16V8z"
        className="stroke-primary"
      />
      <circle cx="16" cy="12" r="2.2" />
      <circle cx="11" cy="19" r="2.2" />
      <circle cx="21" cy="19" r="2.2" />
      <path d="M16 14v3m-3.3 1 2.3-1.5m4.3 1.5L17 16.5" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-foreground",
        className,
      )}
    >
      <LogoMark />
      <span>
        Kiber<span className="text-primary">Intellekt</span>
      </span>
    </span>
  );
}
