import { ImageResponse } from "next/og";
import { socialPhoto } from "@/lib/server/social-photo";
import { hostingHeroPhoto } from "@/lib/data/research-photography";
import { SocialImage } from "@/components/seo/SocialImage";
export const alt = "SaaSFolio web hosting comparisons and VPS buying guides";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function Image() {
  const backgroundImage = await socialPhoto(hostingHeroPhoto.src);
  return new ImageResponse(<SocialImage title="Web hosting comparisons" label="VPS, MANAGED WORDPRESS & APP PLATFORMS" backgroundImage={backgroundImage} />, size);
}
