import Image from "next/image";
import { cn } from "@/lib/utils";
import logoMark from "./logo-mark.png";

/**
 * KiberIntellekt belgisi: miya va qalqon ichida "KI" (neon, dumaloq variant).
 * Rasm bezak sifatida berilgan (alt bo'sh), chunki yonida brend nomi matn bilan yoziladi.
 * Fayl oldindan 96px ga kichraytirilgan, shuning uchun optimizatsiya serveri kerak emas.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src={logoMark}
      alt=""
      aria-hidden="true"
      unoptimized
      className={cn("h-9 w-9 shrink-0 rounded-full", className)}
    />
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
