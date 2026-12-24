"use client";

import dynamic from "next/dynamic";

const MuxPlayer = dynamic(() => import("@mux/mux-player-react"), {
  ssr: false,
  loading: () => <div className="aspect-video w-full animate-pulse bg-[#17221c]" />
});

export function MuxVideoPlayer({ playbackId, title }: { playbackId: string; title?: string }) {
  return <MuxPlayer playbackId={playbackId} streamType="on-demand" metadataVideoTitle={title} style={{ width: "100%", aspectRatio: "16 / 9" }} />;
}
