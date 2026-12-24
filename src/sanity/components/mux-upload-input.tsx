"use client";

import { useState } from "react";
import { set, useClient, type StringInputProps } from "sanity";

type UploadResponse = {
  uploadId?: string;
  uploadUrl?: string;
  playbackId?: string;
  error?: string;
  ready?: boolean;
  status?: string;
};

export function MuxUploadInput(props: StringInputProps) {
  const client = useClient({ apiVersion: "2025-02-19" });
  const token = client.config().token;
  const [progress, setProgress] = useState(0);
  const [state, setState] = useState<"idle" | "uploading" | "processing" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function startUpload(file?: File) {
    if (!file) return;
    if (!file.type.startsWith("video/")) {
      setState("error");
      setMessage("Choose a video file.");
      return;
    }
    if (file.size > 20 * 1024 * 1024 * 1024) {
      setState("error");
      setMessage("The maximum file size is 20 GB.");
      return;
    }
    if (!token) {
      setState("error");
      setMessage("The CMS session token is unavailable. Sign out of Studio and sign in again.");
      return;
    }

    setState("uploading");
    setProgress(0);
    setMessage("Preparing secure upload…");

    try {
      const createdResponse = await fetch("/api/admin/mux-upload", {
        method: "POST",
        headers: { Authorization: "Bearer " + token }
      });
      const created = await createdResponse.json() as UploadResponse;
      if (!createdResponse.ok || !created.uploadUrl || !created.uploadId) {
        throw new Error(created.error || "Could not create a video upload.");
      }

      await new Promise<void>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open("PUT", created.uploadUrl!);
        xhr.setRequestHeader("Content-Type", file.type || "application/octet-stream");
        xhr.upload.onprogress = (event) => {
          if (event.lengthComputable) setProgress(Math.round((event.loaded / event.total) * 100));
        };
        xhr.onload = () => xhr.status >= 200 && xhr.status < 300 ? resolve() : reject(new Error("Video transfer failed with status " + xhr.status + "."));
        xhr.onerror = () => reject(new Error("Network error while uploading the video."));
        xhr.onabort = () => reject(new Error("Video upload was cancelled."));
        xhr.send(file);
      });

      setState("processing");
      setMessage("Upload complete. Mux is processing the video…");

      for (let attempt = 0; attempt < 90; attempt += 1) {
        await new Promise((resolve) => window.setTimeout(resolve, 4000));
        const statusResponse = await fetch("/api/admin/mux-upload?uploadId=" + encodeURIComponent(created.uploadId!), {
          headers: { Authorization: "Bearer " + token },
          cache: "no-store"
        });
        const status = await statusResponse.json() as UploadResponse;
        if (statusResponse.ok && status.ready && status.playbackId) {
          props.onChange(set(status.playbackId));
          setState("done");
          setMessage("Video processed. Playback ID saved to this draft.");
          return;
        }
        if (statusResponse.status === 422 || statusResponse.status === 403) {
          throw new Error(status.error || "Video processing failed.");
        }
      }
      throw new Error("The video is still processing. Save the draft and check the upload again shortly.");
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Video upload failed.");
    }
  }

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ padding: 16, border: "1px solid #d8ded8", borderRadius: 8 }}>
        <strong style={{ display: "block", marginBottom: 6 }}>Upload video directly</strong>
        <p style={{ margin: "0 0 12px", fontSize: 13, color: "#66736b" }}>
          Choose a video file. It will upload to Mux, be processed for streaming, and save its playback ID in this field.
        </p>
        <input
          type="file"
          accept="video/*"
          disabled={state === "uploading" || state === "processing"}
          onChange={(event) => void startUpload(event.currentTarget.files?.[0])}
        />
        {state === "uploading" ? (
          <div style={{ marginTop: 12 }}>
            <div style={{ height: 6, overflow: "hidden", borderRadius: 8, background: "#e8ece8" }}>
              <div style={{ height: "100%", width: progress + "%", background: "#285b46", transition: "width .2s" }} />
            </div>
            <small>{progress}% uploaded</small>
          </div>
        ) : null}
        {message ? <p role="status" style={{ margin: "12px 0 0", fontSize: 13, color: state === "error" ? "#a12f2f" : "#52645a" }}>{message}</p> : null}
      </div>
      <div style={{ fontSize: 12, color: "#66736b" }}>
        {props.value ? "Saved Mux playback ID: " + props.value : "No Mux playback ID saved yet."}
      </div>
    </div>
  );
}
