# Content Model

This document describes the implemented Sanity schemas. The Sanity project itself still needs to be created under the client owner account and configured in the deployment environment.

## Shared fields

- title
- slug (unique)
- summary / excerpt
- body (portable rich text)
- cover image (asset, alt text, caption, focal point)
- category / tags
- publication status: draft, published, archived
- publishedAt
- featured
- SEO title and description
- createdAt / updatedAt (system-managed)

## Activity

- title, slug, summary, body
- activity type: announcement, appointment, official visit, community activity, institutional activity, other
- activity date and optional end date
- location (optional)
- gallery (multiple images)
- related video(s)
- related event, project or publication
- featured flag and status

## Event / Engagement

- title, event type: conference, keynote, lecture, panel, workshop, media appearance, other
- organiser, venue, location, start/end dates
- role / contribution
- description
- event image and gallery
- external event link
- related media

## Video

- title, slug, description
- source type: managed upload or external embed
- managed video asset / provider playback reference
- external URL
- poster / thumbnail
- duration (provider metadata where available)
- recording date
- category and tags
- transcript / captions (optional)
- featured and status

## Media Appearance

- article / interview title
- media outlet and appearance date
- summary and original article / video URL
- optional thumbnail (publish only with image rights)
- draft / published / archived status

## Gallery / Album

- title, slug, description
- event or activity date
- location
- images with per-image alt text, caption and ordering
- featured cover image
- related activity or event
- status

## Publication / Academic Work

- title, slug, abstract
- authors and author order
- publication type: journal article, book, book chapter, conference paper, report, thesis, other
- year, month (optional)
- journal / publisher / conference
- volume, issue, pages
- DOI
- ISBN / ISSN (where applicable)
- citation text
- subject areas / keywords
- external landing page
- public full-text file (only after publisher / rights approval)
- explicit public-download switch; Sanity assets are public once uploaded
- peer-reviewed flag (only when verified)
- status

## Research Focus Area

- title, short summary and full description
- display priority
- draft / published / archived status

## Research Project

- title, slug, summary, description
- research theme
- role
- collaborators / institutions
- start and end dates
- status: proposed, active, completed, archived
- outputs and related publications
- project images / documents
- funding information (only when verified)

## Award / Recognition

- title
- awarding body
- award category
- date / year
- description
- evidence link
- no private evidence documents in public Sanity assets
- status and verification note (internal)

## Profile / Biography

- approved short biography
- full biography
- professional titles
- profile portrait and image credit
- qualifications
- career appointments (institution, role, start date, end date, description)
- professional affiliations
- approved public contact channels

## Teaching Resource

- title, course / subject
- level
- description
- resource type
- public downloadable asset (only after rights approval)
- year / term
- status

## Mentorship Programme

- title, description, eligibility, application instructions
- opening and closing dates
- active / closed status
- application form configuration
- private submissions stored separately from public CMS content

## Contact Enquiry

Contact submissions are operational records, not public content. Store only necessary fields, restrict access and define a retention policy.

## Relationships

- Activity ↔ Gallery / Video / Event
- Event ↔ Gallery / Video / Publications
- Research Project ↔ Publications / Outputs
- Publication ↔ Research Project / Topic
- Homepage feature → any approved published content
