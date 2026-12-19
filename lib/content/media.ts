import fs from "node:fs";
import path from "node:path";
import { mediaFileSchema, type MediaFile } from "./schemas";

const MEDIA_FILE = path.join(process.cwd(), "content", "media.json");

let cache: MediaFile | null = null;

export function getMedia(): MediaFile {
  if (cache) return cache;

  const raw = fs.readFileSync(MEDIA_FILE, "utf-8");
  const result = mediaFileSchema.safeParse(JSON.parse(raw));

  if (!result.success) {
    throw new Error(
      `content/media.json noto'g'ri formatda: ${result.error.message}`,
    );
  }

  cache = {
    ...result.data,
    items: [...result.data.items].sort((a, b) =>
      (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""),
    ),
  };
  return cache;
}
