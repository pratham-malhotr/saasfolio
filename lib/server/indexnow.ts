import "server-only";
import { readdir } from "node:fs/promises";
import path from "node:path";
import { absoluteUrl, SITE_URL } from "@/lib/seo";

let keyPromise: Promise<string | undefined> | undefined;
/** The public IndexNow key is the name of its proof file in public/. */
function indexNowKey() {
  keyPromise ||= readdir(path.join(process.cwd(), "public")).then(files => files.map(file => file.match(/^([a-f0-9]{32})\.txt$/)?.[1]).find(Boolean)).catch(() => undefined);
  return keyPromise;
}

/**
 * Tell IndexNow engines (Bing, Yandex, Naver, Seznam) that pages changed.
 * Google does not take part. Best effort: never throws, only runs for the
 * production site, and INDEXNOW_AUTO=false turns it off.
 */
export async function notifyIndexNow(paths: string[]) {
  const site = new URL(SITE_URL);
  if (!paths.length || process.env.NODE_ENV !== "production" || process.env.INDEXNOW_AUTO === "false" || site.hostname !== "saasfolio.tech") return false;
  const key = await indexNowKey();
  if (!key) return false;
  try {
    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" }, signal: AbortSignal.timeout(8000),
      body: JSON.stringify({ host: site.host, key, keyLocation: absoluteUrl(`/${key}.txt`), urlList: [...new Set(paths)].map(absoluteUrl) }),
    });
    return response.ok;
  } catch { return false; }
}
