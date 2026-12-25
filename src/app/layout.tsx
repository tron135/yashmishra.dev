import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yash Mishra | Senior Software Engineer",
  description:
    "Professional portfolio of Yash Mishra, a Senior Software Engineer based in the United Kingdom.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
