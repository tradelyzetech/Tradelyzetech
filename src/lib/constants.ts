export const IMAGEKIT_BASE = (
  process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT ||
  "https://ik.imagekit.io/Tradelyzetech"
).replace(/\/+$/, "");

export const MEDIA_BASE = `${IMAGEKIT_BASE}/tradelyze`;

export const EDITORIAL_MEDIA = {
  heroVideo: `${MEDIA_BASE}/editorial/hero-atelier-emerald.mp4`,
  heroPoster: `${MEDIA_BASE}/editorial/hero-atelier-emerald-poster.jpg`,
  aboutAtelierStory: `${MEDIA_BASE}/editorial/about-atelier-story.jpg`,
  aboutWear: `${MEDIA_BASE}/editorial/about-us-editorial-wear.jpg`,
  certFolioRing: `${MEDIA_BASE}/editorial/cert-folio-ring.jpg`,
  certGirdleLoupe: `${MEDIA_BASE}/editorial/cert-girdle-loupe.jpg`,
  craftFinishedArtistry: `${MEDIA_BASE}/editorial/craft-finished-artistry.jpg`,
  craftGoldsmithBench: `${MEDIA_BASE}/editorial/craft-goldsmith-bench.jpg`,
  craftSettingMacro: `${MEDIA_BASE}/editorial/craft-setting-macro.jpg`,
  learnDiamondAnatomy: `${MEDIA_BASE}/editorial/learn-diamond-anatomy.jpg`,
  learnMetalAlloys: `${MEDIA_BASE}/editorial/learn-metal-alloys.jpg`,
  whyCraftInspection: `${MEDIA_BASE}/editorial/why-craft-inspection.jpg`,
  whyDiamondMacro: `${MEDIA_BASE}/editorial/why-diamond-macro.jpg`,
  whyEverydayLuxury: `${MEDIA_BASE}/editorial/why-everyday-luxury.jpg`,
} as const;

export const CATALOG_MEDIA = {
  p01White: `${MEDIA_BASE}/sample-catalog/p01-white-1.jpg`,
  p01Yellow: `${MEDIA_BASE}/sample-catalog/p01-yellow-1.jpg`,
  p02Rose: `${MEDIA_BASE}/sample-catalog/p02-rose-1.jpg`,
  p02Yellow: `${MEDIA_BASE}/sample-catalog/p02-yellow-1.jpg`,
  p03White: `${MEDIA_BASE}/sample-catalog/p03-white-1.jpg`,
  p04White: `${MEDIA_BASE}/sample-catalog/p04-white-1.jpg`,
  p05Yellow: `${MEDIA_BASE}/sample-catalog/p05-yellow-1.jpg`,
  p06Yellow: `${MEDIA_BASE}/sample-catalog/p06-yellow-1.jpg`,
  p07Pendant: `${MEDIA_BASE}/sample-catalog/p07-pendant-1.jpg`,
  p08Bracelet: `${MEDIA_BASE}/sample-catalog/p08-bracelet-1.jpg`,
  p09Bangle: `${MEDIA_BASE}/sample-catalog/p09-bangle-1.jpg`,
  p10Bridal1: `${MEDIA_BASE}/sample-catalog/p10-bridal-1.jpg`,
  p10Bridal2: `${MEDIA_BASE}/sample-catalog/p10-bridal-2.jpg`,
  microPaveWhite: `${MEDIA_BASE}/sample-catalog/micro-pave-white.jpg`,
  knifeEdge: `${MEDIA_BASE}/1784696365969-iocyogq.jpeg`,
} as const;

export const RING_SIZES = [
  "3", "3.5", "4", "4.5", "5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10",
] as const;

export const KARAT_OPTIONS = ["14K", "18K", "10K", "Platinum"] as const;

export const NAV_CATEGORIES = [
  { name: "Rings", slug: "rings", image: CATALOG_MEDIA.p01White },
  { name: "Necklaces", slug: "necklaces", image: CATALOG_MEDIA.p06Yellow },
  { name: "Earrings", slug: "earrings", image: CATALOG_MEDIA.p04White },
  { name: "Bracelets", slug: "bracelets", image: CATALOG_MEDIA.p08Bracelet },
  { name: "Pendants", slug: "pendants", image: CATALOG_MEDIA.p07Pendant },
  { name: "Bangles", slug: "bangles", image: CATALOG_MEDIA.p09Bangle },
  { name: "Sets", slug: "sets", image: CATALOG_MEDIA.p10Bridal1 },
] as const;

export const SETTING_STYLE_CATALOG = [
  { name: "3 Prong", slug: "3-prong", image: CATALOG_MEDIA.p04White },
  { name: "4 Prong", slug: "4-prong", image: CATALOG_MEDIA.p08Bracelet },
  { name: "5 Prong", slug: "5-prong", image: CATALOG_MEDIA.p01White },
  { name: "6 Prong", slug: "6-prong", image: CATALOG_MEDIA.p01White },
  { name: "Bezel", slug: "bezel", image: CATALOG_MEDIA.p06Yellow },
  { name: "Pavé", slug: "pave", image: CATALOG_MEDIA.p09Bangle },
  { name: "Flush", slug: "flush", image: CATALOG_MEDIA.p03White },
  { name: "Halo", slug: "halo", image: CATALOG_MEDIA.p05Yellow },
  { name: "Hidden Halo", slug: "hidden-halo", image: CATALOG_MEDIA.p02Yellow },
  { name: "Cathedral", slug: "cathedral", image: CATALOG_MEDIA.p01White },
  { name: "Knife Edge", slug: "knife-edge", image: CATALOG_MEDIA.knifeEdge },
  { name: "Split Shank", slug: "split-shank", image: EDITORIAL_MEDIA.craftFinishedArtistry },
  { name: "Tulip Setting", slug: "tulip-setting", image: CATALOG_MEDIA.p01White },
  { name: "Micro Pavé", slug: "micro-pave", image: CATALOG_MEDIA.microPaveWhite },
  { name: "Channel Set", slug: "channel-set-solitaire", image: CATALOG_MEDIA.p10Bridal1 },
] as const;

export const DIAMOND_SHAPE_CATALOG = [
  { name: "Round", slug: "round", image: EDITORIAL_MEDIA.whyDiamondMacro },
  { name: "Princess", slug: "princess", image: EDITORIAL_MEDIA.learnDiamondAnatomy },
  { name: "Oval", slug: "oval", image: CATALOG_MEDIA.p01White },
  { name: "Cushion", slug: "cushion", image: EDITORIAL_MEDIA.craftFinishedArtistry },
  { name: "Emerald", slug: "emerald", image: CATALOG_MEDIA.p07Pendant },
  { name: "Pear", slug: "pear", image: CATALOG_MEDIA.p05Yellow },
  { name: "Marquise", slug: "marquise", image: EDITORIAL_MEDIA.whyDiamondMacro },
  { name: "Radiant", slug: "radiant", image: CATALOG_MEDIA.p02Yellow },
  { name: "Asscher", slug: "asscher", image: EDITORIAL_MEDIA.learnDiamondAnatomy },
  { name: "Heart", slug: "heart", image: EDITORIAL_MEDIA.whyDiamondMacro },
  { name: "Trillion", slug: "trillion", image: EDITORIAL_MEDIA.whyDiamondMacro },
  { name: "Baguette", slug: "baguette", image: CATALOG_MEDIA.p03White },
] as const;

export const METAL_SWATCH_PREVIEW = [
  { label: "14K White Gold", query: "karat=14K", image: CATALOG_MEDIA.p01White },
  { label: "14K Yellow Gold", query: "karat=14K", image: CATALOG_MEDIA.p01Yellow },
  { label: "14K Rose Gold", query: "karat=14K", image: CATALOG_MEDIA.p02Rose },
  { label: "18K Gold", query: "karat=18K", image: CATALOG_MEDIA.p02Yellow },
  { label: "950 Platinum", query: "karat=Platinum", image: CATALOG_MEDIA.p04White },
] as const;
