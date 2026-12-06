"use client";

import { MessageSquare, Tag } from "lucide-react";
import { scrollToSection } from "@/lib/scroll";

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
          Talk to Our Team
        </button>
        <button
          type="button"
          onClick={() => scrollToSection("pricing")}
          className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#E5BC41]/45 bg-[#171920] px-4 py-2.5 text-xs font-bold text-[#FAF7F2]"
        >
          <Tag className="h-3.5 w-3.5 text-[#E5BC41]" />
          See Pricing
        </button>
      </div>
    </div>
  );
}
