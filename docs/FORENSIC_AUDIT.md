# Existing Website — Forensic Audit Notes

Target: https://profmmom.org/

Audit scope: public-facing inspection only. Private infrastructure, CMS, hosting, source repository, database, analytics, form delivery and backup status have not been verified.

## Initial findings requiring owner confirmation

- Existing site contains Home, About, Research, Publications, Teaching, Conferences, Awards, Media, Contact and Mentorship content.
- The About material appears to combine biography, CV, career history, qualifications and personal information.
- Public personal details (including residential and family information) require a privacy review and explicit approval before migration.
- Employment dates and descriptions need reconciliation against an authoritative CV and appointment records.
- Awards page appears to contain placeholder entries. Do not migrate unverified awards.
- Publication records require metadata validation (authors, title, journal/publisher, year, DOI, abstract and external landing page).
- Research projects and conference entries require current/historical status checks.
- Media entries need source URLs, dates, captions and permission checks.
- Contact and mentorship form delivery and file handling need end-to-end verification.

## Infrastructure unknowns

- Domain registrar and account owner
- DNS provider and current records
- Hosting provider and account owner
- CMS / framework / version
- Source repository and deployment pipeline
- Database and file storage
- Contact form provider and destination
- Mentorship upload storage, access controls and retention
- SSL renewal and backup / restore process
- Analytics, Search Console and existing SEO metadata

## Migration rules

1. Obtain a complete backup before changes.
2. Do not delete or overwrite the existing site during the rebuild.
3. Preserve current URL inventory and map redirects.
4. Do not publish personal information without approval.
5. Do not migrate placeholders or unverified claims as facts.
6. Keep a source reference for each migrated academic or professional claim.
7. Obtain usage rights for all portraits, event photographs, videos and documents.
