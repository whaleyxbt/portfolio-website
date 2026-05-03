import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "whaley",
  description:
    "my portfolio",
  openGraph: {
    title: "whaley",
    description:
      "security research, ts/js engineering and unix systems",
    type: "website",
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
