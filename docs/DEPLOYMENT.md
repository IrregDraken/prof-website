# Deployment & Environment Plan

## Proposed hosting

- Next.js application: Vercel project owned by the client.
- Domain: profmmom.org, controlled by the client.
- CMS: Sanity organisation/project owned by the client.
- Image assets: Cloudinary account owned by the client.
- Video: Mux (or approved alternative) account owned by the client.
- Email notifications: Resend domain/account owned by the client.

## Environment variables

Names are proposed; values must be supplied through the relevant provider dashboards and must never be committed.

```bash
NEXT_PUBLIC_SITE_URL=https://profmmom.org

NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_READ_TOKEN=
SANITY_API_WRITE_TOKEN=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

MUX_TOKEN_ID=
MUX_TOKEN_SECRET=

RESEND_API_KEY=
CONTACT_TO_EMAIL=
```

Do not expose write tokens, API secrets or private upload credentials through NEXT_PUBLIC variables. Use scoped tokens and server-side upload endpoints. Prefer provider-native signed upload flows.

## Before production

- Confirm account ownership and billing owner.
- Configure staging environment first.
- Configure DNS only after release approval.
- Verify SSL, redirects, sitemap and robots rules.
- Test all forms and private document access.
- Configure backups and restore test.
- Set alerting for failed builds and form delivery.
- Preserve existing site until migration is verified.
