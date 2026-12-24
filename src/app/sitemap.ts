import type { MetadataRoute } from "next";
import { getPublishedItems } from "@/lib/sanity";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://profmmom.org").replace(/\/$/, "");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "/", "/about", "/research", "/publications", "/teaching", "/activities",
    "/engagements", "/media", "/gallery", "/videos", "/recognition",
    "/mentorship", "/contact", "/privacy", "/terms"
  ];

  const contentTypes = [
    { type: "activity", route: "activities" },
    { type: "engagement", route: "engagements" },
    { type: "publication", route: "publications" },
    { type: "researchProject", route: "research" },
    { type: "video", route: "videos" },
    { type: "gallery", route: "gallery" },
    { type: "award", route: "recognition" }
  ];

  const collections = await Promise.all(contentTypes.map(({ type }) => getPublishedItems(type)));
  const dynamicRoutes = collections.flatMap((items, index) =>
    items.filter((item) => item.slug?.current).map((item) => ({
      url: siteUrl + "/" + contentTypes[index].route + "/" + item.slug!.current,
      lastModified: new Date()
    }))
  );

  return [
    ...staticRoutes.map((route) => ({ url: siteUrl + route, lastModified: new Date() })),
    ...dynamicRoutes
  ];
}
