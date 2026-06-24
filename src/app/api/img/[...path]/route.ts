import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const FOLDER_MAP: Record<string, string> = {
  her:        "her",
  april18:    "april 18",
  april19:    "april 19",
  jan18:      "jan 18",
  july23:     "23 july",
  december25: "decmeber 25",
};

export async function GET(
  _req: NextRequest,
  { params }: { params: { path: string[] } }
) {
  const [folderKey, ...rest] = params.path;
  const filename = decodeURIComponent(rest.join("/"));

  let filePath: string;

  if (folderKey === "eye") {
    filePath = path.join(process.cwd(), "WhatsApp Image 2026-06-23 at 23.38.50.jpeg");
  } else {
    const folder = FOLDER_MAP[folderKey];
    if (!folder) return new NextResponse("Not found", { status: 404 });
    filePath = path.join(process.cwd(), folder, filename);
  }

  // Security: prevent path traversal
  const resolved = path.resolve(filePath);
  const cwd      = path.resolve(process.cwd());
  if (!resolved.startsWith(cwd)) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  if (!fs.existsSync(resolved)) {
    return new NextResponse("Not found", { status: 404 });
  }

  // Stream the file in chunks — works within Vercel limits
  const stat   = fs.statSync(resolved);
  const stream = fs.createReadStream(resolved);

  const webStream = new ReadableStream({
    start(controller) {
      stream.on("data",  (chunk) => controller.enqueue(chunk));
      stream.on("end",   ()      => controller.close());
      stream.on("error", (err)   => controller.error(err));
    },
    cancel() {
      stream.destroy();
    },
  });

  return new NextResponse(webStream, {
    headers: {
      "Content-Type":   "image/jpeg",
      "Content-Length": String(stat.size),
      "Cache-Control":  "public, max-age=604800, immutable",
    },
  });
}
