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
  metadataBase: new URL("https://namah-demo.vercel.app"),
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
    description: "When the divine calls, make the journey extraordinary. Thoughtfully curated bespoke pilgrimages, sacred temple darshans, and privileged family care across India.",
    url: "https://namah-demo.vercel.app/",
    siteName: "Namah",
    images: [
      {
        url: "https://namah-demo.vercel.app/og-image.png?v=2",
        secureUrl: "https://namah-demo.vercel.app/og-image.png?v=2",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Namah · Bespoke Divine Experience",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Namah · Bespoke Pilgrimage Experiences",
    description: "When the divine calls, make the journey extraordinary. Thoughtfully curated bespoke pilgrimages, sacred temple darshans, and privileged family care across India.",
    images: ["https://namah-demo.vercel.app/og-image.png?v=2"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Direct WhatsApp & Social Crawler Meta Tags */}
        <meta property="og:image" content="https://namah-demo.vercel.app/og-image.png?v=2" />
        <meta property="og:image:secure_url" content="https://namah-demo.vercel.app/og-image.png?v=2" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Namah · Bespoke Divine Experience" />
        <link rel="image_src" href="https://namah-demo.vercel.app/og-image.png?v=2" />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
