export function AtechLogo({
  size = "md",
  showSub = false,
}: {
  size?: "sm" | "md" | "lg";
  showSub?: boolean;
}) {
  const badgeDims =
    size === "lg"
      ? "h-11 w-11 text-lg"
      : size === "sm"
      ? "h-8 w-8 text-xs"
      : "h-9 w-9 text-sm";

  const wordSize =
    size === "lg" ? "text-2xl" : size === "sm" ? "text-base" : "text-lg";

  return (
    <div className="inline-flex items-center gap-2.5">
      <span
        className={`inline-flex ${badgeDims} items-center justify-center rounded-xl border border-[#E5BC41]/40 bg-gradient-to-br from-[#E5BC41] via-[#F4D05C] to-[#C89B24] font-serif font-extrabold tracking-tight text-[#0C0D10] shadow-[0_0_24px_rgba(229,188,65,0.28)]`}
      >
        A
      </span>
      <div className="flex flex-col leading-none">
        <span
          className={`font-sans ${wordSize} font-extrabold tracking-[0.12em] text-[#FAF7F2]`}
        >
          BUILT BY <span className="text-[#E5BC41]">ATECH</span>
        </span>
        {showSub && (
          <span className="mt-1 text-[10px] font-semibold tracking-[0.18em] text-[#FAF7F2]/65 uppercase">
            Bakery &amp; SME Web Studio
          </span>
        )}
      </div>
    </div>
  );
}
