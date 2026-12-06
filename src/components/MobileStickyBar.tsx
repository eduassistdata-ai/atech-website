"use client";

import { MessageSquare } from "lucide-react";
import { ATECH_BRAND } from "@/data/atech";
import { scrollToSection } from "@/lib/scroll";
import { InstagramIcon } from "./Icons";

export function MobileStickyBar() {
  return (
    <div className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#E5BC41]/30 bg-[#0C0D10]/95 px-3 py-2.5 backdrop-blur-md lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => scrollToSection("contact-form")}
          className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#E5BC41] px-4 py-2.5 text-xs font-extrabold text-[#0C0D10] shadow"
        >
          <MessageSquare className="h-3.5 w-3.5" />
          Request Site / Edit
        </button>
        <a
          href={ATECH_BRAND.contact.instagramProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#E5BC41]/45 bg-[#171920] px-4 py-2.5 text-xs font-bold text-[#FAF7F2]"
        >
          <InstagramIcon className="h-3.5 w-3.5 text-[#E5BC41]" />
          DM {ATECH_BRAND.contact.instagramHandle}
        </a>
      </div>
    </div>
  );
}
