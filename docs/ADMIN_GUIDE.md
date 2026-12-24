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
- Awards & Recognition
- Professor's Profile
- Homepage Features

## Media handling status

Sanity's built-in image and file fields support uploads into the Sanity asset library. The current video schema supports external video links and Mux playback IDs. Direct Mux upload workflow, upload progress, poster generation and Cloudinary transformations are not implemented yet. These require client-owned provider accounts and server-side signed upload integration.

Mentorship application files must use private storage and a protected application workflow. They must not be uploaded into public Sanity assets.

## Setup required

1. Create a Sanity organisation and project under the client's control.
2. Add the professor as project owner.
3. Configure `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET`.
4. Deploy the application and verify Studio authentication.
5. Add optional manager accounts only if requested.
6. Configure video provider and private application storage before enabling those upload flows.
