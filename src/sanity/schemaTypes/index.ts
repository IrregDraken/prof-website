import { MuxUploadInput } from "../components/mux-upload-input";
import { defineField, defineType } from "sanity";

const statusField = defineField({
  name: "status",
  title: "Publishing status",
  type: "string",
  initialValue: "draft",
  options: { list: [{ title: "Draft", value: "draft" }, { title: "Published", value: "published" }, { title: "Archived", value: "archived" }] },
  validation: (rule) => rule.required()
});

const seoFields = [
  defineField({ name: "seoTitle", title: "SEO title", type: "string", validation: (rule) => rule.max(60) }),
  defineField({ name: "seoDescription", title: "SEO description", type: "text", rows: 2, validation: (rule) => rule.max(160) })
];

const activity = defineType({
  name: "activity", title: "Activities & News", type: "document",
  groups: [{ name: "content", title: "Content", default: true }, { name: "media", title: "Media" }, { name: "publishing", title: "Publishing" }, { name: "seo", title: "SEO" }],
  fields: [
    defineField({ name: "title", title: "Title", type: "string", group: "content", validation: (rule) => rule.required().max(120) }),
    defineField({ name: "slug", title: "URL slug", type: "slug", options: { source: "title", maxLength: 96 }, group: "content", validation: (rule) => rule.required() }),
    defineField({ name: "category", title: "Activity category", type: "string", group: "content", options: { list: ["Announcement", "Appointment", "Official visit", "Community activity", "Institutional activity", "Other"] } }),
    defineField({ name: "activityDate", title: "Activity date", type: "date", group: "content" }),
    defineField({ name: "location", title: "Location", type: "string", group: "content" }),
    defineField({ name: "excerpt", title: "Short summary", type: "text", rows: 3, group: "content", validation: (rule) => rule.max(260) }),
    defineField({ name: "body", title: "Full story", type: "array", of: [{ type: "block" }, { type: "image", options: { hotspot: true } }], group: "content" }),
    defineField({ name: "coverImage", title: "Cover image", type: "image", options: { hotspot: true }, fields: [{ name: "alt", title: "Alternative text", type: "string" }, { name: "caption", title: "Caption", type: "string" }], group: "media" }),
    defineField({ name: "gallery", title: "Additional photographs", type: "array", of: [{ type: "image", options: { hotspot: true }, fields: [{ name: "alt", type: "string", title: "Alternative text" }, { name: "caption", type: "string", title: "Caption" }] }], group: "media" }),
    defineField({ name: "videoUrl", title: "Video link (YouTube or Vimeo)", type: "url", group: "media" }),
    defineField({ name: "featured", title: "Feature on homepage", type: "boolean", initialValue: false, group: "publishing" }),
    defineField({ name: "publishedAt", title: "Publish date", type: "datetime", group: "publishing" }),
    statusField, ...seoFields.map((field) => ({ ...field, group: "seo" }))
  ],
  preview: { select: { title: "title", subtitle: "category", media: "coverImage" } }
});

const event = defineType({
  name: "engagement", title: "Conferences & Engagements", type: "document",
  fields: [
    defineField({ name: "title", title: "Event title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "URL slug", type: "slug", options: { source: "title" }, validation: (rule) => rule.required() }),
    defineField({ name: "eventType", title: "Type", type: "string", options: { list: ["Conference", "Keynote", "Public lecture", "Panel", "Workshop", "Media appearance", "Other"] } }),
    defineField({ name: "organiser", title: "Organiser", type: "string" }),
    defineField({ name: "role", title: "Role / contribution", type: "string" }),
    defineField({ name: "startDate", title: "Start date", type: "date" }),
    defineField({ name: "endDate", title: "End date", type: "date" }),
    defineField({ name: "venue", title: "Venue / location", type: "string" }),
    defineField({ name: "description", title: "Description", type: "array", of: [{ type: "block" }] }),
    defineField({ name: "image", title: "Event image", type: "image", options: { hotspot: true } }),
    defineField({ name: "externalUrl", title: "External event link", type: "url" }), statusField
  ],
  preview: { select: { title: "title", subtitle: "eventType", media: "image" } }
});

const video = defineType({
  name: "video", title: "Videos & Interviews", type: "document",
  fields: [
    defineField({ name: "title", title: "Video title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "URL slug", type: "slug", options: { source: "title" }, validation: (rule) => rule.required() }),
    defineField({ name: "description", title: "Description", type: "text", rows: 4 }),
    defineField({ name: "sourceType", title: "Video source", type: "string", initialValue: "embed", options: { list: [{ title: "YouTube / Vimeo link", value: "embed" }, { title: "Mux hosted video", value: "mux" }] }, validation: (rule) => rule.required() }),
    defineField({ name: "externalUrl", title: "Video URL", type: "url", hidden: ({ document }) => document?.sourceType !== "embed" }),
    defineField({ name: "muxPlaybackId", title: "Mux video upload", type: "string", hidden: ({ document }) => document?.sourceType !== "mux", components: { input: MuxUploadInput } }),
    defineField({ name: "thumbnail", title: "Thumbnail", type: "image", options: { hotspot: true } }),
    defineField({ name: "recordedAt", title: "Recording date", type: "date" }),
    defineField({ name: "category", title: "Category", type: "string", options: { list: ["Interview", "Lecture", "Conference", "Documentary", "News", "Other"] } }), statusField
  ],
  preview: { select: { title: "title", subtitle: "category", media: "thumbnail" } }
});

const gallery = defineType({
  name: "gallery", title: "Photo Albums", type: "document",
  fields: [
    defineField({ name: "title", title: "Album title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "URL slug", type: "slug", options: { source: "title" }, validation: (rule) => rule.required() }),
    defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
    defineField({ name: "eventDate", title: "Event date", type: "date" }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({ name: "coverImage", title: "Cover image", type: "image", options: { hotspot: true } }),
    defineField({ name: "photos", title: "Photographs", type: "array", of: [{ type: "image", options: { hotspot: true }, fields: [{ name: "alt", title: "Alternative text", type: "string" }, { name: "caption", title: "Caption", type: "string" }] }], validation: (rule) => rule.min(1) }), statusField
  ],
  preview: { select: { title: "title", subtitle: "location", media: "coverImage" } }
});

const publication = defineType({
  name: "publication", title: "Academic Works & Publications", type: "document",
  fields: [
    defineField({ name: "title", title: "Publication title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "URL slug", type: "slug", options: { source: "title" }, validation: (rule) => rule.required() }),
    defineField({ name: "publicationType", title: "Publication type", type: "string", options: { list: ["Journal article", "Book", "Book chapter", "Conference paper", "Research report", "Thesis", "Other"] }, validation: (rule) => rule.required() }),
    defineField({ name: "authors", title: "Authors (in published order)", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "year", title: "Publication year", type: "number", validation: (rule) => rule.integer().min(1900).max(2100) }),
    defineField({ name: "journalOrPublisher", title: "Journal / publisher / conference", type: "string" }),
    defineField({ name: "volume", title: "Volume", type: "string" }), defineField({ name: "issue", title: "Issue", type: "string" }), defineField({ name: "pages", title: "Pages", type: "string" }),
    defineField({ name: "doi", title: "DOI", type: "string" }), defineField({ name: "isbn", title: "ISBN / ISSN", type: "string" }),
    defineField({ name: "abstract", title: "Abstract", type: "text", rows: 6 }),
    defineField({ name: "keywords", title: "Keywords", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "landingPage", title: "Publisher / external page", type: "url" }),
    defineField({ name: "fullText", title: "Public full-text file (upload only after public-release approval)", type: "file" }),
    defineField({ name: "fullTextPublic", title: "Allow public download", type: "boolean", initialValue: false }),
    defineField({ name: "featured", title: "Featured publication", type: "boolean", initialValue: false }), statusField
  ],
  preview: { select: { title: "title", subtitle: "year" } }
});

const researchProject = defineType({
  name: "researchProject", title: "Research Projects", type: "document",
  fields: [
    defineField({ name: "title", title: "Project title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "URL slug", type: "slug", options: { source: "title" }, validation: (rule) => rule.required() }),
    defineField({ name: "summary", title: "Summary", type: "text", rows: 3 }),
    defineField({ name: "description", title: "Project details", type: "array", of: [{ type: "block" }] }),
    defineField({ name: "theme", title: "Research theme", type: "string" }),
    defineField({ name: "role", title: "Professor's role", type: "string" }),
    defineField({ name: "collaborators", title: "Collaborators / institutions", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "startDate", title: "Start date", type: "date" }), defineField({ name: "endDate", title: "End date", type: "date" }),
    defineField({ name: "projectStatus", title: "Project status", type: "string", options: { list: ["Proposed", "Active", "Completed", "Archived"] } }),
    defineField({ name: "relatedPublications", title: "Related publications", type: "array", of: [{ type: "reference", to: [{ type: "publication" }] }] }),
    defineField({ name: "image", title: "Project image", type: "image", options: { hotspot: true } }), statusField
  ]
});

const award = defineType({
  name: "award", title: "Awards & Recognition", type: "document",
  fields: [
    defineField({ name: "title", title: "Award / recognition title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "URL slug", type: "slug", options: { source: "title" }, validation: (rule) => rule.required() }),
    defineField({ name: "awardingBody", title: "Awarding institution", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "awardDate", title: "Date awarded", type: "date" }),
    defineField({ name: "description", title: "Description", type: "text", rows: 4 }),
    defineField({ name: "evidenceUrl", title: "Verification / evidence link", type: "url" }),
    statusField
  ]
});

const profile = defineType({
  name: "profile", title: "Professor's Profile", type: "document",
  fields: [
    defineField({ name: "name", title: "Full professional name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "professionalTitle", title: "Professional title", type: "string" }),
    defineField({ name: "shortBiography", title: "Short biography", type: "text", rows: 4 }),
    defineField({ name: "fullBiography", title: "Full biography", type: "array", of: [{ type: "block" }] }),
    defineField({ name: "portrait", title: "Approved professional portrait", type: "image", options: { hotspot: true } }),
    defineField({ name: "portraitAlt", title: "Portrait alternative text", type: "string" }),
    defineField({ name: "qualifications", title: "Qualifications", type: "array", of: [{ type: "object", fields: [{ name: "qualification", type: "string", title: "Qualification" }, { name: "institution", type: "string", title: "Institution" }, { name: "year", type: "number", title: "Year" }] }] }),
    defineField({ name: "appointments", title: "Career appointments", type: "array", of: [{ type: "object", fields: [{ name: "role", type: "string", title: "Role" }, { name: "institution", type: "string", title: "Institution" }, { name: "startDate", type: "date", title: "Start date" }, { name: "endDate", type: "date", title: "End date" }, { name: "description", type: "text", title: "Description" }] }] }),
    defineField({ name: "publicEmail", title: "Approved public email", type: "string" }), defineField({ name: "publicPhone", title: "Approved public phone", type: "string" }), defineField({ name: "publicLocation", title: "Approved public location", type: "string" })
  ],
  preview: { select: { title: "name", subtitle: "professionalTitle", media: "portrait" } }
});

const homepageFeature = defineType({
  name: "homepageFeature", title: "Homepage Features", type: "document",
  fields: [
    defineField({ name: "title", title: "Feature title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "summary", title: "Short text", type: "text", rows: 3 }),
    defineField({ name: "image", title: "Feature image", type: "image", options: { hotspot: true } }),
    defineField({ name: "link", title: "Destination URL", type: "url" }),
    defineField({ name: "priority", title: "Display order", type: "number", initialValue: 10 }),
    defineField({ name: "active", title: "Show on homepage", type: "boolean", initialValue: true })
  ]
});

const teachingResource = defineType({
  name: "teachingResource", title: "Teaching Resources", type: "document",
  fields: [
    defineField({ name: "title", title: "Course / resource title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "courseCode", title: "Course code", type: "string" }),
    defineField({ name: "level", title: "Academic level", type: "string" }),
    defineField({ name: "description", title: "Description", type: "text", rows: 4 }),
    defineField({ name: "resourceFile", title: "Public downloadable resource (upload only after approval)", type: "file" }),
    defineField({ name: "publicDownload", title: "Allow public download", type: "boolean", initialValue: false }),
    defineField({ name: "year", title: "Academic year", type: "number" }),
    statusField
  ]
});

const researchFocus = defineType({
  name: "researchFocus", title: "Research Focus Areas", type: "document",
  fields: [
    defineField({ name: "title", title: "Research area", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "summary", title: "Short summary", type: "text", rows: 3 }),
    defineField({ name: "description", title: "Full description", type: "text", rows: 5 }),
    defineField({ name: "priority", title: "Display order", type: "number", initialValue: 10 }),
    statusField
  ],
  preview: { select: { title: "title", subtitle: "summary" } }
});

const mediaAppearance = defineType({
  name: "mediaAppearance", title: "Media Appearances", type: "document",
  fields: [
    defineField({ name: "title", title: "Article / interview title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "mediaOutlet", title: "Media outlet", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "appearanceDate", title: "Publication / appearance date", type: "date" }),
    defineField({ name: "description", title: "Summary", type: "text", rows: 4 }),
    defineField({ name: "externalUrl", title: "Original article / video URL", type: "url", validation: (rule) => rule.required() }),
    defineField({ name: "coverImage", title: "Thumbnail (use only with permission)", type: "image", options: { hotspot: true } }),
    statusField
  ],
  preview: { select: { title: "title", subtitle: "mediaOutlet", media: "coverImage" } }
});

const mentorshipProgramme = defineType({
  name: "mentorshipProgramme", title: "Mentorship Programmes", type: "document",
  fields: [
    defineField({ name: "title", title: "Programme title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "description", title: "Programme information", type: "array", of: [{ type: "block" }] }),
    defineField({ name: "eligibility", title: "Eligibility", type: "text", rows: 4 }),
    defineField({ name: "applicationInstructions", title: "Application instructions", type: "text", rows: 4 }),
    defineField({ name: "opensAt", title: "Application opens", type: "datetime" }),
    defineField({ name: "closesAt", title: "Application closes", type: "datetime" }),
    defineField({ name: "applicationsOpen", title: "Accepting applications", type: "boolean", initialValue: false }),
    statusField
  ]
});

export const schemaTypes = [activity, event, video, gallery, publication, researchProject, researchFocus, mediaAppearance, award, profile, homepageFeature, teachingResource, mentorshipProgramme];
