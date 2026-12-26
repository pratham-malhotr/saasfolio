import "server-only";
import path from "node:path";
import sharp from "sharp";

/** A local photo as a card-sized JPEG. next/og draws JPEG and PNG but silently skips WebP. */
export async function socialPhoto(src: string) {
  const image = await sharp(path.join(process.cwd(), "public", src)).resize(1200, 630, { fit: "cover" }).jpeg({ quality: 82 }).toBuffer();
  return `data:image/jpeg;base64,${image.toString("base64")}`;
}
