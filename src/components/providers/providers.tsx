"use client";

import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { CustomCursor } from "@/components/providers/custom-cursor";
import { PageLoader } from "@/components/providers/page-loader";
import { PageTransition } from "@/components/providers/page-transition";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScrollProvider>
      <PageLoader />
      <CustomCursor />
      <PageTransition>{children}</PageTransition>
    </SmoothScrollProvider>
  );
}
