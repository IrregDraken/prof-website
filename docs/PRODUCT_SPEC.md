# Product Specification — Professor Mmom Website

## 1. Product vision

Build an owner-operated hybrid academic, research, public leadership and professional platform for Professor Prince Chinedu Mmom. The public website must communicate authority through clear information architecture, verified evidence and editorial-quality presentation. The owner must be able to manage all routine content without developer involvement.

## 2. Users and permissions

### Owner (Professor Mmom)
- Permanent primary owner and super administrator.
- Full control over content, media, publishing, settings and administrator access.
- Can create, edit, publish, schedule, unpublish, archive and delete content.
- Can invite and revoke optional website managers.

### Optional website manager
- Added only at the owner's discretion.
- Permissions configurable by the owner.
- No permanent ownership of domain, CMS organisation, hosting or media accounts.

No public account registration.

## 3. Public website sections

- Home
- About: biography, career timeline, qualifications, leadership and affiliations
- Research: themes, projects, outputs and impact
- Publications: journal articles, books, chapters, reports and conference papers
- Engagements: activities, conferences, lectures, speaking and public appearances
- Media: video archive, interviews, press coverage and photo galleries
- Recognition: verified awards and honours
- Teaching & Mentorship
- Contact

## 4. Owner-managed content types

Every content type must support create, edit, preview, draft, publish, schedule (where supported), unpublish, archive and delete with confirmation.

- Activity / news item
- Event / conference / lecture / speaking engagement
- Video / interview
- Photo album / gallery
- Publication / academic work
- Research project
- Book / report / teaching resource
- Award / recognition
- Biography and career appointment
- Mentorship programme / announcement
- Homepage feature / announcement

## 5. Media management

- Multi-file image upload, alt text, captions, focal point and reusable media library.
- Video embeds plus direct upload through a managed video service.
- Document uploads with file type and size validation.
- Private storage for CVs and mentorship application documents.
- Never expose private application files through public asset URLs.
- Media usage tracking before deletion.
- Responsive image delivery, thumbnails and optimisation.

## 6. Editorial workflow

The owner can publish directly. Draft and scheduled states are available. Optional managers can be assigned role-based permissions. Content changes should be auditable. Preview must show the public rendering before publication.

## 7. Search and discovery

- Search publications by title, author, year, type and topic.
- Filter media by type, category and date.
- Filter activities and engagements by category and date.
- Related content links between projects, publications, events and media.
- Sitemap and canonical URLs.

## 8. Security and privacy

- Authenticated CMS access; no custom password system unless justified.
- Strong account recovery and MFA where supported.
- Least-privilege manager roles.
- Private mentorship submissions and documents.
- Server-side validation and upload restrictions.
- Rate limiting and spam protection on public forms.
- Audit trail for administrative actions.
- Backups and documented restore process.
- Secrets only in environment variables / deployment secret store.
- Explicit approval required before publishing sensitive personal details.

## 9. Non-functional requirements

- Mobile-first responsive design.
- Accessible semantic HTML and keyboard navigation.
- Good Core Web Vitals and optimised media.
- Search-engine metadata, Open Graph and structured data.
- Graceful empty states; no invented achievements or fake content.
- Preserve existing URLs with redirects where appropriate.

## 10. Proposed stack

- Next.js App Router + TypeScript + Tailwind CSS
- Sanity Studio for content management and roles
- Sanity asset library for images and approved public documents
- Mux or equivalent managed video platform for direct video uploads and streaming
- Vercel for hosting
- Resend for transactional notifications

All services remain proposals until accounts, costs, ownership and configuration are confirmed.

## 11. Acceptance criteria

- Owner can publish an activity with text, date, category and multiple images without developer help.
- Owner can add a video by upload or embed and manage its thumbnail and metadata.
- Owner can create photo albums and reorder photos.
- Owner can add structured publications with DOI and external links.
- Owner can update biography, research and homepage features.
- Owner can preview drafts and publish/unpublish content.
- Owner can invite and revoke a website manager.
- Public pages only display published content.
- Private application files cannot be accessed by unauthorised users.
- All content remains under client-controlled accounts.
