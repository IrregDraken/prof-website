"use client";

import { NextStudio } from "next-sanity/studio";
import config, { sanityProjectId } from "../../../../sanity.config";

export const dynamic = "force-static";

export default function StudioPage() {
  if (!sanityProjectId) {
    return (
      <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, background: "#f7f6f1", color: "#17372c" }}>
        <section style={{ maxWidth: 620, padding: 36, background: "#fff", border: "1px solid #e5e7e1" }}>
          <p style={{ fontSize: 11, letterSpacing: ".18em", textTransform: "uppercase", color: "#9b8554" }}>CMS setup required</p>
          <h1 style={{ marginTop: 16, fontFamily: "Georgia, serif", fontSize: 36, fontWeight: 400 }}>Connect the owner&apos;s Sanity project.</h1>
          <p style={{ marginTop: 16, fontSize: 14, lineHeight: 1.8, color: "#68736c" }}>
            The administration area is ready, but no Sanity project has been connected yet. Add the project ID and dataset to the deployment environment, then redeploy. The professor should own the Sanity organisation and project.
          </p>
          <p style={{ marginTop: 18, fontSize: 12, color: "#68736c" }}>Required: NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET.</p>
        </section>
      </main>
    );
  }

  return <NextStudio config={config} />;
}
