import ImageKit from "@imagekit/nodejs";

export const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
] as const;

export const ALLOWED_VIDEO_TYPES = [
  "video/mp4",
  "video/webm",
  "video/quicktime",
] as const;

export const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB
export const MAX_CUSTOM_ORDER_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
export const MAX_VIDEO_BYTES = 100 * 1024 * 1024; // 100 MB

export function isImageKitConfigured(): boolean {
  return Boolean(
    process.env.IMAGEKIT_PRIVATE_KEY &&
      process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY &&
      process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT
  );
}

let cachedClient: ImageKit | null = null;

export function getImageKitClient(): ImageKit {
  if (!isImageKitConfigured()) {
    throw new Error(
      "ImageKit is not configured. Set NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT, NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY, and IMAGEKIT_PRIVATE_KEY."
    );
  }

  if (!cachedClient) {
    cachedClient = new ImageKit({
      privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
    });
  }

  return cachedClient;
}

export interface ImageTransformOptions {
  width?: number;
  height?: number;
  quality?: number;
  zoom?: boolean;
}

/**
 * Adds ImageKit CDN optimization parameters (`f-auto`, `q-auto`, width/height)
 * for crisp jewelry imagery at minimal bandwidth.
 */
export function buildImageKitUrl(
  rawUrl: string,
  options: ImageTransformOptions = {}
): string {
  if (!rawUrl) return "";

  const endpoint = process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT || "";
  if (!rawUrl.includes("ik.imagekit.io") && !rawUrl.startsWith(endpoint)) {
    return rawUrl;
  }

  const transforms: string[] = ["f-auto"];
  transforms.push(options.zoom ? "q-90" : `q-${options.quality ?? 80}`);

  if (options.width) transforms.push(`w-${Math.round(options.width)}`);
  if (options.height) transforms.push(`h-${Math.round(options.height)}`);

  const tr = transforms.join(",");
  try {
    const parsed = new URL(rawUrl);
    parsed.searchParams.set("tr", tr);
    return parsed.toString();
  } catch {
    const separator = rawUrl.includes("?") ? "&" : "?";
    return `${rawUrl}${separator}tr=${tr}`;
  }
}

export function sanitizeUploadFileName(fileName: string): string {
  const base = fileName
    .toLowerCase()
    .replace(/[^a-z0-9.\-_]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  const fallback = base || "asset";
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${fallback}`;
}
