import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
      <p className="font-button text-[0.65rem] text-gold">404</p>
      <h1 className="mt-4 font-heading text-5xl text-charcoal md:text-7xl">
        Lost in the gallery
      </h1>
      <p className="mt-4 max-w-md text-soft-gray">
        This piece doesn&apos;t exist — or has already found its collector.
      </p>
      <Button asChild variant="gold" className="mt-10" magnetic>
        <Link href="/">Return Homee</Link>
      </Button>
    </div>
  );
}
