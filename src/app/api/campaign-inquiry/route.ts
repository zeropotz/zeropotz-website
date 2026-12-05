import { NextResponse } from "next/server";
import { buildAppSignUpUrl, getAppOrigin, getDirectoryApiToken } from "@/lib/env";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const name = String(body.name || "").trim();
  const company = String(body.company || "").trim();
  const workEmail = String(body.workEmail || "").trim();
  const goal = String(body.goal || "").trim();
  const targetMarketOrLanguage = String(body.targetMarketOrLanguage || "").trim();
  const timeline = String(body.timeline || "").trim() || null;
  const budgetBand = String(body.budgetBand || "").trim() || null;
  const preferredCreatorSlug = String(body.preferredCreatorSlug || "").trim() || null;
  const preferredCreatorPublicId = String(body.preferredCreatorPublicId || "").trim() || null;
  const preferredCreatorName = String(body.preferredCreatorName || "").trim() || null;

  if (name.length < 2 || company.length < 2) {
    return NextResponse.json(
      { error: "Please enter your name and company name." },
      { status: 400 }
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail)) {
    return NextResponse.json({ error: "Please enter a valid work email." }, { status: 400 });
  }
  if (goal.length < 10 || targetMarketOrLanguage.length < 2) {
    return NextResponse.json(
      { error: "Please describe your campaign goal and target market or language." },
      { status: 400 }
    );
  }

  const token = getDirectoryApiToken();
  const fallbackAppUrl = buildAppSignUpUrl("brand");
  if (!token) {
    return NextResponse.json(
      {
        error: "Campaign intake is not configured yet. Please continue in the zeropotz app.",
        fallbackAppUrl,
      },
      { status: 503 }
    );
  }

  try {
    const upstream = await fetch(`${getAppOrigin()}/api/public-directory/v1/campaign-inquiry`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name,
        company,
        workEmail,
        goal,
        targetMarketOrLanguage,
        timeline,
        budgetBand,
        preferredCreatorSlug,
        preferredCreatorPublicId,
        preferredCreatorName,
      }),
      cache: "no-store",
    });

    if (!upstream.ok) {
      return NextResponse.json(
        {
          error:
            upstream.status === 404
              ? "Agency campaign intake endpoint is pending deployment on zeropotz-app. You can continue by creating a brand account in the app."
              : "Unable to submit your inquiry right now. Please try again or continue in the zeropotz app.",
          fallbackAppUrl,
        },
        { status: upstream.status >= 400 && upstream.status < 500 && upstream.status !== 404 ? 400 : 503 }
      );
    }

    const payload = (await upstream.json()) as Record<string, unknown>;
    return NextResponse.json(
      {
        ok: true,
        referenceCode: typeof payload.referenceCode === "string" ? payload.referenceCode : null,
      },
      { status: 201, headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      {
        error: "Unable to reach the zeropotz intake service right now.",
        fallbackAppUrl,
      },
      { status: 503 }
    );
  }
}
