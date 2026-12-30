/**
 * Institutional recognition marks for the SINGLE dedicated recognition band.
 * Never repeated elsewhere on the site or in the footer.
 */
export function DpiitEmblem() {
  return (
    <div className="flex items-center gap-5">
      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#C88816]/45 bg-[#FFFFFF]">
        <svg
          viewBox="0 0 64 64"
          className="h-11 w-11"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <circle cx="32" cy="32" r="25" stroke="#C88816" strokeWidth="1.4" strokeDasharray="3 3" />
          <circle cx="32" cy="32" r="17.5" stroke="#171411" strokeWidth="1.2" />
          <path d="M22 36L32 18L42 36H22Z" stroke="#C88816" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="32" cy="31" r="2.8" fill="#171411" />
          <line x1="20" y1="43" x2="44" y2="43" stroke="#171411" strokeWidth="1.4" />
        </svg>
      </div>
      <div className="font-display text-xl font-semibold tracking-[-0.02em] text-[#171411] sm:text-2xl">
        DPIIT – Recognised Startup
      </div>
    </div>
  );
}

export function ItntEmblem() {
  return (
    <div className="flex items-center gap-5">
      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#171411]/20 bg-[#FFFFFF]">
        <svg
          viewBox="0 0 64 64"
          className="h-11 w-11"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect x="12" y="12" width="40" height="40" rx="8" stroke="#171411" strokeWidth="1.4" />
          <path d="M21 40V26L32 20L43 26V40" stroke="#C88816" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M26 40V31H38V40" stroke="#171411" strokeWidth="1.4" />
          <circle cx="32" cy="25" r="2.4" fill="#E9B12A" />
        </svg>
      </div>
      <div className="font-display text-xl font-semibold tracking-[-0.02em] text-[#171411] sm:text-2xl">
        Incubated at iTNT Hub
      </div>
    </div>
  );
}
