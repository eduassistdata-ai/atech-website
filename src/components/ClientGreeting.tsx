"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function ClientBannerTextInner() {
  const params = useSearchParams();
  const raw = params.get("client")?.trim();
  const clientName = raw && raw.length <= 80 ? raw : null;

  if (clientName) {
    return (
      <span>
        Reviewing the preview built for{" "}
        <strong className="underline decoration-[#E5BC41]/60 underline-offset-2">
          {clientName}
        </strong>
        ?
      </span>
    );
  }
  return <span>Received a preview website from ATECH?</span>;
}

export function ClientBannerText() {
  return (
    <Suspense fallback={<span>Received a preview website from ATECH?</span>}>
      <ClientBannerTextInner />
    </Suspense>
  );
}

function ClientHeroGreetingInner() {
  const params = useSearchParams();
  const raw = params.get("client")?.trim();
  const clientName = raw && raw.length <= 80 ? raw : null;
  if (!clientName) return null;
  return (
    <>
      Welcome from <strong className="text-[#FAF7F2]">{clientName}</strong>!{" "}
    </>
  );
}

export function ClientHeroGreeting() {
  return (
    <Suspense fallback={null}>
      <ClientHeroGreetingInner />
    </Suspense>
  );
}
