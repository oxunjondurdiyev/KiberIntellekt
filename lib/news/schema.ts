import { z } from "zod";
import type { AppLocale } from "@/i18n/routing";

// Matn bitta tilda (oddiy satr) yoki tillar bo'yicha berilishi mumkin.
// Avtopost odatda o'zbek tilida nashr qiladi, shu sabab faqat `uz` majburiy.
const newsText = z.union([
  z.string().min(1),
  z.object({
    uz: z.string().min(1),
    ru: z.string().min(1).optional(),
    en: z.string().min(1).optional(),
  }),
]);
export type NewsText = z.infer<typeof newsText>;

export const newsItemSchema = z.object({
  id: z.string().min(1),
  // ISO sana yoki sana-vaqt: "2026-12-17" yoki "2026-12-17T09:30:00+05:00"
  publishedAt: z.string().refine((value) => !Number.isNaN(Date.parse(value)), {
    message: "publishedAt ISO sana formatida bo'lishi kerak",
  }),
  title: newsText.optional(),
  text: newsText,
  // Asl post havolasi (Telegram, Instagram va h.k.)
  url: z
    .url()
    .refine((value) => value.startsWith("https://"), {
      message: "Havola https:// bilan boshlanishi kerak",
    })
    .optional(),
  platform: z.string().min(1).max(40).optional(),
});
export type NewsItem = z.infer<typeof newsItemSchema>;

export const newsFeedSchema = z.object({
  items: z.array(z.unknown()).default([]),
});

export function pickNewsText(value: NewsText, locale: AppLocale): string {
  if (typeof value === "string") return value;
  return value[locale] ?? value.uz;
}
