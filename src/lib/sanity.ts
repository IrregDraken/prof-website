import { createClient } from "next-sanity";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";

export const isSanityConfigured = Boolean(projectId && projectId !== "configure-project-id");

export const sanityClient = createClient({
  projectId: projectId || "configure-project-id",
  dataset,
  apiVersion: "2025-02-19",
  useCdn: true,
  token: process.env.SANITY_API_READ_TOKEN
});

export type PublishedItem = {
  _id: string;
  title?: string;
  slug?: { current?: string };
  excerpt?: string;
  summary?: string;
  description?: string | unknown[];
  category?: string;
  activityDate?: string;
  eventDate?: string;
  recordedAt?: string;
  year?: number;
  publicationType?: string;
  authors?: string[];
  journalOrPublisher?: string;
  eventType?: string;
  mediaOutlet?: string;
  appearanceDate?: string;
  startDate?: string;
  awardDate?: string;
  awardingBody?: string;
  imageUrl?: string;
  imageAlt?: string;
  externalUrl?: string;
  resourceUrl?: string;
  doi?: string;
  venue?: string;
  role?: string;
};

export type HomepageProfile = {
  name?: string;
  professionalTitle?: string;
  shortBiography?: string;
  portraitUrl?: string;
  portraitAlt?: string;
  publicEmail?: string;
  publicPhone?: string;
  publicLocation?: string;
  fullBiography?: unknown[];
  qualifications?: Array<{ qualification?: string; institution?: string; year?: number }>;
  appointments?: Array<{ role?: string; institution?: string; startDate?: string; endDate?: string; description?: string }>;
};

export type HomepageFeature = {
  _id: string;
  title: string;
  summary?: string;
  link?: string;
  imageUrl?: string;
};

export type MentorshipProgramme = {
  _id: string;
  title: string;
  description?: unknown[];
  eligibility?: string;
  applicationInstructions?: string;
  opensAt?: string;
  closesAt?: string;
  applicationsOpen?: boolean;
};

export async function getMentorshipProgrammes(): Promise<MentorshipProgramme[]> {
  if (!isSanityConfigured) return [];
  try {
    return await sanityClient.fetch(
      '*[_type == "mentorshipProgramme" && status == "published"] | order(opensAt desc) { _id, title, description, eligibility, applicationInstructions, opensAt, closesAt, applicationsOpen }',
      {},
      { next: { revalidate: 60 } }
    );
  } catch (error) {
    console.error("Unable to load mentorship programmes", error);
    return [];
  }
}

export type ResearchFocus = { _id: string; title: string; summary?: string; description?: string };

export type HomepageData = {
  profile: HomepageProfile | null;
  features: HomepageFeature[];
  focusAreas: ResearchFocus[];
  awards: PublishedItem[];
  activities: PublishedItem[];
  publications: PublishedItem[];
  engagements: PublishedItem[];
};

export async function getPublishedItems(type: string): Promise<PublishedItem[]> {
  if (!isSanityConfigured) return [];
  const sortFields: Record<string, string> = {
    activity: "coalesce(publishedAt, activityDate, _createdAt)",
    engagement: "startDate",
    publication: "year",
    award: "awardDate",
    video: "recordedAt",
    gallery: "eventDate",
    researchProject: "startDate",
    teachingResource: "year",
    mediaAppearance: "appearanceDate"
  };
  const sortField = sortFields[type] ?? "_createdAt";
  try {
    return await sanityClient.fetch(
      '*[_type == $type && status == "published"] | order(' + sortField + ' desc) { _id, title, slug, excerpt, summary, description, category, activityDate, eventDate, recordedAt, year, publicationType, authors, journalOrPublisher, eventType, mediaOutlet, appearanceDate, startDate, awardDate, awardingBody, doi, externalUrl, venue, role, "resourceUrl": select(fullTextPublic == true => fullText.asset->url, publicDownload == true => resourceFile.asset->url), "imageUrl": coalesce(coverImage.asset->url, image.asset->url, thumbnail.asset->url), "imageAlt": coalesce(coverImage.alt, thumbnail.alt, title) }',
      { type },
      { next: { revalidate: 60 } }
    );
  } catch (error) {
    console.error("Unable to load published content: " + type, error);
    return [];
  }
}


export type DetailedItem = PublishedItem & {
  body?: unknown[];
  abstract?: string;
  volume?: string;
  issue?: string;
  pages?: string;
  isbn?: string;
  keywords?: string[];
  location?: string;
  venue?: string;
  role?: string;
  endDate?: string;
  sourceType?: string;
  muxPlaybackId?: string;
  videoUrl?: string;
  photos?: Array<{ url?: string; alt?: string; caption?: string }>;
};

export async function getPublishedItemBySlug(type: string, slug: string): Promise<DetailedItem | null> {
  if (!isSanityConfigured) return null;
  try {
    return await sanityClient.fetch(
      '*[_type == $type && slug.current == $slug && status == "published"][0] { _id, title, slug, excerpt, summary, description, body, category, activityDate, eventDate, recordedAt, startDate, endDate, location, venue, role, year, publicationType, authors, journalOrPublisher, volume, issue, pages, doi, isbn, abstract, keywords, externalUrl, videoUrl, sourceType, muxPlaybackId, "resourceUrl": select(fullTextPublic == true => fullText.asset->url, publicDownload == true => resourceFile.asset->url), "imageUrl": coalesce(coverImage.asset->url, image.asset->url, thumbnail.asset->url, coverImage.asset->url), "imageAlt": coalesce(coverImage.alt, thumbnail.alt, title), "photos": photos[]{ "url": asset->url, alt, caption } }',
      { type, slug },
      { next: { revalidate: 60 } }
    );
  } catch (error) {
    console.error("Unable to load published item", error);
    return null;
  }
}

export async function getHomepageData(): Promise<HomepageData> {
  const empty: HomepageData = { profile: null, features: [], focusAreas: [], awards: [], activities: [], publications: [], engagements: [] };
  if (!isSanityConfigured) return empty;

  try {
    const [profile, features, focusAreas, awards, activities, publications, engagements] = await Promise.all([
      sanityClient.fetch<HomepageProfile | null>(
        '*[_type == "profile"][0]{name, professionalTitle, shortBiography, fullBiography, qualifications, appointments, publicEmail, publicPhone, publicLocation, "portraitUrl": portrait.asset->url, portraitAlt}',
        {},
        { next: { revalidate: 60 } }
      ),
      sanityClient.fetch<HomepageFeature[]>(
        '*[_type == "homepageFeature" && active == true] | order(priority asc)[0...3] { _id, title, summary, link, "imageUrl": image.asset->url }',
        {},
        { next: { revalidate: 60 } }
      ),
      sanityClient.fetch<ResearchFocus[]>(
        '*[_type == "researchFocus" && status == "published"] | order(priority asc) { _id, title, summary, description }',
        {},
        { next: { revalidate: 60 } }
      ),
      sanityClient.fetch<PublishedItem[]>(
        '*[_type == "award" && status == "published"] | order(awardDate desc)[0...3] { _id, title, slug, awardingBody, awardDate, description }',
        {},
        { next: { revalidate: 60 } }
      ),
      sanityClient.fetch<PublishedItem[]>(
        '*[_type == "activity" && status == "published"] | order(coalesce(publishedAt, activityDate, _createdAt) desc)[0...3] { _id, title, slug, excerpt, category, activityDate, "imageUrl": coverImage.asset->url, "imageAlt": coverImage.alt }',
        {},
        { next: { revalidate: 60 } }
      ),
      sanityClient.fetch<PublishedItem[]>(
        '*[_type == "publication" && status == "published"] | order(year desc)[0...3] { _id, title, slug, publicationType, year, authors, journalOrPublisher, doi }',
        {},
        { next: { revalidate: 60 } }
      ),
      sanityClient.fetch<PublishedItem[]>(
        '*[_type == "engagement" && status == "published"] | order(startDate desc)[0...3] { _id, title, slug, eventType, startDate, venue, role }',
        {},
        { next: { revalidate: 60 } }
      )
    ]);

    return {
      profile,
      features: features ?? [],
      focusAreas: focusAreas ?? [],
      awards: awards ?? [],
      activities: activities ?? [],
      publications: publications ?? [],
      engagements: engagements ?? []
    };
  } catch (error) {
    console.error("Unable to load homepage content", error);
    return empty;
  }
}
