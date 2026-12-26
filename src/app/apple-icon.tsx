import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "1px solid #243244",
          borderRadius: 40,
          backgroundColor: siteConfig.themeColor,
          color: "#38BDF8",
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 76,
          fontWeight: 700,
        }}
      >
        YM.
      </div>
    ),
    size,
  );
}