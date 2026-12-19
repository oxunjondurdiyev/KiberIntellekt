import fs from "node:fs";
import path from "node:path";
import { newsFeedSchema, newsItemSchema, type NewsItem } from "./schema";

const LOCAL_FILE = path.join(process.cwd(), "content", "news.json");

// Tashqi manba shu muddat (soniya) keshlanadi: yangi post saytda eng ko'pi
// bilan shuncha vaqtdan keyin ko'rinadi.
const REVALIDATE_SECONDS = 300;
const FETCH_TIMEOUT_MS = 5000;
const MAX_ITEMS = 100;

export type NewsSource = "feed" | "file";
export type NewsResult = {
  items: NewsItem[];
  source: NewsSource;
  // true: tashqi manba javob bermadi yoki formati noto'g'ri
  failed: boolean;
};

function parseItems(json: unknown): NewsItem[] {
  const feed = newsFeedSchema.parse(json);
  const items: NewsItem[] = [];
  // Bitta noto'g'ri yozuv butun lentani buzmasligi uchun har biri alohida tekshiriladi.
  for (const raw of feed.items) {
    const result = newsItemSchema.safeParse(raw);
    if (result.success) items.push(result.data);
  }
  return items
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
    .slice(0, MAX_ITEMS);
}

function feedUrl(): string | null {
  const value = process.env.NEWS_FEED_URL?.trim();
  if (!value) return null;
  try {
    const url = new URL(value);
    // http faqat shu serverning o'zidagi manba uchun (Avtopost bir xil mashinada).
    const isLoopback = ["localhost", "127.0.0.1"].includes(url.hostname);
    const allowed =
      url.protocol === "https:" || (url.protocol === "http:" && isLoopback);
    return allowed ? url.toString() : null;
  } catch {
    return null;
  }
}

/**
 * Yangiliklar manbai: `NEWS_FEED_URL` berilgan bo'lsa — Avtopost nashr
 * qiladigan JSON lenta (yagona manba); aks holda `content/news.json`.
 * Format: docs/deploy.md dagi "Yangiliklar manbai" bo'limi.
 */
export async function getNews(): Promise<NewsResult> {
  const url = feedUrl();

  if (url) {
    try {
      const response = await fetch(url, {
        headers: { Accept: "application/json" },
        next: { revalidate: REVALIDATE_SECONDS },
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return {
        items: parseItems(await response.json()),
        source: "feed",
        failed: false,
      };
    } catch (error) {
      console.error("[news] NEWS_FEED_URL o'qilmadi:", error);
      return { items: [], source: "feed", failed: true };
    }
  }

  try {
    const raw = fs.readFileSync(LOCAL_FILE, "utf-8");
    return { items: parseItems(JSON.parse(raw)), source: "file", failed: false };
  } catch (error) {
    console.error("[news] content/news.json o'qilmadi:", error);
    return { items: [], source: "file", failed: true };
  }
}
