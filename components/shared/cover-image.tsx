import Image from "next/image";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export function CoverImage({
  src,
  alt,
  className,
  sizes,
  priority,
}: {
  src?: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (src) {
    return (
      <div className={cn("relative overflow-hidden", className)}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes ?? "(min-width: 1024px) 33vw, 100vw"}
          priority={priority}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-secondary bg-[radial-gradient(circle_at_30%_30%,var(--glow),transparent_60%)]",
        className,
      )}
      aria-hidden="true"
    >
      <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-card">
        <Sparkles className="h-6 w-6 text-primary" strokeWidth={1.75} />
      </div>
    </div>
  );
}
