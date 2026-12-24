import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Professor Prince Chinedu Mmom | Academic & Public Leadership",
    template: "%s | Professor Prince Chinedu Mmom"
  },
  description:
    "The professional platform of Professor Prince Chinedu Mmom, bringing together academic work, research, publications and public engagement.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://profmmom.org"),
  openGraph: {
    type: "website",
    title: "Professor Prince Chinedu Mmom",
    description: "Academic work, research, publications and public engagement."
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
