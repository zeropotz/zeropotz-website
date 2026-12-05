import { NextResponse } from "next/server";
import { getSitemapInventory } from "@/lib/directory-api";
import { getPublicSiteUrl } from "@/lib/env";

export const dynamic = "force-dynamic";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const siteUrl = getPublicSiteUrl();

  const creatorItems: Array<{ slug: string; lastmod: string }> = [];
  let creatorCursor: string | null = null;
  for (let i = 0; i < 20; i += 1) {
    const res = await getSitemapInventory({ entity: "creator", cursor: creatorCursor, limit: 500 });
    if (res.status !== "ok") {
      return new NextResponse("Directory inventory temporarily unavailable", {
        status: 503,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-store",
          "Retry-After": res.status === "unavailable" ? res.retryAfter : "30",
        },
      });
    }
    creatorItems.push(...res.data.items);
    if (!res.data.nextCursor) break;
    creatorCursor = res.data.nextCursor;
  }

  const brandItems: Array<{ slug: string; lastmod: string }> = [];
  let brandCursor: string | null = null;
  for (let i = 0; i < 20; i += 1) {
    const res = await getSitemapInventory({ entity: "brand", cursor: brandCursor, limit: 500 });
    if (res.status !== "ok") {
      return new NextResponse("Directory inventory temporarily unavailable", {
        status: 503,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-store",
          "Retry-After": res.status === "unavailable" ? res.retryAfter : "30",
        },
      });
    }
    brandItems.push(...res.data.items);
    if (!res.data.nextCursor) break;
    brandCursor = res.data.nextCursor;
  }

  const staticPaths = [
    "/",
    "/for-brands",
    "/start-a-campaign",
    "/for-creators",
    "/creators",
    "/brands",
    "/how-it-works",
    "/directory-standards",
    "/about",
    "/help",
    "/listing-help",
    "/privacy",
    "/terms",
    "/data-deletion",
  ];

  const urls: string[] = [
    ...staticPaths.map(
      (path) => `<url><loc>${escapeXml(`${siteUrl}${path}`)}</loc></url>`
    ),
    ...creatorItems.map(
      (item) =>
        `<url><loc>${escapeXml(`${siteUrl}/creators/${item.slug}`)}</loc><lastmod>${escapeXml(
          item.lastmod
        )}</lastmod></url>`
    ),
    ...brandItems.map(
      (item) =>
        `<url><loc>${escapeXml(`${siteUrl}/brands/${item.slug}`)}</loc><lastmod>${escapeXml(
          item.lastmod
        )}</lastmod></url>`
    ),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join(
    "\n"
  )}\n</urlset>`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "no-store, no-cache, must-revalidate",
    },
  });
}
