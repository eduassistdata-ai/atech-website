import { NextResponse } from "next/server";

interface InquiryPayload {
  intent: string;
  name: string;
  businessName: string;
  country: string;
  industry: string;
  contactInfo: string;
  planInterest: string;
  message: string;
  referralClient?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<InquiryPayload>;

    const name = (body.name ?? "").trim();
    const businessName = (body.businessName ?? "").trim();
    const message = (body.message ?? "").trim();

    if (!name || !businessName || !message) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please fill in your name, business name, and message.",
        },
        { status: 400 }
      );
    }

    const record = {
      id: `ATECH-${Date.now().toString(36).toUpperCase()}`,
      receivedAt: new Date().toISOString(),
      intent: (body.intent ?? "General Inquiry").trim(),
      name,
      businessName,
      country: (body.country ?? "Not specified").trim(),
      industry: (body.industry ?? "Bakery / SME").trim(),
      contactInfo: (body.contactInfo ?? "Not provided").trim(),
      planInterest: (body.planInterest ?? "Not decided yet").trim(),
      message,
      referralClient: (body.referralClient ?? "Direct").trim(),
    };

    let deliveredViaWebhook = false;

    const webhookUrl = process.env.INQUIRY_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      try {
        const res = await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            source: "ATECH Website Form",
            ...record,
          }),
        });
        deliveredViaWebhook = res.ok;
      } catch (err) {
        console.error("[ATECH Inquiry] Webhook delivery failed:", err);
      }
    }

    const resendKey = process.env.RESEND_API_KEY?.trim();
    const toEmail = process.env.INQUIRY_TO_EMAIL?.trim();
    if (resendKey && toEmail) {
      try {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "ATECH Inquiries <onboarding@resend.dev>",
            to: [toEmail],
            subject: `[ATECH ${record.intent}] ${record.businessName} (${record.country})`,
            text: [
              `Reference: ${record.id}`,
              `Intent: ${record.intent}`,
              `Name: ${record.name}`,
              `Business: ${record.businessName}`,
              `Industry: ${record.industry}`,
              `Country: ${record.country}`,
              `Contact: ${record.contactInfo}`,
              `Plan Interest: ${record.planInterest}`,
              `Preview Referral: ${record.referralClient}`,
              "",
              "Message / Requested Changes:",
              record.message,
            ].join("\n"),
          }),
        });
        deliveredViaWebhook = true;
      } catch (err) {
        console.error("[ATECH Inquiry] Resend email failed:", err);
      }
    }

    console.info("[ATECH Inquiry Recorded]", JSON.stringify(record));

    return NextResponse.json({
      ok: true,
      referenceId: record.id,
      deliveredViaWebhook,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to process your request right now. Please try submitting again.",
      },
      { status: 500 }
    );
  }
}
