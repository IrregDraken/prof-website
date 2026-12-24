# Prof Mmom website: content migration review

Source reviewed: https://profmmom.org/ and its public About, Research, Publications, Teachings, Conferences & Talks, Awards & Recognitions, Media & Outreach, Contact, Mentorship and Terms pages.

This is a migration inventory, not approval to republish every existing statement. The owner must approve the final content and rights for every image, video, PDF and third-party excerpt.

## Existing information inventory

| Existing section | Current material found | Proposed destination |
|---|---|---|
| Home | Profile introduction, research highlights, achievements, publication list, contact details | Home, profile, research focus, awards, publications |
| About | Biography, qualifications, career history, professional memberships, mission/vision, awards | Profile document and About page |
| Research | Four research themes, two ongoing project descriptions, no completed projects listed | Research focus and research project records |
| Publications | Ten items surfaced on the homepage; five detailed entries on the publications page; some abstracts and full-text links | Publications archive |
| Teachings | Six course entries and a mentorship description | Teaching resources |
| Conferences & Talks | Five conference records and past speaking topics | Engagements archive |
| Awards & Recognitions | Eight titles referenced in the About section; five detailed awards on the awards page | Recognition archive |
| Media & Outreach | Five media appearance entries and six outreach activity entries | Media appearances and activities |
| Mentorship | Form requests name, email, phone, education, interests, motivation and a PDF CV | Mentorship programme and a separate private application workflow |
| Contact | Public email and office address, plus a contact form | Contact page and verified public profile fields |
| Legal | Terms page dated 3 December 2024; privacy page could not be retrieved during this audit | Reviewed Terms and Privacy pages |

## Migration blockers and verification flags

1. **Conflicting appointment dates:** the About page describes the Commissioner for Education appointment as beginning 9 July 2022 and continuing to date in one section, while the employment history lists July 2012 to May 2024. The owner must confirm the correct dates, title and current status before publication.
2. **Conflicting award date:** the homepage lists “The Most Philanthropic Man of the Year” as 14 October 2023, while the awards page lists 14 October 2022. Do not choose a date without evidence.
3. **Placeholder awards:** the awards page includes “Honorary Doctorate in Environmental Science” with “[University Name]” and “Distinguished Scholar Award” with “[Research Organization Name]”. These are placeholders and must not be migrated as real awards.
4. **Media and outreach evidence:** some entries have no original article link and use generic locations such as “City Center”, “Downtown” and “Neighborhood Center”. Verify the event, date, location, outlet and source URL before publishing.
5. **Research project status:** the Research page lists two ongoing projects but says there is no record of completed projects. Confirm current status and collaborators.
6. **Publication metadata:** the homepage and publications page expose different counts. Verify titles, author order, journal, year, volume, issue, pages, DOI and full-text permissions against the actual publications or CV.
7. **Teaching records:** confirm course codes, titles, levels and whether the listed courses are current or historical.
8. **Contact details:** the current site lists info@profmmom.org and an office address. Confirm both before making them defaults in the rebuilt site.
9. **Privacy and legal:** the privacy page was not accessible to the audit crawler. The Terms page is dated 2024 and leaves contact fields blank. Both legal pages need owner review before production forms are enabled.

## Personal information not to migrate by default

The current About page includes date of birth, home address, family member names, marital/family details, religious background and a personal mobile number. These are not necessary for a professional academic portfolio. Exclude them unless the owner explicitly requests specific items and confirms they should remain public.

## Asset and rights checks

- Confirm the professor or client owns, or has permission to publish, each portrait, event photograph, video, presentation and PDF.
- Keep publisher-owned article PDFs off the public asset library unless redistribution is permitted.
- Do not upload private CVs, mentorship applications, internal award evidence or personal documents to Sanity's public asset library.
- Keep original source URLs for journal, media and institutional records where available.

## Legacy URL redirects

The new site redirects these current routes:

- /researches → /research
- /teachings → /teaching
- /conferences-and-talks → /engagements
- /awards-and-recognitions → /recognition
- /media-and-outreach → /media
- /privacy-policy → /privacy
- /terms-and-conditions → /terms

Preserve /about, /publications, /contact and /mentorship. Check Search Console and server logs after launch for additional paths before retiring the old site.

## Import sequence

1. Owner supplies the latest approved CV and bibliography.
2. Verify appointment dates, titles, awards, research projects and publication metadata.
3. Approve the public biography and remove unnecessary personal details.
4. Verify media appearances and event evidence.
5. Confirm image, video and document publication rights.
6. Import only approved content into the owner-owned Sanity project.
7. Review all public pages with the owner before DNS cutover.
