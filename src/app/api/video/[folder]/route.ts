import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const FOLDER_MAP: Record<string, string> = {
  her: "her",
  april19: "april 19",
  july23: "23 july",
};

export async function GET(
  _req: NextRequest,
  { params }: { params: { folder: string } }
) {
  const mappedFolder = FOLDER_MAP[params.folder];
  if (!mappedFolder) return new NextResponse("Not found", { status: 404 });

  const dir = path.join(process.cwd(), mappedFolder);
  if (!fs.existsSync(dir)) return new NextResponse("Not found", { status: 404 });

  const mp4 = fs.readdirSync(dir).find((f) => f.toLowerCase().endsWith(".mp4"));
  if (!mp4) return new NextResponse("No video", { status: 404 });

  const filePath = path.join(dir, mp4);
  const stat = fs.statSync(filePath);
  const buffer = fs.readFileSync(filePath);

  return new NextResponse(buffer, {
    headers: {
      "Content-Type": "video/mp4",
      "Content-Length": String(stat.size),
      "Cache-Control": "public, max-age=86400",
    },
  });
}
