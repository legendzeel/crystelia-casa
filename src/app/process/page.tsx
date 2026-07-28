import type { Metadata } from "next";
import { ProcessTimeline } from "@/components/process/process-timeline";

export const metadata: Metadata = {
  title: "Process",
  description:
    "Discover the ten-step Crystelia Casa ritual — from concept and pigment to pouring, curing, and delivery.",
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  return <ProcessTimeline />;
}
