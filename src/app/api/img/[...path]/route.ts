import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

// Maps URL slug → actual folder name on disk (relative to project root)
const FOLDER_MAP: Record<string, string> = {
  her: "her",
  april18: "april 18",
  april19: "april 19",
  jan18: "jan 18",
  july23: "23 july",
  december25: "decmeber 25",
  eye: "__root__",
};

export async function GET(
  _req: NextRequest,
  { params }: { params: { path: string[] } }
) {
  const [folderKey, filename] = params.path;
  const mappedFolder = FOLDER_MAP[folderKey];

  if (!mappedFolder) {
    return new NextResponse("Not found", { status: 404 });
  }

  let filePath: string;

  if (folderKey === "eye") {
    // The eye image is at the project root
    filePath = path.join(process.cwd(), "WhatsApp Image 2026-06-23 at 23.38.50.jpeg");
  } else {
    filePath = path.join(process.cwd(), mappedFolder, filename);
  }

  if (!fs.existsSync(filePath)) {
    return new NextResponse("Not found", { status: 404 });
  }

  const buffer = fs.readFileSync(filePath);
  return new NextResponse(buffer, {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=86400, immutable",
    },
  });
}
