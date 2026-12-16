"use client";

import dynamic from "next/dynamic";

const GlobalEarthBackground = dynamic(
  () => import("@/components/background/GlobalEarthBackground"),
  { ssr: false }
);

export default function GlobalEarthBackgroundClient() {
  return <GlobalEarthBackground />;
}
