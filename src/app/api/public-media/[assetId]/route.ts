import { NextResponse } from "next/server";
import { fetchPublicMediaAsset } from "@/lib/directory-api";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ assetId: string }> }
) {
  const { assetId } = await params;
  if (!/^img_[a-z0-9]{6,32}$/i.test(assetId)) {
    return NextResponse.json({ error: "Invalid asset ID" }, { status: 400 });
  }

  const result = await fetchPublicMediaAsset(assetId);
  if (result.status === "withdrawn") {
    return NextResponse.json({ error: "Asset revoked" }, {
      status: 410,
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate",
        "X-Robots-Tag": "noindex",
      },
    });
  }
  if (result.status === "unavailable") {
    return NextResponse.json({ error: "Upstream unavailable" }, {
      status: 503,
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate",
        "Retry-After": result.retryAfter,
        "X-Robots-Tag": "noindex",
      },
    });
  }
  if (result.status !== "ok") {
    return NextResponse.json({ error: "Not found" }, {
      status: 404,
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate",
        "X-Robots-Tag": "noindex",
      },
    });
  }

  return new NextResponse(new Uint8Array(result.bytes), {
    status: 200,
    headers: {
      "Content-Type": result.contentType,
      "Cache-Control": "no-store, no-cache, must-revalidate",
      "X-Robots-Tag": "noindex",
    },
  });
}
