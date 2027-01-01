import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/supabase/admin";
import { getImageKitClient, isImageKitConfigured } from "@/lib/imagekit";

export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  if (!isImageKitConfigured()) {
    return NextResponse.json(
      { error: "ImageKit credentials are not configured yet." },
      { status: 503 }
    );
  }

  try {
    const client = getImageKitClient();
    const authParams = client.helper.getAuthenticationParameters();

    return NextResponse.json({
      ...authParams,
      publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY,
      urlEndpoint: process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT,
    });
  } catch (err) {
    console.error("ImageKit auth generation failed:", err);
    return NextResponse.json(
      { error: "Failed to generate ImageKit upload signature." },
      { status: 500 }
    );
  }
}
