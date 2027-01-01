import type { Metadata, Viewport } from "next";
import "./base.css";
import "lenis/dist/lenis.css";
import "@fontsource/outfit/400.css";
import "@fontsource/outfit/500.css";
import "@fontsource/outfit/600.css";
import "@fontsource/outfit/700.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./portfolio-editorial.css";
import SmoothScroll from "@/components/SmoothScroll";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://arif.zone.id/"),
  title: {
    default: "T Mohammed Arif — Full-Stack Developer",
    template: "%s | T Mohammed Arif",
  },
  description:
    "T Mohammed Arif is a full-stack developer building digital products, healthcare systems, institutional websites, AI tools and production workflows.",
  keywords: [
    "T Mohammed Arif",
    "Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "TypeScript Developer",
    "Node.js Developer",
    "Portfolio",
    "Salem",
  ],
  authors: [{ name: "T Mohammed Arif" }],
  creator: "T Mohammed Arif",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://arif.zone.id/",
    title: "T Mohammed Arif — Full-Stack Developer",
    description:
      "Digital products, production systems and thoughtful interfaces by T Mohammed Arif.",
    siteName: "Arif",
  },
  twitter: {
    card: "summary",
    title: "T Mohammed Arif — Full-Stack Developer",
    description:
      "Digital products, production systems and thoughtful interfaces by T Mohammed Arif.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "LWo4AHpMtilr-8ORZJWnVWzOHGS4e2EJckFzAk_hl6g",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
