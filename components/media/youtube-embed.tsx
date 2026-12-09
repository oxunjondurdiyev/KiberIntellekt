"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

/**
 * Yengil YouTube embed: avval faqat muqova rasmi ko'rsatiladi, iframe
 * (youtube-nocookie.com) foydalanuvchi ijro tugmasini bosgandagina yuklanadi.
 * Bu sahifa tezligini saqlaydi va YouTube cookie'larini kechiktiradi.
 */
export function YouTubeEmbed({
  videoId,
  title,
  playLabel,
}: {
  videoId: string;
  title: string;
  playLabel: string;
}) {
  const [active, setActive] = useState(false);

  if (active) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        className="absolute inset-0 h-full w-full border-0"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setActive(true)}
      aria-label={`${playLabel}: ${title}`}
      className="group absolute inset-0 flex items-center justify-center"
    >
      <Image
        src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
        alt=""
        fill
        sizes="(min-width: 1100px) 600px, 100vw"
        className="object-cover opacity-80 transition-opacity group-hover:opacity-100"
      />
      <span className="relative flex h-[72px] w-[72px] items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_0_40px_var(--glow)] transition-transform group-hover:scale-105">
        <Play size={26} fill="currentColor" aria-hidden="true" />
      </span>
    </button>
  );
}
