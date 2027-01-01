import { config as loadEnv } from "dotenv";
loadEnv({ path: ".env.local" });

import { inArray } from "drizzle-orm";
import { getDb } from "./index";
import {
  adminUsers,
  collections,
  settingStyles,
  products,
  pricingConfig,
  homepageSettings,
} from "./schema";
import {
  CATALOG_MEDIA,
  EDITORIAL_MEDIA,
  SETTING_STYLE_CATALOG,
} from "../lib/constants";
import {
  calculateDynamicPrice,
  getDefaultProductVariant,
} from "../lib/pricing";

const OLD_PLACEHOLDER_SLUGS = [
  "solstice-oval-solitaire-ring",
  "lumiere-hidden-halo-ring",
  "celeste-pave-eternity-band",
  "aura-bezel-diamond-studs",
  "aurelia-emerald-pendant-necklace",
  "vesper-four-prong-tennis-bracelet",
];

async function seed() {
  const db = getDb();
  console.log("Seeding rich TradeLyze catalog (ImageKit CDN)...");

  // 1. Initial owner admin
  await db
    .insert(adminUsers)
    .values({ email: "tradelyzetech@gmail.com", role: "owner" })
    .onConflictDoNothing({ target: adminUsers.email });

  // 2. Singleton pricing config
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
        "Complimentary insured express delivery across USA & Canada on orders over $500",
      announcementEnabled: true,
      heroConfig: {
        eyebrow: "IGI & GIA Certified Lab-Grown Diamonds",
        heading: "Pure White Light. Unmistakable Contrast.",
        subheading:
          "Architectural fine jewelry crafted in solid 14K, 18K gold, and 950 platinum — insured delivery across North America.",
        ctaLabel: "Explore Collection",
        ctaHref: "/shop",
        imageUrl: EDITORIAL_MEDIA.heroPoster,
      },
      visibleSettingStyles: [
        "4-prong",
        "6-prong",
        "bezel",
        "pave",
        "halo",
        "hidden-halo",
        "cathedral",
        "knife-edge",
        "tulip-setting",
        "micro-pave",
      ],
    })
    .onConflictDoUpdate({
      target: homepageSettings.id,
      set: {
        heroConfig: {
          eyebrow: "IGI & GIA Certified Lab-Grown Diamonds",
          heading: "Pure White Light. Unmistakable Contrast.",
          subheading:
            "Architectural fine jewelry crafted in solid 14K, 18K gold, and 950 platinum — insured delivery across North America.",
          ctaLabel: "Explore Collection",
          ctaHref: "/shop",
          imageUrl: EDITORIAL_MEDIA.heroPoster,
        },
        updatedAt: new Date(),
      },
    });

  // 4. Collections with real ImageKit cover photos
  const collectionSeed = [
    { name: "Engagement Rings", slug: "engagement-rings", coverImageUrl: CATALOG_MEDIA.p01White, sortOrder: 1 },
    { name: "Wedding Bands", slug: "wedding-bands", coverImageUrl: CATALOG_MEDIA.p03White, sortOrder: 2 },
    { name: "Earrings", slug: "earrings", coverImageUrl: CATALOG_MEDIA.p04White, sortOrder: 3 },
    { name: "Necklaces & Pendants", slug: "necklaces-pendants", coverImageUrl: CATALOG_MEDIA.p06Yellow, sortOrder: 4 },
    { name: "Bracelets", slug: "bracelets", coverImageUrl: CATALOG_MEDIA.p08Bracelet, sortOrder: 5 },
    { name: "Bridal Sets", slug: "bridal-sets", coverImageUrl: CATALOG_MEDIA.p10Bridal1, sortOrder: 6 },
  ];

  for (const col of collectionSeed) {
    await db
      .insert(collections)
      .values({
        name: col.name,
        slug: col.slug,
        description: `Certified lab-grown diamond ${col.name.toLowerCase()} crafted in solid recycled gold & platinum.`,
        coverImageUrl: col.coverImageUrl,
        isActive: true,
        sortOrder: col.sortOrder,
      })
      .onConflictDoUpdate({
        target: collections.slug,
        set: {
          coverImageUrl: col.coverImageUrl,
          sortOrder: col.sortOrder,
          updatedAt: new Date(),
        },
      });
  }

  const allCollections = await db.select().from(collections);
  const colId = new Map(allCollections.map((c) => [c.slug, c.id]));

  // 5. Setting Styles with real ImageKit studio photos
  for (let i = 0; i < SETTING_STYLE_CATALOG.length; i++) {
    const s = SETTING_STYLE_CATALOG[i];
    await db
      .insert(settingStyles)
      .values({
        name: s.name,
        slug: s.slug,
        imageUrl: s.image,
        isVisible: true,
        sortOrder: i + 1,
      })
      .onConflictDoUpdate({
        target: settingStyles.slug,
        set: {
          name: s.name,
          imageUrl: s.image,
          sortOrder: i + 1,
          updatedAt: new Date(),
        },
      });
  }

  // 6. Remove old image-less placeholders
  await db
    .delete(products)
    .where(inArray(products.slug, OLD_PLACEHOLDER_SLUGS));

  // 7. Rich 10-piece catalog with mirrored ImageKit photos & colour variants
  const richProducts = [
    {
      name: "Classic Oval Solitaire Ring",
      slug: "classic-oval-solitaire-ring",
      sku: "TLZ-RNG-101",
      styleNumber: "ST-101",
      description:
        "A timeless oval lab-grown diamond poised in a refined four-prong gallery, engineered for effortless light return and daily wear.",
      category: "Rings",
      settingStyle: "4-prong",
      collectionIds: [colId.get("engagement-rings")].filter(Boolean) as string[],
      seoTitle: "Classic Oval Lab-Grown Diamond Solitaire Ring",
      seoDescription:
        "Certified oval lab-grown diamond solitaire ring in 14K, 18K gold or 950 platinum. Insured USA & Canada delivery.",
      priceUsd: "1890.00",
      comparePriceUsd: "2290.00",
      metalType: "Gold",
      karat: "14K",
      weightGrams: "3.450",
      netGoldWeight: "3.050",
      diamondNetAmount: "1320.00",
      makingNetAmount: "260.00",
      otherNetAmount: "95.00",
      sizeOptions: ["4", "4.5", "5", "5.5", "6", "6.5", "7", "7.5", "8", "9"],
      colourOptions: ["White Gold|#E5E7EB", "Yellow Gold|#D4AF6A", "Rose Gold|#D69E8C"],
      availableKarats: ["14K", "18K", "Platinum"],
      colourVariants: [
        { name: "White Gold", hex: "#E5E7EB", images: [CATALOG_MEDIA.p01White, EDITORIAL_MEDIA.whyDiamondMacro] },
        { name: "Yellow Gold", hex: "#D4AF6A", images: [CATALOG_MEDIA.p01Yellow, EDITORIAL_MEDIA.craftSettingMacro] },
        { name: "Rose Gold", hex: "#D69E8C", images: [CATALOG_MEDIA.p02Rose, EDITORIAL_MEDIA.whyEverydayLuxury] },
      ],
      diamondWeightVariants: ["1.00 ct", "1.50 ct", "2.00 ct", "2.50 ct"],
      sizeWeightVariants: [
        { size: "4", netGoldWeight: 2.75 },
        { size: "4.5", netGoldWeight: 2.82 },
        { size: "5", netGoldWeight: 2.9 },
        { size: "5.5", netGoldWeight: 2.98 },
        { size: "6", netGoldWeight: 3.05 },
        { size: "6.5", netGoldWeight: 3.13 },
        { size: "7", netGoldWeight: 3.2 },
        { size: "7.5", netGoldWeight: 3.3 },
        { size: "8", netGoldWeight: 3.4 },
        { size: "9", netGoldWeight: 3.6 },
      ],
      diamondPriceMatrix: [
        { shape: "Oval", carat: "1.00 ct", diamondNetAmount: 820 },
        { shape: "Oval", carat: "1.50 ct", diamondNetAmount: 1320 },
        { shape: "Oval", carat: "2.00 ct", diamondNetAmount: 1850 },
        { shape: "Oval", carat: "2.50 ct", diamondNetAmount: 2450 },
      ],
      images: [CATALOG_MEDIA.p01White, CATALOG_MEDIA.p01Yellow, EDITORIAL_MEDIA.whyDiamondMacro],
      stockQuantity: 14,
      isFeatured: true,
      isActive: true,
    },
    {
      name: "Radiant Hidden Halo Engagement Ring",
      slug: "radiant-hidden-halo-ring",
      sku: "TLZ-RNG-102",
      styleNumber: "ST-102",
      description:
        "Architectural radiant-cut center stone encircled by a discreet micro-pavé hidden halo gallery for 360-degree brilliance.",
      category: "Rings",
      settingStyle: "hidden-halo",
      collectionIds: [colId.get("engagement-rings")].filter(Boolean) as string[],
      seoTitle: "Radiant Hidden Halo Lab-Grown Diamond Ring",
      seoDescription:
        "Radiant-cut lab-grown diamond engagement ring featuring a concealed micro-pavé halo collar.",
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
      sizeOptions: ["4", "4.5", "5", "5.5", "6", "6.5", "7", "7.5", "8"],
      colourOptions: ["Yellow Gold|#D4AF6A", "Rose Gold|#D69E8C", "White Gold|#E5E7EB"],
      availableKarats: ["14K", "18K", "Platinum"],
      colourVariants: [
        { name: "Yellow Gold", hex: "#D4AF6A", images: [CATALOG_MEDIA.p02Yellow, EDITORIAL_MEDIA.craftFinishedArtistry] },
        { name: "Rose Gold", hex: "#D69E8C", images: [CATALOG_MEDIA.p02Rose, EDITORIAL_MEDIA.whyEverydayLuxury] },
        { name: "White Gold", hex: "#E5E7EB", images: [CATALOG_MEDIA.p01White, EDITORIAL_MEDIA.certFolioRing] },
      ],
      diamondWeightVariants: ["1.25 ct", "1.50 ct", "2.00 ct"],
      sizeWeightVariants: [
        { size: "4", netGoldWeight: 3.1 },
        { size: "4.5", netGoldWeight: 3.18 },
        { size: "5", netGoldWeight: 3.26 },
        { size: "5.5", netGoldWeight: 3.34 },
        { size: "6", netGoldWeight: 3.42 },
        { size: "6.5", netGoldWeight: 3.5 },
        { size: "7", netGoldWeight: 3.58 },
        { size: "7.5", netGoldWeight: 3.68 },
        { size: "8", netGoldWeight: 3.78 },
      ],
      diamondPriceMatrix: [
        { shape: "Radiant", carat: "1.25 ct", diamondNetAmount: 1180 },
        { shape: "Radiant", carat: "1.50 ct", diamondNetAmount: 1520 },
        { shape: "Radiant", carat: "2.00 ct", diamondNetAmount: 2120 },
      ],
      images: [CATALOG_MEDIA.p02Yellow, CATALOG_MEDIA.p02Rose, EDITORIAL_MEDIA.craftFinishedArtistry],
      stockQuantity: 9,
      isFeatured: true,
      isActive: true,
    },
    {
      name: "Baguette Channel Eternity Band",
      slug: "baguette-channel-eternity-band",
      sku: "TLZ-BND-103",
      styleNumber: "ST-103",
      description:
        "Precision step-cut baguette lab-grown diamonds aligned flush inside a sleek low-profile platinum or gold channel.",
      category: "Rings",
      settingStyle: "flush",
      collectionIds: [colId.get("wedding-bands")].filter(Boolean) as string[],
      seoTitle: "Baguette Channel Lab-Grown Diamond Eternity Band",
      seoDescription:
        "Seamless step-cut baguette eternity wedding band crafted for modern stacking.",
      priceUsd: "1050.00",
      comparePriceUsd: "1290.00",
      metalType: "Gold",
      karat: "14K",
      weightGrams: "2.650",
      netGoldWeight: "2.400",
      otherDiamondWeight: "0.850",
      diamondNetAmount: "650.00",
      makingNetAmount: "210.00",
      otherNetAmount: "50.00",
      sizeOptions: ["4", "4.5", "5", "5.5", "6", "6.5", "7", "7.5", "8"],
      colourOptions: ["White Gold|#E5E7EB", "Yellow Gold|#D4AF6A"],
      availableKarats: ["14K", "18K", "Platinum"],
      diamondWeightVariants: ["0.50 ctw", "0.75 ctw", "1.00 ctw"],
      sizeWeightVariants: [
        { size: "4", netGoldWeight: 2.1 },
        { size: "4.5", netGoldWeight: 2.18 },
        { size: "5", netGoldWeight: 2.25 },
        { size: "5.5", netGoldWeight: 2.33 },
        { size: "6", netGoldWeight: 2.4 },
        { size: "6.5", netGoldWeight: 2.48 },
        { size: "7", netGoldWeight: 2.55 },
        { size: "7.5", netGoldWeight: 2.65 },
        { size: "8", netGoldWeight: 2.75 },
      ],
      diamondPriceMatrix: [
        { shape: "Baguette", carat: "0.50 ctw", diamondNetAmount: 480 },
        { shape: "Baguette", carat: "0.75 ctw", diamondNetAmount: 650 },
        { shape: "Baguette", carat: "1.00 ctw", diamondNetAmount: 890 },
      ],
      images: [CATALOG_MEDIA.p03White, EDITORIAL_MEDIA.learnDiamondAnatomy],
      stockQuantity: 15,
      isFeatured: true,
      isActive: true,
    },
    {
      name: "Three-Prong Diamond Stud Earrings",
      slug: "three-prong-diamond-studs",
      sku: "TLZ-EAR-104",
      styleNumber: "ST-104",
      description:
        "Matched round brilliant lab-grown diamond studs set in minimalist three-prong martini baskets with screw-back security.",
      category: "Earrings",
      settingStyle: "3-prong",
      collectionIds: [colId.get("earrings")].filter(Boolean) as string[],
      seoTitle: "Three-Prong Lab-Grown Diamond Stud Earrings",
      seoDescription:
        "Certified round lab-grown diamond martini stud earrings in 14K, 18K gold and platinum.",
      priceUsd: "1190.00",
      comparePriceUsd: "1420.00",
      metalType: "Gold",
      karat: "14K",
      weightGrams: "2.100",
      netGoldWeight: "1.900",
      diamondNetAmount: "820.00",
      makingNetAmount: "180.00",
      otherNetAmount: "45.00",
      sizeOptions: ["Screw Back", "Push Back"],
      colourOptions: ["White Gold|#E5E7EB", "Yellow Gold|#D4AF6A", "Rose Gold|#D69E8C"],
      availableKarats: ["14K", "18K", "Platinum"],
      diamondWeightVariants: ["1.00 ctw", "1.50 ctw", "2.00 ctw"],
      sizeWeightVariants: [
        { size: "Screw Back", netGoldWeight: 1.9 },
        { size: "Push Back", netGoldWeight: 1.65 },
      ],
      diamondPriceMatrix: [
        { shape: "Round", carat: "1.00 ctw", diamondNetAmount: 620 },
        { shape: "Round", carat: "1.50 ctw", diamondNetAmount: 820 },
        { shape: "Round", carat: "2.00 ctw", diamondNetAmount: 1190 },
      ],
      images: [CATALOG_MEDIA.p04White, EDITORIAL_MEDIA.whyCraftInspection],
      stockQuantity: 18,
      isFeatured: true,
      isActive: true,
    },
    {
      name: "Pear Halo Statement Ring",
      slug: "pear-halo-statement-ring",
      sku: "TLZ-RNG-105",
      styleNumber: "ST-105",
      description:
        "Luminous pear-cut lab-grown diamond framed by a delicate hand-set halo that magnifies presence and sparkle.",
      category: "Rings",
      settingStyle: "halo",
      collectionIds: [colId.get("engagement-rings")].filter(Boolean) as string[],
      seoTitle: "Pear Halo Lab-Grown Diamond Ring",
      seoDescription:
        "Dramatic pear-cut lab-grown diamond halo engagement ring in recycled gold.",
      priceUsd: "2290.00",
      comparePriceUsd: "2750.00",
      metalType: "Gold",
      karat: "18K",
      weightGrams: "4.100",
      netGoldWeight: "3.550",
      diamondNetAmount: "1620.00",
      makingNetAmount: "340.00",
      otherNetAmount: "110.00",
      sizeOptions: ["4.5", "5", "5.5", "6", "6.5", "7", "7.5", "8"],
      colourOptions: ["Yellow Gold|#D4AF6A", "White Gold|#E5E7EB"],
      availableKarats: ["14K", "18K"],
      diamondWeightVariants: ["1.50 ct", "2.00 ct", "2.50 ct"],
      sizeWeightVariants: [
        { size: "4.5", netGoldWeight: 3.3 },
        { size: "5", netGoldWeight: 3.38 },
        { size: "5.5", netGoldWeight: 3.47 },
        { size: "6", netGoldWeight: 3.55 },
        { size: "6.5", netGoldWeight: 3.65 },
        { size: "7", netGoldWeight: 3.75 },
        { size: "7.5", netGoldWeight: 3.85 },
        { size: "8", netGoldWeight: 3.95 },
      ],
      diamondPriceMatrix: [
        { shape: "Pear", carat: "1.50 ct", diamondNetAmount: 1380 },
        { shape: "Pear", carat: "2.00 ct", diamondNetAmount: 1620 },
        { shape: "Pear", carat: "2.50 ct", diamondNetAmount: 2150 },
      ],
      images: [CATALOG_MEDIA.p05Yellow, EDITORIAL_MEDIA.certGirdleLoupe],
      stockQuantity: 7,
      isFeatured: true,
      isActive: true,
    },
    {
      name: "Bezel Solitaire Diamond Necklace",
      slug: "bezel-solitaire-necklace",
      sku: "TLZ-NCK-106",
      styleNumber: "ST-106",
      description:
        "Minimalist bezel-encased lab-grown diamond suspended along a fluid adjustable 16–18 inch fine chain.",
      category: "Necklaces",
      settingStyle: "bezel",
      collectionIds: [colId.get("necklaces-pendants")].filter(Boolean) as string[],
      seoTitle: "Bezel Solitaire Lab-Grown Diamond Necklace",
      seoDescription:
        "Modern bezel-set lab-grown diamond necklace crafted for effortless layering.",
      priceUsd: "990.00",
      comparePriceUsd: "1200.00",
      metalType: "Gold",
      karat: "14K",
      weightGrams: "2.850",
      netGoldWeight: "2.600",
      diamondNetAmount: "640.00",
      makingNetAmount: "170.00",
      otherNetAmount: "45.00",
      sizeOptions: ["16 in", "18 in"],
      colourOptions: ["Yellow Gold|#D4AF6A", "White Gold|#E5E7EB"],
      availableKarats: ["14K", "18K"],
      diamondWeightVariants: ["0.50 ct", "0.75 ct", "1.00 ct"],
      sizeWeightVariants: [
        { size: "16 in", netGoldWeight: 2.6 },
        { size: "18 in", netGoldWeight: 2.95 },
      ],
      diamondPriceMatrix: [
        { shape: "Round", carat: "0.50 ct", diamondNetAmount: 420 },
        { shape: "Round", carat: "0.75 ct", diamondNetAmount: 640 },
        { shape: "Round", carat: "1.00 ct", diamondNetAmount: 890 },
      ],
      images: [CATALOG_MEDIA.p06Yellow, EDITORIAL_MEDIA.whyEverydayLuxury],
      stockQuantity: 11,
      isFeatured: true,
      isActive: true,
    },
    {
      name: "Emerald-Cut Drop Pendant",
      slug: "emerald-cut-drop-pendant",
      sku: "TLZ-PND-107",
      styleNumber: "ST-107",
      description:
        "Architectural step-cut emerald diamond pendant presenting clean hall-of-mirrors clarity against the collarbone.",
      category: "Pendants",
      settingStyle: "4-prong",
      collectionIds: [colId.get("necklaces-pendants")].filter(Boolean) as string[],
      seoTitle: "Emerald-Cut Lab-Grown Diamond Pendant",
      seoDescription:
        "Step-cut emerald lab-grown diamond pendant necklace with IGI certification.",
      priceUsd: "1290.00",
      comparePriceUsd: "1550.00",
      metalType: "Gold",
      karat: "14K",
      weightGrams: "2.750",
      netGoldWeight: "2.550",
      diamondNetAmount: "860.00",
      makingNetAmount: "210.00",
      otherNetAmount: "55.00",
      sizeOptions: ["16 in", "18 in"],
      colourOptions: ["White Gold|#E5E7EB", "Yellow Gold|#D4AF6A"],
      availableKarats: ["14K", "18K"],
      diamondWeightVariants: ["0.75 ct", "1.00 ct", "1.50 ct"],
      sizeWeightVariants: [
        { size: "16 in", netGoldWeight: 2.55 },
        { size: "18 in", netGoldWeight: 2.85 },
      ],
      diamondPriceMatrix: [
        { shape: "Emerald", carat: "0.75 ct", diamondNetAmount: 620 },
        { shape: "Emerald", carat: "1.00 ct", diamondNetAmount: 860 },
        { shape: "Emerald", carat: "1.50 ct", diamondNetAmount: 1320 },
      ],
      images: [CATALOG_MEDIA.p07Pendant, EDITORIAL_MEDIA.learnMetalAlloys],
      stockQuantity: 10,
      isFeatured: true,
      isActive: true,
    },
    {
      name: "Four-Prong Tennis Bracelet",
      slug: "four-prong-tennis-bracelet",
      sku: "TLZ-BRC-108",
      styleNumber: "ST-108",
      description:
        "Fluid line bracelet crafted with matched round brilliant lab-grown diamonds and double-safety box clasp.",
      category: "Bracelets",
      settingStyle: "4-prong",
      collectionIds: [colId.get("bracelets")].filter(Boolean) as string[],
      seoTitle: "Four-Prong Lab-Grown Diamond Tennis Bracelet",
      seoDescription:
        "Classic tennis bracelet with matched F-G VS1 lab-grown diamonds.",
      priceUsd: "2890.00",
      comparePriceUsd: "3450.00",
      metalType: "Gold",
      karat: "14K",
      weightGrams: "8.200",
      netGoldWeight: "7.200",
      diamondNetAmount: "1980.00",
      makingNetAmount: "420.00",
      otherNetAmount: "90.00",
      sizeOptions: ["6.5 in", "7.0 in", "7.5 in"],
      colourOptions: ["White Gold|#E5E7EB", "Yellow Gold|#D4AF6A"],
      availableKarats: ["14K", "18K"],
      diamondWeightVariants: ["3.00 ctw", "4.00 ctw", "5.00 ctw"],
      sizeWeightVariants: [
        { size: "6.5 in", netGoldWeight: 6.7 },
        { size: "7.0 in", netGoldWeight: 7.2 },
        { size: "7.5 in", netGoldWeight: 7.7 },
      ],
      diamondPriceMatrix: [
        { shape: "Round", carat: "3.00 ctw", diamondNetAmount: 1580 },
        { shape: "Round", carat: "4.00 ctw", diamondNetAmount: 1980 },
        { shape: "Round", carat: "5.00 ctw", diamondNetAmount: 2580 },
      ],
      images: [CATALOG_MEDIA.p08Bracelet, EDITORIAL_MEDIA.craftGoldsmithBench],
      stockQuantity: 6,
      isFeatured: true,
      isActive: true,
    },
    {
      name: "Sculpted Pavé Diamond Bangle",
      slug: "sculpted-pave-diamond-bangle",
      sku: "TLZ-BNG-109",
      styleNumber: "ST-109",
      description:
        "Hinged architectural oval bangle lined with continuous micro-pavé lab-grown diamonds and concealed double clasp.",
      category: "Bangles",
      settingStyle: "pave",
      collectionIds: [colId.get("bracelets")].filter(Boolean) as string[],
      seoTitle: "Sculpted Pavé Lab-Grown Diamond Bangle",
      seoDescription:
        "Modern hinged oval diamond bangle crafted in solid gold.",
      priceUsd: "2190.00",
      comparePriceUsd: "2650.00",
      metalType: "Gold",
      karat: "14K",
      weightGrams: "11.400",
      netGoldWeight: "10.200",
      diamondNetAmount: "1260.00",
      makingNetAmount: "340.00",
      otherNetAmount: "70.00",
      sizeOptions: ["Small", "Medium", "Large"],
      colourOptions: ["Yellow Gold|#D4AF6A", "White Gold|#E5E7EB", "Rose Gold|#D69E8C"],
      availableKarats: ["14K", "18K"],
      sizeWeightVariants: [
        { size: "Small", netGoldWeight: 9.4 },
        { size: "Medium", netGoldWeight: 10.2 },
        { size: "Large", netGoldWeight: 11.1 },
      ],
      images: [CATALOG_MEDIA.p09Bangle, EDITORIAL_MEDIA.aboutWear],
      stockQuantity: 5,
      isFeatured: false,
      isActive: true,
    },
    {
      name: "Signature Bridal Diamond Suite",
      slug: "signature-bridal-diamond-suite",
      sku: "TLZ-SET-110",
      styleNumber: "ST-110",
      description:
        "Curated bridal pairing uniting an heirloom solitaire centerpiece with a contour diamond wedding band crafted to nest seamlessly.",
      category: "Sets",
      settingStyle: "channel-set-solitaire",
      collectionIds: [colId.get("bridal-sets")].filter(Boolean) as string[],
      seoTitle: "Signature Bridal Lab-Grown Diamond Suite",
      seoDescription:
        "Matched engagement ring and wedding band bridal suite with certified lab-grown diamonds.",
      priceUsd: "3690.00",
      comparePriceUsd: "4390.00",
      metalType: "Gold",
      karat: "18K",
      weightGrams: "7.800",
      netGoldWeight: "6.900",
      diamondNetAmount: "2650.00",
      makingNetAmount: "460.00",
      otherNetAmount: "120.00",
      sizeOptions: ["4.5", "5", "5.5", "6", "6.5", "7", "7.5", "8"],
      colourOptions: ["White Gold|#E5E7EB", "Yellow Gold|#D4AF6A"],
      availableKarats: ["14K", "18K", "Platinum"],
      diamondWeightVariants: ["1.50 ctw", "2.00 ctw", "2.50 ctw"],
      sizeWeightVariants: [
        { size: "4.5", netGoldWeight: 6.35 },
        { size: "5", netGoldWeight: 6.55 },
        { size: "5.5", netGoldWeight: 6.72 },
        { size: "6", netGoldWeight: 6.9 },
        { size: "6.5", netGoldWeight: 7.1 },
        { size: "7", netGoldWeight: 7.3 },
        { size: "7.5", netGoldWeight: 7.5 },
        { size: "8", netGoldWeight: 7.75 },
      ],
      diamondPriceMatrix: [
        { shape: "Round", carat: "1.50 ctw", diamondNetAmount: 2150 },
        { shape: "Round", carat: "2.00 ctw", diamondNetAmount: 2650 },
        { shape: "Round", carat: "2.50 ctw", diamondNetAmount: 3290 },
      ],
      images: [CATALOG_MEDIA.p10Bridal1, CATALOG_MEDIA.p10Bridal2, CATALOG_MEDIA.microPaveWhite],
      stockQuantity: 4,
      isFeatured: false,
      isActive: true,
    },
  ];

  for (const prod of richProducts) {
    const defaultVariant = getDefaultProductVariant({
      karat: prod.karat,
      availableKarats: prod.availableKarats,
      sizeOptions: prod.sizeOptions,
      diamondWeightVariants: prod.diamondWeightVariants,
      diamondPriceMatrix: prod.diamondPriceMatrix,
    });
    const calculated = calculateDynamicPrice(
      {
        priceUsd: Number(prod.priceUsd),
        comparePriceUsd: Number(prod.comparePriceUsd),
        karat: prod.karat,
        netGoldWeight: Number(prod.netGoldWeight),
        diamondNetAmount: Number(prod.diamondNetAmount),
        makingNetAmount: Number(prod.makingNetAmount),
        otherNetAmount: Number(prod.otherNetAmount),
        taxPercentage: 0,
        sizeWeightVariants: prod.sizeWeightVariants,
        diamondPriceMatrix: prod.diamondPriceMatrix,
      },
      { rate999Usd: 95, defaultTaxPct: 0 },
      defaultVariant
    );
    const syncedPriceUsd = calculated.priceUsd.toFixed(2);
    const syncedCompareUsd = Math.max(
      Number(prod.comparePriceUsd),
      Math.round(calculated.priceUsd * 1.18)
    ).toFixed(2);

    await db
      .insert(products)
      .values({
        ...prod,
        priceUsd: syncedPriceUsd,
        comparePriceUsd: syncedCompareUsd,
      })
      .onConflictDoUpdate({
        target: products.slug,
        set: {
          name: prod.name,
          images: prod.images,
          colourVariants: prod.colourVariants || [],
          collectionIds: prod.collectionIds,
          settingStyle: prod.settingStyle,
          priceUsd: syncedPriceUsd,
          comparePriceUsd: syncedCompareUsd,
          netGoldWeight: prod.netGoldWeight,
          diamondNetAmount: prod.diamondNetAmount,
          makingNetAmount: prod.makingNetAmount,
          otherNetAmount: prod.otherNetAmount,
          karat: prod.karat,
          availableKarats: prod.availableKarats,
          sizeOptions: prod.sizeOptions,
          diamondWeightVariants: prod.diamondWeightVariants || [],
          sizeWeightVariants: prod.sizeWeightVariants || [],
          diamondPriceMatrix: prod.diamondPriceMatrix || [],
          updatedAt: new Date(),
        },
      });
  }

  console.log(`Rich seed complete: ${collectionSeed.length} collections, ${SETTING_STYLE_CATALOG.length} styles, ${richProducts.length} products.`);
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
