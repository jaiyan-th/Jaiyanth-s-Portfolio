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
    <footer id="footer" aria-label="Contact and footer">
      <BubbleFooter />
    </footer>
  );
}
