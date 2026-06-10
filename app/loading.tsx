export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#08060F] gap-6">
      {/* Aurora backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-[#D946EF]/15 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/3 right-1/3 w-[300px] h-[300px] bg-[#A855F7]/15 blur-[120px] rounded-full" />
      </div>

      {/* Spinner */}
      <div className="relative w-28 h-28">
        {/* Outer halo */}
        <div className="absolute inset-0 rounded-full blur-2xl bg-[#D946EF]/40 animate-pulse" />

        {/* Ring 1 */}
        <div
          className="absolute inset-0 rounded-full
                     border-[3px] border-white/5
                     border-r-[#D946EF] border-b-[#F0ABFC]
                     animate-spin"
          style={{ animationDuration: "2.4s" }}
        />

        {/* Ring 2 (reverse) */}
        <div
          className="absolute inset-1 rounded-full
                     border-[3px] border-white/5
                     border-t-[#A855F7]
                     animate-spin"
          style={{
            animationDuration: "1.8s",
            animationDirection: "reverse",
          }}
        />

        {/* Center dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-gradient-to-br from-[#D946EF] to-[#F0ABFC] shadow-[0_0_20px_rgba(217,70,239,0.9)] animate-pulse" />
        </div>
      </div>

      {/* Caption */}
      <p className="relative font-mono text-xs tracking-[0.4em] text-white/60 uppercase">
        <span className="text-[#D946EF]">$</span> loading hasindu.dev
        <span className="cursor-blink text-[#F0ABFC] ml-1">▌</span>
      </p>
    </div>
  );
}
