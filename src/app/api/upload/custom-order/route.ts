import { NextResponse } from "next/server";
import {
  ALLOWED_IMAGE_TYPES,
  MAX_CUSTOM_ORDER_IMAGE_BYTES,
  getImageKitClient,
  isImageKitConfigured,
  sanitizeUploadFileName,
} from "@/lib/imagekit";

// Lightweight per-instance rate limiter (10 reference uploads per IP per 10 minutes)
const WINDOW_MS = 10 * 60 * 1000;
const MAX_UPLOADS_PER_WINDOW = 10;
const uploadBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = uploadBuckets.get(ip);

  if (!entry || entry.resetAt <= now) {
    uploadBuckets.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }

  if (entry.count >= MAX_UPLOADS_PER_WINDOW) {
    return false;
  }

  entry.count += 1;
  return true;
}

export async function POST(request: Request) {
  if (!isImageKitConfigured()) {
    return NextResponse.json(
      { error: "Image upload service is not configured yet." },
      { status: 503 }
    );
  }

  const forwardedFor = request.headers.get("x-forwarded-for") || "unknown";
  const clientIp = forwardedFor.split(",")[0]?.trim() || "unknown";

  if (!checkRateLimit(clientIp)) {
    return NextResponse.json(
      { error: "Too many uploads. Please wait a few minutes and try again." },
      { status: 429 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Please attach a valid image file." },
        { status: 400 }
      );
    }

    if (!(ALLOWED_IMAGE_TYPES as readonly string[]).includes(file.type)) {
      return NextResponse.json(
        { error: "Only JPG, PNG, WebP, or AVIF images are allowed." },
        { status: 400 }
      );
    }

    if (file.size <= 0 || file.size > MAX_CUSTOM_ORDER_IMAGE_BYTES) {
      return NextResponse.json(
        { error: "Reference image must be 5 MB or smaller." },
        { status: 400 }
      );
    }

    const client = getImageKitClient();
    const uploaded = await client.files.upload({
      file,
      fileName: sanitizeUploadFileName(file.name),
      folder: "/tradelyze/custom-orders",
      useUniqueFileName: true,
    });

    return NextResponse.json({
      fileId: uploaded.fileId,
      url: uploaded.url,
    });
  } catch (err) {
    console.error("Custom order image upload failed:", err);
    return NextResponse.json(
      { error: "Upload failed. Please try again." },
      { status: 500 }
    );
  }
}
