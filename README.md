# Tomasz Nilipiuk

**Full-stack developer** · React, Next.js, TypeScript, PostgreSQL

I build and deploy web apps, including sign-in and Stripe payments. My background includes remote customer support at Viagogo. I hold the CompTIA Security+ certification and speak English and Polish.

[Portfolio](https://jade-moonbeam-cd3195.netlify.app/) · [LinkedIn](https://www.linkedin.com/in/tomasz-nilipiuk-b5b88a239/) · [tnil1143@gmail.com](mailto:tnil1143@gmail.com)

## Featured projects

I built these two with an AI coding agent (Claude Code).

### Nil Dental Studio

<a href="https://jade-moonbeam-cd3195.netlify.app/projects/nil-dental"><img src="./public/screenshoots/nil-dental-home.webp" alt="Nil Dental Studio home page" width="520"></a>

Booking site for a fictional dental clinic, in English and Polish. Patients pick a free time and pay through Stripe Checkout in test mode.

- **No double bookings:** a PostgreSQL `EXCLUDE` constraint rejects overlapping appointments, even when two patients book at the same moment.
- **Clock changes:** all conversions use the clinic's time zone, and unit tests cover both days a year when the clocks change.
- **Payments:** the Stripe webhook and the patient's return to the site call the same function, so a visit is confirmed only once.

Next.js · TypeScript · PostgreSQL · Drizzle ORM · Stripe · Tailwind CSS

[Live demo](https://nil-dental-studio.vercel.app) · [Case study](https://jade-moonbeam-cd3195.netlify.app/projects/nil-dental) · [Source code](https://github.com/nil1143/nil-dental-studio)

### Atelier Store

<a href="https://atelier-store-red.vercel.app"><img src="./public/screenshoots/atelier-home.webp" alt="Atelier Store home page" width="520"></a>

Fashion store with search, a shopping bag, Stripe Checkout in test mode, and an admin area for products, categories and orders. Based on a course project.

- **Stock goes down once per order:** one database transaction marks the order as paid and reduces stock, even if the same payment is reported twice.
- **Current prices at checkout:** shop pages are cached for speed, but checkout reads prices and stock directly from the database.

Next.js · TypeScript · PostgreSQL · Drizzle ORM · Stripe · Tailwind CSS

[Live demo](https://atelier-store-red.vercel.app) · [Case study](https://jade-moonbeam-cd3195.netlify.app/projects/atelier) · [Source code](https://github.com/nil1143/atelier-store)

## Earlier project

### JobSearch

Job board where employers create listings and pay for them through Stripe Checkout, and job seekers filter and save them. Based on a course project.

Next.js · TypeScript · PostgreSQL · Prisma · Stripe · Tailwind CSS

[Live demo](https://job-search-roan.vercel.app) · [Case study](https://jade-moonbeam-cd3195.netlify.app/projects/job-search) · [Source code](https://github.com/nil1143/job-search)

---

This repository also holds the source code of [my portfolio](https://jade-moonbeam-cd3195.netlify.app/), built with Next.js, TypeScript, Tailwind CSS and shadcn/ui. To run it locally: `pnpm install`, then `pnpm dev`.
