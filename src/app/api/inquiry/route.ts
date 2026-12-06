import { NextResponse } from "next/server";

interface InquiryPayload {
  intent: string;
  websiteStatus?: string;
  name: string;
  businessName: string;
  businessUrl?: string;
  country: string;
  industry: string;
  contactInfo: string;
  planInterest: string;
  selectedFeatures?: string[];
  message: string;
  referralClient?: string;
  companyFax?: string; // Honeypot field (must remain empty for real users)
}

// Server-only fallback decoded strictly on the server so the destination email
// is never exposed in client bundles, HTML, or network requests.
// Override via FORMSUBMIT_TARGET env var in Vercel (email or FormSubmit hash token).
const DEFAULT_TARGET_B64 = "aHB0b3VjaHBhZDUxOUBnbWFpbC5jb20=";

function getFormSubmitTarget(): string {
  const fromEnv =
    process.env.FORMSUBMIT_TARGET?.trim() ||
    process.env.INQUIRY_TO_EMAIL?.trim();
  if (fromEnv) return fromEnv;
  return Buffer.from(DEFAULT_TARGET_B64, "base64").toString("utf8");
}

function extractEmail(value: string): string | undefined {
  const match = value.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  return match ? match[0] : undefined;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<InquiryPayload>;

    // Silent honeypot drop for bots
    if (body.companyFax && body.companyFax.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        referenceId: `ATECH-${Date.now().toString(36).toUpperCase()}`,
        delivered: true,
      });
    }

    const name = (body.name ?? "").trim();
    const businessName = (body.businessName ?? "").trim();
    const contactInfo = (body.contactInfo ?? "").trim();
    const message = (body.message ?? "").trim();

    if (!name || !businessName || !contactInfo || !message) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Please fill in your name, business name, contact info, and message.",
        },
        { status: 400 }
      );
    }

    const selectedFeatures = Array.isArray(body.selectedFeatures)
      ? body.selectedFeatures
          .map((f) => String(f).trim())
          .filter(Boolean)
          .slice(0, 12)
      : [];

    const record = {
      id: `ATECH-${Date.now().toString(36).toUpperCase()}`,
      receivedAt: new Date().toISOString(),
      intent: (body.intent ?? "General Inquiry").trim(),
      websiteStatus: (body.websiteStatus ?? "Not specified").trim(),
      name,
      businessName,
      businessUrl: (body.businessUrl ?? "None provided").trim() || "None provided",
      country: (body.country ?? "Not specified").trim(),
      industry: (body.industry ?? "Bakery / SME").trim(),
      contactInfo,
      planInterest: (body.planInterest ?? "Not decided yet").trim(),
      selectedFeatures:
        selectedFeatures.length > 0 ? selectedFeatures.join(", ") : "None selected",
      message,
      referralClient: (body.referralClient ?? "Direct").trim(),
    };

    const target = getFormSubmitTarget();
    const originHeader =
      request.headers.get("origin") || "https://builtbyatech.vercel.app";
    const refererHeader =
      request.headers.get("referer") || "https://builtbyatech.vercel.app/";
    const visitorEmail = extractEmail(contactInfo);

    const formSubmitPayload: Record<string, string> = {
      _subject: `[Built by ATECH · ${record.intent}] ${record.businessName} (${record.country})`,
      _template: "table",
      _captcha: "false",
      Reference_ID: record.id,
      Request_Type: record.intent,
      Current_Website_Status: record.websiteStatus,
      Client_Name: record.name,
      Business_Name: record.businessName,
      Business_Social_or_URL: record.businessUrl,
      Industry: record.industry,
      Country: record.country,
      Reply_Contact: record.contactInfo,
      Selected_Plan: record.planInterest,
      Requested_Add_On_Features: record.selectedFeatures,
      Preview_Referral: record.referralClient,
      Message_Details: record.message,
      Submitted_At_UTC: record.receivedAt,
    };

    if (visitorEmail) {
      formSubmitPayload._replyto = visitorEmail;
    }

    let delivered = false;
    let activationPending = false;

    try {
      const fsRes = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(target)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Origin: originHeader,
            Referer: refererHeader,
            "User-Agent": "BuiltByATECH-Server/1.0",
          },
          body: JSON.stringify(formSubmitPayload),
        }
      );

      const fsText = await fsRes.text();
      if (fsRes.ok) {
        delivered = true;
        if (fsText.toLowerCase().includes("activation")) {
          activationPending = true;
        }
      } else {
        console.error("[ATECH FormSubmit] Non-OK response:", fsRes.status, fsText);
      }
    } catch (err) {
      console.error("[ATECH FormSubmit] Delivery error:", err);
    }

    // Optional secondary webhook (Slack/Discord/Make/Zapier) if configured
    const webhookUrl = process.env.INQUIRY_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      try {
        const whRes = await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            source: "Built by ATECH Website Form",
            ...record,
          }),
        });
        if (whRes.ok) delivered = true;
      } catch (err) {
        console.error("[ATECH Webhook] Delivery failed:", err);
      }
    }

    if (!delivered) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "We could not dispatch your request right now. Please try submitting again in a moment.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      referenceId: record.id,
      delivered,
      activationPending,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to process your request right now. Please try submitting again.",
      },
      { status: 500 }
    );
  }
}
