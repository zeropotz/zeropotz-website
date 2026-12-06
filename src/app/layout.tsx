import type { Metadata, Viewport } from "next";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/dm-sans/700.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { buildAppSignInUrl, getPublicSiteUrl } from "@/lib/env";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#4f46e5",
};

export function generateMetadata(): Metadata {
  const siteUrl = getPublicSiteUrl();
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: "zeropotz — Public Creator and Brand Directory",
      template: "%s · zeropotz",
    },
    description:
      "Discover approved creators and brands on zeropotz. Browse profiles by platform, category, language, or location, then continue in the zeropotz app.",
    applicationName: "zeropotz",
    icons: {
      icon: [
        { url: "/favicon.png?v=20261205", type: "image/png" },
        { url: "/icons/icon-192.png?v=20261205", sizes: "192x192", type: "image/png" },
        { url: "/icons/icon-512.png?v=20261205", sizes: "512x512", type: "image/png" },
      ],
      shortcut: "/favicon.png?v=20261205",
      apple: "/icons/icon-192.png?v=20261205",
    },
    openGraph: {
      type: "website",
      siteName: "zeropotz",
      images: [{ url: "/icons/icon-512.png", width: 512, height: 512, alt: "zeropotz" }],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const signInUrl = buildAppSignInUrl();

  return (
    <html lang="en">
      <body className="zp-workspace-canvas font-sans flex min-h-screen flex-col text-slate-900">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        <SiteHeader signInUrl={signInUrl} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
