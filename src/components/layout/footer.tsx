"use client";

import dynamic from "next/dynamic";

const BubbleFooter = dynamic(
  () =>
    import("@/components/sections/bubble-footer").then(
      (mod) => mod.BubbleFooter
    ),
  { ssr: false }
);

export function Footer() {
  return (
    <footer
      id="footer"
      aria-label="Contact & Footer"
      className="relative bg-[#F5F0E6] pt-4 pb-8"
    >
      <BubbleFooter />
    </footer>
  );
}
