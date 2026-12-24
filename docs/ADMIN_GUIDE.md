# Owner Admin & CMS Setup

## Admin access

The website's owner-managed CMS is mounted at:

- `/admin` (redirects to)
- `/studio` (Sanity Studio)

The Studio uses Sanity's authentication and project membership. It is not a bespoke login form. The professor must own the Sanity organisation/project and invite any optional manager through Sanity's access controls.

## Owner operating model

The professor is the primary owner and publisher. He can create, edit and publish directly. Optional managers can be invited later with least-privilege roles. Revoke access through Sanity when a manager leaves.

## Initial content modules

- Activities & News
- Conferences & Engagements
- Videos & Interviews
- Photo Albums
- Academic Works & Publications
- Research Projects
- Research Focus Areas
- Media Appearances
- Awards & Recognition
- Professor's Profile
- Homepage Features

## Media handling status

Sanity's built-in image and file fields support direct uploads into the Sanity asset library, including multi-image galleries and approved publication/teaching attachments. Treat Sanity assets as public once uploaded: do not place confidential CVs, private mentorship submissions or internal evidence files in this asset library. The public-download switch controls whether the website links to an asset; it does not make the underlying asset private. The video schema supports YouTube/Vimeo embeds and direct Mux uploads. The Studio custom input requests a signed Mux direct-upload URL from the server, shows transfer progress, polls processing status and saves the resulting public playback ID into the video draft. Mux credentials remain server-side. The upload endpoint checks the authenticated Sanity Studio user in the configured project context before issuing an upload URL. Administrator, Editor and Contributor roles are allowed. Configure and test the role check with the owner's actual Sanity project before production.

Mentorship application files must use private storage and a protected application workflow. They must not be uploaded into public Sanity assets.

## Setup required

1. Create a Sanity organisation and project under the client's control.
2. Add the professor as project owner.
3. Configure `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET`.
4. Add MUX_TOKEN_ID and MUX_TOKEN_SECRET to the deployment environment if direct video uploads are required.
5. Configure RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL if the contact form should be enabled.
6. Deploy the application and verify Studio authentication, contact delivery and the video-upload permission check.
7. Add optional manager accounts only if requested.
8. Configure private application storage before enabling mentorship application uploads.

## Contact form

The public contact form is shown only when RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL are configured. Verify the sender domain in Resend before enabling it. The API validates and escapes fields, checks the request origin, uses a honeypot and applies best-effort in-memory rate limiting. Add persistent rate limiting before high-volume production use.
