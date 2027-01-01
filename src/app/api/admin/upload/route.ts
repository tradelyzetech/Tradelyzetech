import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/supabase/admin";
import {
  ALLOWED_IMAGE_TYPES,
  ALLOWED_VIDEO_TYPES,
  MAX_IMAGE_BYTES,
  MAX_VIDEO_BYTES,
  getImageKitClient,
  isImageKitConfigured,
  sanitizeUploadFileName,
} from "@/lib/imagekit";

const folderSchema = z.enum([
  "products",
  "collections",
  "editorial",
  "setting-styles",
]);

export async function POST(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  if (!isImageKitConfigured()) {
    return NextResponse.json(
      { error: "ImageKit credentials are not configured yet." },
      { status: 503 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const rawFolder = formData.get("folder") ?? "products";

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Please attach a valid file." },
        { status: 400 }
      );
    }

    const folderParse = folderSchema.safeParse(rawFolder);
    if (!folderParse.success) {
      return NextResponse.json(
        { error: "Invalid upload folder." },
        { status: 400 }
      );
    }

    const isImage = (ALLOWED_IMAGE_TYPES as readonly string[]).includes(
      file.type
    );
    const isVideo = (ALLOWED_VIDEO_TYPES as readonly string[]).includes(
      file.type
    );

    if (!isImage && !isVideo) {
      return NextResponse.json(
        {
          error:
            "Unsupported file type. Allowed: JPG, PNG, WebP, AVIF, MP4, WebM, MOV.",
        },
        { status: 400 }
      );
    }

    const maxBytes = isVideo ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES;
    if (file.size <= 0 || file.size > maxBytes) {
      return NextResponse.json(
        {
          error: isVideo
            ? "Video must be 100 MB or smaller."
            : "Image must be 10 MB or smaller.",
        },
        { status: 400 }
      );
    }

    const client = getImageKitClient();
    const uploaded = await client.files.upload({
      file,
      fileName: sanitizeUploadFileName(file.name),
      folder: `/tradelyze/${folderParse.data}`,
      useUniqueFileName: true,
    });

    return NextResponse.json({
      fileId: uploaded.fileId,
      name: uploaded.name,
      url: uploaded.url,
      fileType: isVideo ? "video" : "image",
      width: uploaded.width,
      height: uploaded.height,
    });
  } catch (err) {
    console.error("Admin ImageKit upload failed:", err);
    return NextResponse.json(
      { error: "Upload failed. Please try again." },
      { status: 500 }
    );
  }
}
