import { ImageResponse } from "next/og";
import { SocialImage } from "@/lib/social-image";
import { siteConfig } from "@/lib/site-config";

export const alt = siteConfig.socialImage.alt;
export const size = {
  width: siteConfig.socialImage.width,
  height: siteConfig.socialImage.height,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(<SocialImage />, size);
}