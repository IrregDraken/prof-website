# Professor Mmom Website

Official academic, research, public-engagement and professional platform for Professor Prince Chinedu Mmom.

## Product direction

A content-managed hybrid academic and public leadership website. The owner can independently create, edit, schedule, publish and archive activities, images, videos, publications, research, events and other professional work. Optional website managers can be invited later with restricted permissions.

## Planned stack

- Next.js App Router + TypeScript
- Tailwind CSS
- Sanity Studio for structured content and editorial workflows
- Sanity asset library for images and approved public documents
- Mux or an equivalent managed video platform for direct video uploads and streaming
- Vercel for deployment
- Resend for transactional email

The stack is a proposed implementation direction, not yet connected to production services.

## Repository status

The public site now reads the homepage profile, featured items, activities, publications and engagements from Sanity. Public archives have content-driven listing pages and slug-based detail routes. The homepage includes CMS-managed research highlights and awards; media appearances and outreach activities have their own sections. Sanity Studio supports image/file assets and a custom Mux direct-video uploader. Contact delivery is wired to Resend but remains disabled until the owner configures the sender and recipient. Production service accounts and credentials still need to be connected.

## Development

Run npm install, copy .env.example to .env.local, configure the client-owned Sanity project, then run npm run dev. See the docs folder for the product specification, content model, audit notes, admin guide and deployment plan.

## Security

Never commit API keys, passwords, private CVs, mentorship application files, production exports or other personal data. Use environment variables and private storage with access controls.
