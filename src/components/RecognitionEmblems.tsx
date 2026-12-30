/**
 * Institutional recognition marks for the SINGLE dedicated recognition band.
 * Never repeated elsewhere on the site or in the footer.
 */
export function DpiitEmblem() {
  return (
    <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
      <img
        src="/assets/DPIIT.png"
        alt="DPIIT Startup India"
        className="h-14 w-auto shrink-0 object-contain object-center sm:h-16"
      />
      <div className="font-display text-lg font-semibold tracking-[-0.02em] text-[#171411] sm:text-xl">
        DPIIT – Recognised Startup
      </div>
    </div>
  );
}

export function ItntEmblem() {
  return (
    <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
      <img
        src="/assets/itnt.png"
        alt="iTNT Hub — Tamil Nadu Technology Hub"
        className="h-16 w-auto shrink-0 object-contain object-center sm:h-20"
      />
      <div className="font-display text-lg font-semibold tracking-[-0.02em] text-[#171411] sm:text-xl">
        Incubated at iTNT Hub
      </div>
    </div>
  );
}
