import {
  getAllActiveProducts,
  getFeaturedProducts,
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
  const [featuredProducts, allProducts] = await Promise.all([
    getFeaturedProducts(8),
    getAllActiveProducts(),
  ]);

  return (
    <div className="min-h-svh flex flex-col bg-pure-white">
      {/* 1. Editorial Hero */}
      <Hero />

      {/* 2. Imperial Plum Noir Provenance Strip */}
      <TrustBar />

      {/* 3. Signature Collection with Edit Lenses & Sliding Carousel */}
      <FeaturedProducts products={featuredProducts} />

      {/* 4. Velvet Noir High-Contrast Bespoke & Bridal Lookbook */}
      <BespokeLookbook />

      {/* 5. Pearl Editorial Category Cinema Stage */}
      <CategoryEditorialShowcase products={allProducts} />

      {/* 6. Sculpted Diamond Shapes */}
      <DiamondShapeBar />

      {/* 7. Architectural Setting Styles */}
      <SettingStyleShowcase />

      {/* 8. Imperial Plum Noir "Why Lab-Grown?" & Certification Proof */}
      <WhyLabGrown />

      {/* 9. Verified US & CA Collector Stories & Concierge Gateway */}
      <Testimonials />
    </div>
  );
}
