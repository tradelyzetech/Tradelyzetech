import {
  getActiveCollections,
  getAllActiveProducts,
  getVisibleSettingStyles,
} from "@/lib/catalog";
import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { BespokeLookbook } from "@/components/home/BespokeLookbook";
import { CategoryEditorialShowcase } from "@/components/home/CategoryEditorialShowcase";
import { DiamondShapeBar } from "@/components/home/DiamondShapeBar";
import { SettingStyleShowcase } from "@/components/home/SettingStyleShowcase";
import { WhyLabGrown } from "@/components/home/WhyLabGrown";
import { Testimonials } from "@/components/home/Testimonials";

export const revalidate = 300;

export default async function HomePage() {
  const [products, collections, settingStyles] = await Promise.all([
    getAllActiveProducts(),
    getActiveCollections(),
    getVisibleSettingStyles(),
  ]);

  return (
    <div className="bg-pure-white text-ink">
      {/* 1. Full-Bleed Atelier Film (ImageKit CDN + Backup Poster) */}
      <Hero />

      {/* 2. Imperial Plum Noir Provenance Strip */}
      <TrustBar />

      {/* 3. Signature Collection with Interactive Edit Lenses & Metal Swatches */}
      <FeaturedProducts products={products} />

      {/* 4. Velvet Noir High-Contrast Bespoke & Bridal Lookbook */}
      <BespokeLookbook />

      {/* 5. Cool Pearl Editorial Category Gallery */}
      <CategoryEditorialShowcase collections={collections} />

      {/* 6. Sculpted Diamond Shapes (12 Silhouettes) */}
      <DiamondShapeBar />

      {/* 7. Architectural Setting Styles (ImageKit Studio Cards) */}
      <SettingStyleShowcase styles={settingStyles} />

      {/* 8. Imperial Plum Noir "Why Lab-Grown?" & Certification Proof */}
      <WhyLabGrown />

      {/* 9. Verified USA & Canada Collector Stories + Concierge Gateway */}
      <Testimonials />
    </div>
  );
}
