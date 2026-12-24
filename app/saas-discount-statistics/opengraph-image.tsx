import { ImageResponse } from "next/og";
import { SocialImage } from "@/components/seo/SocialImage";

export const alt = "SaaS discount statistics on SaaSFolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(<SocialImage title="SaaS discount statistics" label="ORIGINAL RESEARCH · OFFICIAL SOURCES" />, size);
}
