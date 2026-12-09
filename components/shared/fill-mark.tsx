import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Hali to'ldirilmagan yoki muallif tasdiqlamagan kontent belgisi
 * ("TO'LDIRING", "Namuna — tasdiqlang"). Haqiqiy ma'lumot kiritilgach
 * bu belgi o'zi yo'qoladi — docs/content-guide.md ga qarang.
 */
export function FillMark({
  children = "TO'LDIRING",
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  return <span className={cn("fill-mark", className)}>{children}</span>;
}
