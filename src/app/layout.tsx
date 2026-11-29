import type { Metadata } from "next";
import "./globals.css";
import { SITE_META } from "@/data/site";
import { CursorProvider } from "@/components/CursorContext";
import { CustomCursor } from "@/components/CustomCursor";
import { SmoothScrollProvider } from "@/components/SmoothScroll";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: SITE_META.title,
  description: SITE_META.description,
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
  },
  openGraph: {
    type: "website",
    title: SITE_META.title,
    description: SITE_META.description,
    images: [{ url: SITE_META.ogImage }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_META.title,
    description: SITE_META.description,
    images: [SITE_META.ogImage],
  },
  icons: {
    icon: [
      { url: SITE_META.faviconLight, media: "(prefers-color-scheme: light)" },
      { url: SITE_META.faviconDark, media: "(prefers-color-scheme: dark)" },
    ],
    apple: SITE_META.appleIcon,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-black text-white antialiased">
        <SmoothScrollProvider>
          <CursorProvider>
            <Navbar />
            <CustomCursor />
            <main>{children}</main>
            <Footer />
          </CursorProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
