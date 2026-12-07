import { NextResponse } from "next/server";

interface InquiryPayload {
  intent: string;
  websiteStatus?: string;
  name: string;
  businessName: string;
  businessUrl?: string;
  country: string;
  industry: string;
  contactInfo?: string;
  planInterest: string;
  selectedFeatures?: string[];
  message: string;
  referralClient?: string;
  companyFax?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<InquiryPayload>;

    // Silent honeypot drop for bots
    if (body.companyFax && body.companyFax.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        referenceId: `ATECH-${Date.now().toString(36).toUpperCase()}`,
      });
    }

    const name = (body.name ?? "").trim();
    const businessName = (body.businessName ?? "").trim();
    const message = (body.message ?? "").trim();

    if (!name || !businessName || !message) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please fill in your name, business name, and your message.",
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
      businessUrl: (body.businessUrl ?? "").trim() || "None provided",
      country: (body.country ?? "Not specified").trim(),
      industry: (body.industry ?? "Bakery / SME").trim(),
      contactInfo: (body.contactInfo ?? "").trim() || "Via Instagram DM",
      planInterest: (body.planInterest ?? "Not decided yet").trim(),
      selectedFeatures,
      message,
      referralClient: (body.referralClient ?? "Direct").trim(),
    };

    // Optional webhook forwarding if configured in Vercel env vars
    const webhookUrl = process.env.INQUIRY_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            source: "Built by ATECH Website Form",
            ...record,
          }),
        });
      } catch (err) {
        console.error("[ATECH Webhook] Optional delivery failed:", err);
      }
    }

    console.info("[ATECH Inquiry Recorded]", JSON.stringify(record));

    return NextResponse.json({
      ok: true,
      referenceId: record.id,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to process your request right now. Please message our team directly on Instagram DM.",
      },
      { status: 500 }
    );
  }
}
