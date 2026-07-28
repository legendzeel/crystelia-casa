import { HeroSection } from "@/components/home/hero-section";
import {
  FeaturedCollection,
  EditorsChoice,
  ArtCategories,
  UniqueStory,
  CraftsmanshipPreview,
  LuxuryGallery,
  CustomerLove,
  InstagramGallery,
  FinalCTA,
} from "@/components/home/home-sections";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedCollection />
      <EditorsChoice />
      <ArtCategories />
      <UniqueStory />
      <CraftsmanshipPreview />
      <LuxuryGallery />
      <CustomerLove />
      <InstagramGallery />
      <FinalCTA />
    </>
  );
}
