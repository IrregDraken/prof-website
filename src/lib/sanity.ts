import { createClient } from "next-sanity";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";

export const isSanityConfigured = Boolean(projectId && projectId !== "configure-project-id");

export const sanityClient = createClient({
  projectId: projectId || "configure-project-id",
  dataset,
  apiVersion: "2025-02-19",
  useCdn: true
});

export type PublishedItem = {
  _id: string;
  title?: string;
  slug?: { current?: string };
  excerpt?: string;
  summary?: string;
  category?: string;
  activityDate?: string;
  year?: number;
  publicationType?: string;
  authors?: string[];
  journalOrPublisher?: string;
  eventType?: string;
  startDate?: string;
  awardDate?: string;
  awardingBody?: string;
};

export async function getPublishedItems(type: string): Promise<PublishedItem[]> {
  if (!isSanityConfigured) return [];
  try {
    return await sanityClient.fetch(
      `*[_type == $type && status == "published"] | order(coalesce(publishedAt, activityDate, startDate, _createdAt) desc) {
        _id, title, slug, excerpt, summary, category, activityDate, year,
        publicationType, authors, journalOrPublisher, eventType, startDate,
        awardDate, awardingBody
      }`,
      { type },
      { next: { revalidate: 60 } }
    );
  } catch {
    return [];
  }
}
