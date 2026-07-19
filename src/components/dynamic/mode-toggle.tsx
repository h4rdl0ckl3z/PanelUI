import dynamic from "next/dynamic";

export const ModeToggle = dynamic(
  () => import("@/components/mode-toggle").then((m) => ({
    default: m.ModeToggle,
  })),
  { ssr: false }
);