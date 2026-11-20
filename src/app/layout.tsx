import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://myr.asot.in/namah"),
  title: "Namah · Bespoke Pilgrimage Experiences",
  description:
    "When the divine calls, make the journey extraordinary. Thoughtfully curated bespoke pilgrimages, sacred temple darshans, and privileged family care across India.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    title: "Namah · Bespoke Pilgrimage Experiences",
    description: "Thoughtfully curated bespoke pilgrimages and sacred temple darshans across India.",
    url: "https://myr.asot.in/namah/",
    siteName: "Namah",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Namah · Bespoke Divine Experience",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Namah · Bespoke Pilgrimage Experiences",
    description: "Thoughtfully curated bespoke pilgrimages and sacred temple darshans across India.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
