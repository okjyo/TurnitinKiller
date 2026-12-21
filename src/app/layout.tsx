import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk, Newsreader, Kalam } from "next/font/google";
import "./globals.css";

// UI + headings: a sturdy newspaper grotesk
const grotesk = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-grotesk" });
// The student's document text
const doc = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-doc",
});
// Blue-pencil margin notes
const hand = Kalam({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-hand" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Originality Assistant",
  description: "Understand and strengthen your writing before you submit",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${grotesk.variable} ${doc.variable} ${hand.variable}`}>
      <body className="font-sans text-ink overflow-x-hidden">{children}</body>
    </html>
  );
}
