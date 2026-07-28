"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { EASE_LUXURY } from "@/lib/utils";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE_LUXURY }}
    >
      {children}
    </motion.div>
  );
}
