import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meta Privacy Center - Community Standards & Policies",
  description: "Learn about our policies and standards that help keep our community safe. Explore Community Standards, Terms of Service, Data Policy, and more.",
  openGraph: {
    type: "website",
    url: "https://www.facebook.com/privacy/",
    title: "Meta Privacy Center - Community Standards & Policies",
    description: "Learn about our policies and standards that help keep our community safe. Explore Community Standards, Terms of Service, Data Policy, and more.",
    images: [
      {
        url: "/image.png",
        width: 1920,
        height: 840,
        alt: "Meta Privacy Center - Community Standards & Policies",
      },
    ],
    siteName: "Meta Privacy Center",
    locale: "en_US",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

