"use client";

import { useEffect } from "react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log client error safely
    console.error("[Namah Client Error Caught]:", error);
  }, [error]);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#FDFBF7] text-[#1E1B18] px-6 text-center select-none font-serif">
      <div className="max-w-md flex flex-col items-center space-y-6">
        <span className="text-xs uppercase tracking-[0.3em] text-[#8C7A6B]">
          Namah Experience
        </span>
        <h2 className="text-3xl md:text-4xl font-light tracking-wide text-[#2C241D]">
          Peace & Stillness
        </h2>
        <p className="text-sm md:text-base font-sans text-[#6B5E52] leading-relaxed">
          The sanctuary is momentarily refreshing its connection. Tap below to gently reload the experience.
        </p>
        <button
          onClick={() => reset()}
          className="mt-4 px-6 py-2.5 rounded-full border border-[#D5C7B7] text-xs font-sans tracking-widest uppercase hover:bg-[#EFE9DF] transition-all duration-300 active:scale-95 text-[#2C241D]"
        >
          Restore Journey
        </button>
      </div>
    </div>
  );
}
