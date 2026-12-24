import Mux from "@mux/ts";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

function getMuxClient() {
  const tokenId = process.env.MUX_TOKEN_ID;
  const tokenSecret = process.env.MUX_TOKEN_SECRET;
  if (!tokenId || !tokenSecret) throw new Error("Mux is not configured on the server.");
  return new Mux({ tokenId, tokenSecret });
}

async function verifyStudioEditor(request: NextRequest) {
  const authorization = request.headers.get("authorization");
  const token = authorization?.match(/^Bearer\s+(.+)$/i)?.[1];
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  if (!token || !projectId) return null;

  const response = await fetch("https://api.sanity.io/v2025-02-19/users/me?projectId=" + encodeURIComponent(projectId), {
    headers: { Authorization: "Bearer " + token },
    cache: "no-store"
  });
  if (!response.ok) return null;

  const user = await response.json() as { id?: string; roles?: Array<string | { name?: string }> };
  const roles = (user.roles ?? []).map((role) => typeof role === "string" ? role : role.name ?? "");
  const allowed = roles.some((role) => ["administrator", "editor", "contributor", "owner"].includes(role.toLowerCase()));
  return allowed ? user : null;
}

export async function POST(request: NextRequest) {
  try {
    const user = await verifyStudioEditor(request);
    if (!user) return NextResponse.json({ error: "You need editor access in the website CMS to upload videos." }, { status: 403 });

    const origin = request.headers.get("origin");
    const expectedOrigin = new URL(request.url).origin;
    if (origin && origin !== expectedOrigin) return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });

    const mux = getMuxClient();
    const upload = await mux.video.uploads.create({
      cors_origin: expectedOrigin,
      new_asset_settings: {
        playback_policies: ["public"],
        video_quality: "basic"
      },
      timeout: 3600
    });

    return NextResponse.json({ uploadId: upload.id, uploadUrl: upload.url }, { status: 201 });
  } catch (error) {
    console.error("Mux direct upload creation failed", error);
    return NextResponse.json({ error: "Unable to start the video upload. Check the Mux server configuration." }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const user = await verifyStudioEditor(request);
    if (!user) return NextResponse.json({ error: "You need editor access in the website CMS to check video uploads." }, { status: 403 });

    const uploadId = request.nextUrl.searchParams.get("uploadId");
    if (!uploadId || !/^[a-zA-Z0-9_-]{8,80}$/.test(uploadId)) {
      return NextResponse.json({ error: "A valid upload ID is required." }, { status: 400 });
    }

    const mux = getMuxClient();
    const upload = await mux.video.uploads.retrieve(uploadId);
    if (upload.status !== "asset_created" || !upload.asset_id) {
      if (["errored", "cancelled", "timed_out"].includes(upload.status)) {
        return NextResponse.json({ status: upload.status, error: upload.error?.message ?? "The video upload did not complete." }, { status: 422 });
      }
      return NextResponse.json({ status: upload.status, ready: false }, { status: 202 });
    }

    const asset = await mux.video.assets.retrieve(upload.asset_id);
    const playbackId = asset.playback_ids?.find((item) => item.policy === "public")?.id;
    if (!playbackId) return NextResponse.json({ error: "The video asset is ready but has no public playback ID." }, { status: 409 });

    return NextResponse.json({
      status: "ready",
      ready: true,
      playbackId,
      assetId: asset.id,
      duration: asset.duration
    });
  } catch (error) {
    console.error("Mux upload status check failed", error);
    return NextResponse.json({ error: "Unable to check video processing status." }, { status: 500 });
  }
}
