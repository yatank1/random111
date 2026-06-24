import fs from "fs";
import path from "path";

const FOLDER_MAP: Record<string, string> = {
  her: "her",
  april18: "april 18",
  april19: "april 19",
  jan18: "jan 18",
  july23: "23 july",
  december25: "decmeber 25",
};

/** Returns API URLs for all jpeg images in a folder key */
export function getImageUrls(folderKey: string): string[] {
  const folderName = FOLDER_MAP[folderKey];
  if (!folderName) return [];

  const dir = path.join(process.cwd(), folderName);
  if (!fs.existsSync(dir)) return [];

  const files = fs
    .readdirSync(dir)
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
    .sort();

  return files.map(
    (f) => `/api/img/${folderKey}/${encodeURIComponent(f)}`
  );
}

export function hasVideo(folderKey: string): boolean {
  const folderMap: Record<string, string> = {
    her: "her",
    april19: "april 19",
    july23: "23 july",
  };
  const folderName = folderMap[folderKey];
  if (!folderName) return false;
  const dir = path.join(process.cwd(), folderName);
  if (!fs.existsSync(dir)) return false;
  return fs.readdirSync(dir).some((f) => f.toLowerCase().endsWith(".mp4"));
}
