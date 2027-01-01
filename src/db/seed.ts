import { config as loadEnv } from "dotenv";
loadEnv({ path: ".env.local" });

import { getDb } from "./index";
import {
  adminUsers,
  collections,
  settingStyles,
  products,
  pricingConfig,
  homepageSettings,
} from "./schema";

async function seed() {
  const db = getDb();

  console.log("Seeding TradeLyze database...");

  // 1. Initial owner admin
  await db
    .insert(adminUsers)
    .values({
      email: "tradelyzetech@gmail.com",
      role: "owner",
    })
    .onConflictDoNothing({ target: adminUsers.email });

  // 2. Singleton pricing config (USD basis + live CAD FX rate)
  await db
    .insert(pricingConfig)
    .values({
      id: 1,
      rate999Usd: "95.00",
      cadPerUsd: "1.3800",
      defaultTaxPct: "0.00",
      freeShippingThresholdUsd: "500.00",
      usShippingFeeUsd: "0.00",
      caShippingFeeUsd: "25.00",
      updatedBy: "seed",
    })
    .onConflictDoNothing({ target: pricingConfig.id });

  // 3. Singleton homepage settings
  await db
    .insert(homepageSettings)
    .values({
      id: 1,
      announcementText:
        "Complimentary insured express delivery to USA & Canada on orders over $500",
      announcementEnabled: true,
      heroConfig: {
        eyebrow: "IGI & GIA Certified Lab-Grown Diamonds",
        heading: "Modern Brilliance, Ethically Crafted",
        subheading:
          "Architectural fine jewelry designed for everyday luxury and heirloom moments across North America.",
        ctaLabel: "Explore Collection",
        ctaHref: "/shop",
      },
      visibleSettingStyles: [
        "4-prong",
        "6-prong",
        "bezel",
        "pave",
        "halo",
        "hidden-halo",
        "cathedral",
        "tulip-setting",
      ],
    })
    .onConflictDoNothing({ target: homepageSettings.id });

  // 4. Core collections
  const collectionSeed = [
    { name: "Engagement Rings", slug: "engagement-rings", sortOrder: 1 },
    { name: "Wedding Bands", slug: "wedding-bands", sortOrder: 2 },
    { name: "Earrings", slug: "earrings", sortOrder: 3 },
    { name: "Necklaces & Pendants", slug: "necklaces-pendants", sortOrder: 4 },
    { name: "Bracelets", slug: "bracelets", sortOrder: 5 },
    { name: "Bridal Sets", slug: "bridal-sets", sortOrder: 6 },
  ];

  await db
    .insert(collections)
    .values(
      collectionSeed.map((c) => ({
        name: c.name,
        slug: c.slug,
        description: `Certified lab-grown diamond ${c.name.toLowerCase()} crafted for timeless brilliance.`,
        isActive: true,
        sortOrder: c.sortOrder,
      }))
    )
    .onConflictDoNothing({ target: collections.slug });

  const allCollections = await db.select().from(collections);
  const collectionIdBySlug = new Map(allCollections.map((c) => [c.slug, c.id]));

  // 5. Core setting styles
  const styleSeed = [
    { name: "4 Prong", slug: "4-prong", sortOrder: 1 },
    { name: "6 Prong", slug: "6-prong", sortOrder: 2 },
    { name: "Bezel", slug: "bezel", sortOrder: 3 },
    { name: "Pavé", slug: "pave", sortOrder: 4 },
    { name: "Halo", slug: "halo", sortOrder: 5 },
    { name: "Hidden Halo", slug: "hidden-halo", sortOrder: 6 },
    { name: "Cathedral", slug: "cathedral", sortOrder: 7 },
    { name: "Tulip Setting", slug: "tulip-setting", sortOrder: 8 },
    { name: "Split Shank", slug: "split-shank", sortOrder: 9 },
    { name: "Knife Edge", slug: "knife-edge", sortOrder: 10 },
  ];

  await db
    .insert(settingStyles)
    .values(
      styleSeed.map((s) => ({
        name: s.name,
        slug: s.slug,
        isVisible: true,
        sortOrder: s.sortOrder,
      }))
    )
    .onConflictDoNothing({ target: settingStyles.slug });

  // 6. Sample lab-grown diamond products (full dynamic pricing inputs; ImageKit URLs added in Phase 3/7)
  const sampleProducts = [
    {
      name: "Solstice Oval Solitaire Ring",
      slug: "solstice-oval-solitaire-ring",
      sku: "TLZ-RNG-001",
      styleNumber: "ST-101",
      description:
        "A refined oval lab-grown diamond set in a low-profile cathedral tulip mount with balanced brilliance.",
      category: "Rings",
      settingStyle: "tulip-setting",
      collectionIds: [collectionIdBySlug.get("engagement-rings")].filter(Boolean) as string[],
      seoTitle: "Solstice Oval Lab-Grown Diamond Solitaire Ring",
      seoDescription:
        "Shop the Solstice Oval Solitaire Ring in 14K, 18K gold or platinum with certified lab-grown diamonds.",
      priceUsd: "1890.00",
      comparePriceUsd: "2250.00",
      metalType: "Gold",
      karat: "14K",
      weightGrams: "3.450",
      netGoldWeight: "3.050",
      otherDiamondWeight: "0.000",
      diamondNetAmount: "1320.00",
      makingNetAmount: "260.00",
      otherNetAmount: "95.00",
      taxPercentage: "0.00",
      stoneType: "Lab-Grown Diamond",
      sizeOptions: ["4", "4.5", "5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9"],
      colourOptions: ["Yellow Gold|#D4AF6A", "White Gold|#E5E7EB", "Rose Gold|#D69E8C"],
      availableKarats: ["14K", "18K", "Platinum"],
      diamondWeightVariants: ["1.00 ct", "1.50 ct", "2.00 ct", "2.50 ct"],
      sizeWeightVariants: [
        { size: "5", netGoldWeight: 2.9 },
        { size: "6", netGoldWeight: 3.05 },
        { size: "7", netGoldWeight: 3.2 },
        { size: "8", netGoldWeight: 3.4 },
      ],
      diamondPriceMatrix: [
        { shape: "Oval", carat: "1.00 ct", diamondNetAmount: 820 },
        { shape: "Oval", carat: "1.50 ct", diamondNetAmount: 1320 },
        { shape: "Oval", carat: "2.00 ct", diamondNetAmount: 1850 },
        { shape: "Oval", carat: "2.50 ct", diamondNetAmount: 2450 },
      ],
      stockQuantity: 12,
      isFeatured: true,
      isActive: true,
    },
    {
      name: "Lumiere Hidden Halo Engagement Ring",
      slug: "lumiere-hidden-halo-ring",
      sku: "TLZ-RNG-002",
      styleNumber: "ST-102",
      description:
        "Signature hidden halo gallery with micro-pavé collar designed to illuminate every angle.",
      category: "Rings",
      settingStyle: "hidden-halo",
      collectionIds: [collectionIdBySlug.get("engagement-rings")].filter(Boolean) as string[],
      seoTitle: "Lumiere Hidden Halo Lab-Grown Diamond Ring",
      seoDescription:
        "Certified hidden halo engagement ring with ethical lab-grown diamonds and insured US & Canada shipping.",
      priceUsd: "2150.00",
      comparePriceUsd: "2590.00",
      metalType: "Gold",
      karat: "14K",
      weightGrams: "3.900",
      netGoldWeight: "3.420",
      otherDiamondWeight: "0.240",
      diamondNetAmount: "1520.00",
      makingNetAmount: "310.00",
      otherNetAmount: "110.00",
      taxPercentage: "0.00",
      stoneType: "Lab-Grown Diamond",
      sizeOptions: ["4", "4.5", "5", "5.5", "6", "6.5", "7", "7.5", "8"],
      colourOptions: ["White Gold|#E5E7EB", "Yellow Gold|#D4AF6A", "Rose Gold|#D69E8C"],
      availableKarats: ["14K", "18K", "Platinum"],
      diamondWeightVariants: ["1.25 ct", "1.50 ct", "2.00 ct"],
      diamondPriceMatrix: [
        { shape: "Round", carat: "1.25 ct", diamondNetAmount: 1180, otherDiamondWeight: 0.24 },
        { shape: "Round", carat: "1.50 ct", diamondNetAmount: 1520, otherDiamondWeight: 0.24 },
        { shape: "Round", carat: "2.00 ct", diamondNetAmount: 2120, otherDiamondWeight: 0.24 },
      ],
      stockQuantity: 9,
      isFeatured: true,
      isActive: true,
    },
    {
      name: "Celeste Pavé Eternity Band",
      slug: "celeste-pave-eternity-band",
      sku: "TLZ-BND-001",
      styleNumber: "ST-201",
      description:
        "Continuous circle of F-G VS1 lab-grown diamonds secured in ultra-low shared prongs.",
      category: "Rings",
      settingStyle: "pave",
      collectionIds: [collectionIdBySlug.get("wedding-bands")].filter(Boolean) as string[],
      seoTitle: "Celeste Pavé Lab-Grown Diamond Eternity Band",
      seoDescription:
        "Minimalist eternity wedding band featuring seamless pavé-set lab-grown diamonds.",
      priceUsd: "980.00",
      comparePriceUsd: "1180.00",
      metalType: "Gold",
      karat: "14K",
      weightGrams: "2.350",
      netGoldWeight: "2.150",
      otherDiamondWeight: "0.850",
      diamondNetAmount: "590.00",
      makingNetAmount: "195.00",
      otherNetAmount: "50.00",
      taxPercentage: "0.00",
      stoneType: "Lab-Grown Diamond",
      sizeOptions: ["4", "4.5", "5", "5.5", "6", "6.5", "7", "7.5", "8"],
      colourOptions: ["White Gold|#E5E7EB", "Yellow Gold|#D4AF6A", "Rose Gold|#D69E8C"],
      availableKarats: ["14K", "18K"],
      diamondWeightVariants: ["0.50 ctw", "0.85 ctw", "1.25 ctw"],
      stockQuantity: 15,
      isFeatured: true,
      isActive: true,
    },
    {
      name: "Aura Bezel Diamond Stud Earrings",
      slug: "aura-bezel-diamond-studs",
      sku: "TLZ-EAR-001",
      styleNumber: "ST-301",
      description:
        "Modern full-bezel lab-grown diamond studs crafted for effortless daily wear and maximum light return.",
      category: "Earrings",
      settingStyle: "bezel",
      collectionIds: [collectionIdBySlug.get("earrings")].filter(Boolean) as string[],
      seoTitle: "Aura Bezel Lab-Grown Diamond Stud Earrings",
      seoDescription:
        "Sleek bezel-set lab-grown diamond stud earrings with screw-back security.",
      priceUsd: "1190.00",
      comparePriceUsd: "1420.00",
      metalType: "Gold",
      karat: "14K",
      weightGrams: "2.100",
      netGoldWeight: "1.900",
      otherDiamondWeight: "0.000",
      diamondNetAmount: "820.00",
      makingNetAmount: "180.00",
      otherNetAmount: "45.00",
      taxPercentage: "0.00",
      stoneType: "Lab-Grown Diamond",
      sizeOptions: ["1.00 ctw", "1.50 ctw", "2.00 ctw"],
      colourOptions: ["Yellow Gold|#D4AF6A", "White Gold|#E5E7EB", "Rose Gold|#D69E8C"],
      availableKarats: ["14K", "18K"],
      diamondWeightVariants: ["1.00 ctw", "1.50 ctw", "2.00 ctw"],
      stockQuantity: 18,
      isFeatured: true,
      isActive: true,
    },
    {
      name: "Aurelia Emerald-Cut Pendant Necklace",
      slug: "aurelia-emerald-pendant-necklace",
      sku: "TLZ-NCK-001",
      styleNumber: "ST-401",
      description:
        "Step-cut emerald lab-grown diamond suspended from an adjustable 16–18 inch fine cable chain.",
      category: "Necklaces",
      settingStyle: "4-prong",
      collectionIds: [collectionIdBySlug.get("necklaces-pendants")].filter(Boolean) as string[],
      seoTitle: "Aurelia Emerald-Cut Lab-Grown Diamond Pendant",
      seoDescription:
        "Architectural emerald-cut diamond pendant necklace crafted in solid recycled gold.",
      priceUsd: "1290.00",
      comparePriceUsd: "1550.00",
      metalType: "Gold",
      karat: "14K",
      weightGrams: "2.750",
      netGoldWeight: "2.550",
      otherDiamondWeight: "0.000",
      diamondNetAmount: "860.00",
      makingNetAmount: "210.00",
      otherNetAmount: "55.00",
      taxPercentage: "0.00",
      stoneType: "Lab-Grown Diamond",
      sizeOptions: ["16 in", "18 in"],
      colourOptions: ["Yellow Gold|#D4AF6A", "White Gold|#E5E7EB"],
      availableKarats: ["14K", "18K"],
      diamondWeightVariants: ["0.75 ct", "1.00 ct", "1.50 ct"],
      stockQuantity: 10,
      isFeatured: true,
      isActive: true,
    },
    {
      name: "Vesper Four-Prong Tennis Bracelet",
      slug: "vesper-four-prong-tennis-bracelet",
      sku: "TLZ-BRC-001",
      styleNumber: "ST-501",
      description:
        "Fluid line bracelet featuring matched round brilliant lab-grown diamonds and double-safety box clasp.",
      category: "Bracelets",
      settingStyle: "4-prong",
      collectionIds: [collectionIdBySlug.get("bracelets")].filter(Boolean) as string[],
      seoTitle: "Vesper Lab-Grown Diamond Tennis Bracelet",
      seoDescription:
        "Classic 4-prong diamond tennis bracelet with insured US & Canada shipping.",
      priceUsd: "2890.00",
      comparePriceUsd: "3450.00",
      metalType: "Gold",
      karat: "14K",
      weightGrams: "8.200",
      netGoldWeight: "7.200",
      otherDiamondWeight: "0.000",
      diamondNetAmount: "1980.00",
      makingNetAmount: "420.00",
      otherNetAmount: "90.00",
      taxPercentage: "0.00",
      stoneType: "Lab-Grown Diamond",
      sizeOptions: ["6.5 in", "7.0 in", "7.5 in"],
      colourOptions: ["White Gold|#E5E7EB", "Yellow Gold|#D4AF6A"],
      availableKarats: ["14K", "18K"],
      diamondWeightVariants: ["3.00 ctw", "4.00 ctw", "5.00 ctw"],
      stockQuantity: 6,
      isFeatured: true,
      isActive: true,
    },
  ];

  await db
    .insert(products)
    .values(sampleProducts)
    .onConflictDoNothing({ target: products.slug });

  console.log("Seed completed successfully.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
