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
import "./portfolio-work.css";
import "./portfolio-signal.css";
import "./portfolio-workbench.css";
import "./portfolio-field.css";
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
    "T Mohammed Arif is a full-stack developer building digital products, AI experiences, healthcare guidance and production web systems.",
  keywords: [
    "T Mohammed Arif",
    "Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "TypeScript Developer",
    "Node.js Developer",
    "AI Applications",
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
      "Digital products, AI experiences and real-world systems by T Mohammed Arif.",
    siteName: "Arif",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "T Mohammed Arif — Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "T Mohammed Arif — Full-Stack Developer",
    description:
      "Digital products, AI experiences and real-world systems by T Mohammed Arif.",
    images: ["/og.png"],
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
