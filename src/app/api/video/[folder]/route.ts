import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const FOLDER_MAP: Record<string, string> = {
  her:     "her",
  april19: "april 19",
  july23:  "23 july",
};

export async function GET(
  req: NextRequest,
  { params }: { params: { folder: string } }
) {
  const folder = FOLDER_MAP[params.folder];
  if (!folder) return new NextResponse("Not found", { status: 404 });

  const dir = path.join(process.cwd(), folder);
  if (!fs.existsSync(dir)) return new NextResponse("Not found", { status: 404 });

  const mp4file = fs.readdirSync(dir).find((f) => /\.mp4$/i.test(f));
  if (!mp4file) return new NextResponse("No video", { status: 404 });

  const filePath = path.resolve(dir, mp4file);
  const stat     = fs.statSync(filePath);
  const fileSize = stat.size;

  // Support Range requests so video seeking works in browser
  const rangeHeader = req.headers.get("range");

  if (rangeHeader) {
    const parts  = rangeHeader.replace(/bytes=/, "").split("-");
    const start  = parseInt(parts[0], 10);
    const end    = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
    const chunkSize = end - start + 1;

    const stream = fs.createReadStream(filePath, { start, end });
    const webStream = new ReadableStream({
      start(controller) {
        stream.on("data",  (c) => controller.enqueue(c));
        stream.on("end",   ()  => controller.close());
        stream.on("error", (e) => controller.error(e));
      },
      cancel() { stream.destroy(); },
    });

    return new NextResponse(webStream, {
      status: 206,
      headers: {
        "Content-Range":  `bytes ${start}-${end}/${fileSize}`,
        "Accept-Ranges":  "bytes",
        "Content-Length": String(chunkSize),
        "Content-Type":   "video/mp4",
        "Cache-Control":  "public, max-age=86400",
      },
    });
  }

  // No range — stream full file
  const stream = fs.createReadStream(filePath);
  const webStream = new ReadableStream({
    start(controller) {
      stream.on("data",  (c) => controller.enqueue(c));
      stream.on("end",   ()  => controller.close());
      stream.on("error", (e) => controller.error(e));
    },
    cancel() { stream.destroy(); },
  });

  return new NextResponse(webStream, {
    headers: {
      "Accept-Ranges":  "bytes",
      "Content-Length": String(fileSize),
      "Content-Type":   "video/mp4",
      "Cache-Control":  "public, max-age=86400",
    },
  });
}
