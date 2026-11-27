"use client";

import { useState } from "react";
import { APPLY_HREF } from "./nav";

const CODE = "GODIYA30";

// promo strip above the header: click the code to copy it. Scrolls away with
// the page, so the sticky mobile header takes over the top as usual.
export default function DiscountBanner() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard blocked: the code stays visible to type in by hand
    }
  };

  return (
    <aside
      aria-label="Discount offer"
      className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 bg-[#FDC97A] px-[var(--pad)] py-[10px] text-center text-[clamp(14px,1.15vw,18px)] font-semibold text-black"
    >
      <span>Get 30% off Built, Not Prompted with code</span>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy discount code ${CODE}`}
        className="cursor-pointer appearance-none rounded-[2px] border-[1.5px] border-dashed border-black bg-white px-[10px] py-[4px] font-bold tracking-[0.04em] text-black"
      >
        {CODE}
      </button>
      <span aria-live="polite" className="sr-only">
        {copied ? "Code copied" : ""}
      </span>
      <a
        href={APPLY_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className="text-black underline underline-offset-4"
      >
        {copied ? "Copied. Get the course" : "Get the course"}
      </a>
    </aside>
  );
}
