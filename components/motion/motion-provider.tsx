"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * reducedMotion="user": tizimda "harakatni kamaytirish" yoqilgan bo'lsa,
 * Motion siljish/masshtab animatsiyalarini o'zi o'chiradi (faqat shaffoflik
 * qoladi). Komponentlarda alohida shartli render kerak emas — bu server va
 * mijoz HTML'i farq qilib, hydration xatosi chiqishining oldini oladi.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
