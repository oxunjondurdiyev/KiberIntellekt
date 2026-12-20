import { Bot, GraduationCap, Send, type LucideIcon } from "lucide-react";

/**
 * Uchta asosiy taklif. Matnlari messages/<til>/home.json → offers.items ichida,
 * `anchor` — bosh sahifadagi bo'lim manzili (/#avtopost va h.k.),
 * `topic` — aloqa formasidagi mavzuni oldindan to'ldirish uchun (?topic=...).
 */
export const offers = [
  { key: "avtopost", anchor: "avtopost", topic: "avtopost", Icon: Send },
  { key: "agents", anchor: "ai-agentlar", topic: "agents", Icon: Bot },
  {
    key: "education",
    anchor: "oqishlar",
    topic: "education",
    Icon: GraduationCap,
  },
] as const satisfies ReadonlyArray<{
  key: string;
  anchor: string;
  topic: string;
  Icon: LucideIcon;
}>;

export type OfferKey = (typeof offers)[number]["key"];
