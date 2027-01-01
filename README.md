# Tomasz Nilipiuk

**Full-stack developer** · React, Next.js, TypeScript, PostgreSQL

I build and deploy web apps, including sign-in, Stripe payments and real-time chat. My background includes remote customer support at Viagogo. I hold the CompTIA Security+ certification and speak English and Polish.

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

## More projects

I wrote these without AI.

| Project | What it is | Stack | Links |
| --- | --- | --- | --- |
| **JobSearch** | Job board with paid listings, filters and saved jobs | Next.js, TypeScript, Prisma, PostgreSQL, Stripe | [Demo](https://job-search-roan.vercel.app) · [Code](https://github.com/nil1143/job-search) |
| **Evently** | Event platform where users create events and buy tickets | Next.js, TypeScript, MongoDB, Stripe, Clerk | [Demo](https://event-mern-nine.vercel.app/) · [Code](https://github.com/nil1143/event-mern) |
| **Streamify** | Language-exchange app with real-time chat and video calls | React, JavaScript, Express, MongoDB, Stream | [Demo](https://streamify-bmad.onrender.com) (first load can take 30 s) · [Code](https://github.com/nil1143/streamify) |
| **nilAI** | Landing page for a fictional AI video editor | React, Vite, Tailwind CSS | [Demo](https://saas-landing-pi.vercel.app/) · [Code](https://github.com/nil1143/saas_landing_stripe) |
| **Agency App** | Digital agency website with dark mode and a contact form | React, Vite, Tailwind CSS | [Demo](https://calm-sopapillas-ca278b.netlify.app/) · [Code](https://github.com/nil1143/agency-app) |

---

This repository also holds the source code of [my portfolio](https://jade-moonbeam-cd3195.netlify.app/), built with Next.js, TypeScript, Tailwind CSS and shadcn/ui. To run it locally: `pnpm install`, then `pnpm dev`.
