import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiMongodb,
  SiPrisma,
  SiDrizzle,
  SiStripe,
  SiExpress,
  SiHtml5,
  SiNodedotjs,
  SiVite,
  SiGit,
  SiPostgresql,
  SiShadcnui,
  SiNetlify,
  SiVercel,
} from "react-icons/si";

import { BiLogoVisualStudio } from "react-icons/bi";

// Define technologies with their colors FIRST
export const technologies = {
  javascript: { icon: SiJavascript, name: "JavaScript", color: "#F7DF1E" },
  typescript: { icon: SiTypescript, name: "TypeScript", color: "#3178C6" },
  react: { icon: SiReact, name: "React", color: "#61DAFB" },
  nextjs: { icon: SiNextdotjs, name: "Next.js", color: "currentColor" },
  nodejs: { icon: SiNodedotjs, name: "Node.js", color: "#339933" },
  tailwind: { icon: SiTailwindcss, name: "Tailwind CSS", color: "#06B6D4" },
  mongodb: { icon: SiMongodb, name: "MongoDB", color: "#47A248" },
  prisma: { icon: SiPrisma, name: "Prisma", color: "currentColor" },
  drizzle: { icon: SiDrizzle, name: "Drizzle ORM", color: "currentColor" },
  stripe: { icon: SiStripe, name: "Stripe", color: "#635BFF" },
  express: { icon: SiExpress, name: "Express", color: "currentColor" },
  vite: { icon: SiVite, name: "Vite", color: "#646CFF" },
  html5: { icon: SiHtml5, name: "HTML5", color: "#E34F26" },
  git: { icon: SiGit, name: "Git", color: "#F05032" },
  postgresql: { icon: SiPostgresql, name: "PostgreSQL", color: "#4169E1" },
  vscode: { icon: BiLogoVisualStudio, name: "VS Code", color: "#007ACC" },
  shadcn: { icon: SiShadcnui, name: "shadcn/ui", color: "currentColor" },
  vercel: { icon: SiVercel, name: "Vercel", color: "currentColor" },
  netlify: { icon: SiNetlify, name: "Netlify", color: "#00C7B7" },
};

import type { Experience } from "@/types/experience";
import type { Project } from "@/types/project";

export const skills = [
  {
    group: "Frontend",
    items: [
      technologies.react,
      technologies.javascript,
      technologies.nextjs,
      technologies.typescript,
      technologies.vite,
      technologies.tailwind,
      technologies.shadcn,
    ],
  },
  {
    group: "Backend",
    items: [
      technologies.nodejs,
      technologies.express,
      technologies.mongodb,
      technologies.postgresql,
      technologies.prisma,
    ],
  },
  {
    group: "Tools & platforms",
    items: [
      technologies.vscode,
      technologies.git,
      technologies.stripe,
      technologies.vercel,
      technologies.netlify,
    ],
  },
];

export const experiences: Experience[] = [
  {
    title: "Independent Developer",
    company_name: "Side Projects",
    points: [
      "Built and deployed full-stack and frontend applications, with live demos and public source code.",
      "Deployed projects to Vercel, Netlify and Render.",
      "Streamify App – Language-learning chat app. Features include real-time messaging, video calls, friend requests, theming and a responsive UI.",
      "Evently App – Full-stack event platform. Implemented authentication, CRUD event management, ticket checkout and user dashboard.",
      "Job Search Platform – Job board built with Next.js, Prisma and PostgreSQL, with OAuth sign-in, job filtering and paid listings.",
    ],
  },
  {
    title: "Customer Service Assistant, remote",
    company_name: "Viagogo",
    points: [
      "Assisted customers with event and ticket management via phone and email, resolving inquiries efficiently.",
      "Handled troubleshooting, refunds, and escalations following company procedures to achieve timely resolutions.",
      "Collaborated with cross‑functional teams using Slack and Microsoft Teams to share ticket updates and coordinate actions.",
      "Documented recurring issues and provided actionable feedback to product and engineering teams.",
      "Maintained accurate case records and prioritised escalations to improve customer satisfaction.",
    ],
  },
  {
    title: "Kitchen Supervisor",
    company_name: "Adare Manor Hotel",
    points: [
      "Coordinated a kitchen team and delegated tasks during busy periods.",
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "nil-dental",
    name: "Nil Dental Studio",
    description:
      "Booking site for a fictional dental clinic, in English and Polish. Signed-in patients pick a free time and pay for the visit through Stripe Checkout in test mode.",
    technologies: [
      technologies.typescript,
      technologies.nextjs,
      technologies.postgresql,
      technologies.drizzle,
      technologies.stripe,
      technologies.tailwind,
    ],
    image: "/screenshoots/nil-dental-home.webp",
    images: [
      "/screenshoots/nil-dental-home.webp",
      "/screenshoots/nil-dental-services.webp",
      "/screenshoots/nil-dental-service.webp",
      "/screenshoots/nil-dental-home-pl.webp",
    ],
    source_code_link: "https://github.com/nil1143/nil-dental-studio",
    live_link: "https://nil-dental-studio.vercel.app",
    category: "full-stack",
    featured: true,
    aiAssisted: true,
    decisions: [
      {
        title: "No double bookings",
        problem:
          "Two patients can pick the same time at the same moment, and a check in application code can miss that.",
        decision:
          "PostgreSQL enforces the rule. An EXCLUDE constraint rejects any pending or confirmed appointment that overlaps another one.",
        result:
          "Only one of the two bookings is saved. The other patient is asked to choose another time.",
      },
      {
        title: "Clinic time and clock changes",
        problem:
          "Opening hours are in local clinic time, appointments are stored as exact instants, and the difference between them changes twice a year.",
        decision:
          "One module does every conversion in the Europe/Warsaw time zone, whatever time zone the server or browser uses.",
        result:
          "Unit tests cover both clock-change days, including the hour that is skipped and the hour that happens twice.",
      },
      {
        title: "Two paths that confirm one payment",
        problem:
          "The Stripe webhook and the patient's return to the site can arrive in any order, and the patient may never come back.",
        decision:
          "Both call the same function. It reads the payment from Stripe again and confirms the visit only if it is still pending.",
        result:
          "A visit is confirmed once. If a payment arrives after someone else has taken the time, the code refunds it.",
      },
      {
        title: "Two complete languages",
        problem:
          "Translations drift apart when text is added in one language and forgotten in the other.",
        decision:
          "Each language has its own URLs and a full dictionary, with no silent fallback for interface text.",
        result:
          "A key missing in Polish fails the build, and a test catches extra keys and mismatched placeholders.",
      },
    ],
    features: [
      {
        title: "Services and prices",
        description: "Each service has its own page with a duration and a price",
      },
      {
        title: "Booking",
        description:
          "Free times for the next 14 days, based on opening hours and existing visits",
      },
      {
        title: "Patient account",
        description:
          "Email and password sign-in with Better Auth, plus a list of upcoming and past visits",
      },
      {
        title: "Language switch",
        description: "Opens the same page in the other language",
      },
    ],
  },
  {
    slug: "atelier",
    name: "Atelier Store",
    description:
      "Fashion storefront with search, a shopping bag, Stripe Checkout in test mode, and an admin area for products, categories and orders. Based on a course project.",
    technologies: [
      technologies.typescript,
      technologies.nextjs,
      technologies.postgresql,
      technologies.drizzle,
      technologies.stripe,
      technologies.tailwind,
    ],
    image: "/screenshoots/atelier-home.webp",
    images: [
      "/screenshoots/atelier-home.webp",
      "/screenshoots/atelier-category.webp",
      "/screenshoots/atelier-bag.webp",
      "/screenshoots/atelier-admin-products.webp",
    ],
    source_code_link: "https://github.com/nil1143/atelier-store",
    live_link: "https://atelier-store-red.vercel.app",
    category: "full-stack",
    featured: true,
    aiAssisted: true,
    decisions: [
      {
        title: "Stock goes down once per order",
        problem:
          "The Stripe webhook and the buyer's return page can both report the same payment, so stock could be reduced twice.",
        decision:
          "One database transaction marks the order as paid and reduces stock. Only the first caller finds the order still pending.",
        result:
          "Repeated or simultaneous reports of the same payment change nothing.",
      },
      {
        title: "Fast pages, current prices",
        problem:
          "Shop pages are cached for speed, so a price on the page can be a few minutes old.",
        decision:
          "Checkout reads prices and stock directly from the database, never from the cache or the browser.",
        result:
          "The order uses the current price. If an item is no longer available in that quantity, the buyer sees the updated bag before paying.",
      },
      {
        title: "Admin works on live data",
        problem:
          "An admin who sees an old stock number could save it over a recent sale.",
        decision:
          "Admin pages skip the cache, and every save refreshes the cached shop pages. Each admin page and action checks the user's role on the server.",
        result:
          "Admins open current numbers and shoppers see the change on their next request. If a sale and a stock edit happen at the same moment, the last write wins.",
      },
    ],
    features: [
      {
        title: "Catalogue and search",
        description:
          "Collections by department and type, product pages with a gallery, and product search",
      },
      {
        title: "Bag and checkout",
        description:
          "Shopping bag and Stripe Checkout, with an order confirmation page",
      },
      {
        title: "Customer account",
        description:
          "Email and password sign-in with Better Auth, plus order history",
      },
      {
        title: "Admin area",
        description: "Add and edit products and categories, update stock, view orders",
      },
    ],
  },
  {
    slug: "job-search",
    name: "JobSearch App",
    description:
      "Job board built with Next.js, TypeScript, Prisma and PostgreSQL. Employers post paid listings, and job seekers search, filter and save them.",
    technologies: [
      technologies.typescript,
      technologies.nextjs,
      technologies.nodejs,
      technologies.prisma,
      technologies.stripe,
      technologies.tailwind,
    ],
    image: "/project-img-jobsearch.png",
    images: [
      "/screenshoots/job-search-onboarding.png",
      "/screenshoots/job-search-home.png",
      "/screenshoots/job-search-detail.png",
    ],
    source_code_link: "https://github.com/nil1143/job-search",
    live_link: "https://job-search-roan.vercel.app",
    category: "full-stack",
    aiAssisted: false,
    features: [
      {
        title: "Advanced Job Search",
        description:
          "Filter jobs by type and location, with filters kept in the URL",
      },
      {
        title: "Dual User Roles",
        description:
          "Separate onboarding flows for job seekers and companies",
      },
      {
        title: "Stripe Payment Integration",
        description:
          "Tiered pricing for job listings (30, 60, 90 days) with secure checkout flow",
      },
      {
        title: "Job Management",
        description:
          "Create, edit, and manage job postings with draft-to-active status workflow",
      },
      {
        title: "Saved Jobs",
        description:
          "Bookmark listings and find them later in one place",
      },
    ],
    highlights: [
      {
        title: "Next.js 15 Server Actions",
        description:
          "Server mutations with Zod validation",
      },
      {
        title: "URL-Based State Management",
        description:
          "Search filters persist via URL params with seamless client-side navigation",
      },
      {
        title: "OAuth Authentication",
        description:
          "NextAuth.js integration with GitHub/Google providers and protected routes",
      },
    ],
  },
  {
    slug: "evently",
    name: "Evently",
    description:
      "Full-stack event management application built with Next.js, TypeScript and MongoDB. Users create events and buy tickets through Stripe.",
    technologies: [
      technologies.typescript,
      technologies.nextjs,
      technologies.mongodb,
      technologies.stripe,
      technologies.tailwind,
    ],
    image: "/project-img-event.png",
    images: [
      "/screenshoots/event-home2.png",
      "/screenshoots/event-detail.png",
      "/screenshoots/event-mytickets.png",
      "/screenshoots/event-signup.png",
      "/screenshoots/event-create.png",
      "/screenshoots/event-settings.png",
    ],
    source_code_link: "https://github.com/nil1143/event-mern",
    live_link: "https://event-mern-nine.vercel.app/",
    category: "full-stack",
    aiAssisted: false,
    features: [
      {
        title: "Clerk Authentication",
        description:
          "Secure user signup/sign-in, profiles, and session management",
      },
      {
        title: "CRUD Event Management",
        description:
          "Create, read, update, delete events with metadata (date, location, description)",
      },
      {
        title: "Ticket checkout",
        description: "Secure checkout and payment handling with Stripe",
      },
      {
        title: "Search & Filter",
        description: "Filterable discovery and related-event recommendations",
      },
      {
        title: "User Dashboard & Orders",
        description:
          "View and manage created events, tickets, and order search",
      },
    ],
    highlights: [
      {
        title: "Next.js Server Actions",
        description:
          "Server-side, type-safe mutations and simplified API surface",
      },
      {
        title: "TypeScript-first codebase",
        description: "Full typing for safety and better DX",
      },
      {
        title: "UploadThing for images",
        description: "Event image uploads handled by UploadThing",
      },
    ],
  },
  {
    slug: "streamify",
    name: "Streamify Chat App",
    description:
      "Language-exchange chat app built on the MERN stack. Users find partners, send friend requests, chat in real time and start video calls.",
    technologies: [
      technologies.javascript,
      technologies.react,
      technologies.vite, // Add - mentioned in description: "React + Vite"
      technologies.nodejs, // Add - MERN stack = Node.js backend
      technologies.express, // Add - Express backend
      technologies.mongodb,
      technologies.tailwind,
    ],
    image: "/screenshoots/streamify-dashboard.png",
    images: [
      "/screenshoots/streamify-dashboard.png",
      "/screenshoots/streamify-onboarding.png",
      "/screenshoots/streamify-notifications.png",
      "/screenshoots/streamify-create.png",
      "/screenshoots/streamify-chat.png",
      "/screenshoots/streamify-call.png",
    ],
    source_code_link: "https://github.com/nil1143/streamify",
    live_link: "https://streamify-bmad.onrender.com",
    demo_note:
      "The demo runs on free hosting, so the first load can take about 30 seconds.",
    category: "full-stack",
    aiAssisted: false,
    features: [
      {
        title: "Real-time Messaging",
        description:
          "Instant chat with language partners using Stream Chat SDK with message persistence",
      },
      {
        title: "Friend Discovery System",
        description:
          "Browse and connect with language partners through smart friend request workflow",
      },
      {
        title: "Video Calling",
        description:
          "Built-in video calls powered by Stream Video SDK with shareable call links",
      },
      {
        title: "Profile Customization",
        description:
          "Complete onboarding with language preferences, location, and bio setup",
      },
      {
        title: "Theme Switcher",
        description:
          "32 DaisyUI themes with localStorage persistence for personalized experience",
      },
    ],
    highlights: [
      {
        title: "React Query Integration",
        description:
          "Efficient server state management with caching and automatic refetching for smooth UX",
      },
      {
        title: "Responsive Design",
        description:
          "Mobile-first approach with Tailwind CSS and conditional sidebar rendering for all screen sizes",
      },
      {
        title: "Authentication Flow",
        description:
          "Secure JWT-based auth with HTTP-only cookies and protected routes using custom hooks",
      },
    ],
  },
  {
    slug: "nilai",
    name: "nilAI",
    description:
      "Single-page application showcasing a fictional AI video editing platform. Includes interactive pricing, smooth scroll navigation and a custom Tailwind design system.",
    technologies: [
      technologies.react,
      technologies.tailwind,
      technologies.vite,
    ],
    image: "/project-img-nilai2.png",
    images: [
      "/screenshoots/nilai1.png",
      "/screenshoots/nilai2.png",
      "/screenshoots/nilai3.png",
      "/screenshoots/nilai4.png",
      "/screenshoots/nilai5.png",
      "/screenshoots/nilai6.png",
    ],
    source_code_link: "https://github.com/nil1143/saas_landing_stripe",
    live_link: "https://saas-landing-pi.vercel.app/",
    category: "frontend",
    aiAssisted: false,

    // FEATURES: What the project has (user-facing)
    features: [
      {
        title: "Component Architecture",
        description:
          "Reusable button, accordion, and testimonial components with props-based customization",
      },
      {
        title: "Interactive Pricing",
        description:
          "Monthly/annual toggle with animated price transitions using react-countup",
      },
      {
        title: "Smooth Navigation",
        description:
          "React-scroll integration with active link highlighting and offset-adjusted positioning",
      },
      {
        title: "Custom Design System",
        description:
          "Cohesive color palette, custom shadows, and typography scale for consistent branding",
      },
    ],

    // HIGHLIGHTS: How you built it (technical achievements)
    highlights: [
      {
        title: "Tailwind CSS Mastery",
        description:
          "Extended framework with 9 custom gradients, shadow utilities, and pseudo-element patterns via index.css",
      },
      {
        title: "React State Optimization",
        description:
          "Implemented CountUp with preserveValue prop to prevent counter resets during parent re-renders",
      },
    ],
  },
  {
    slug: "agency-app",
    name: "Agency App",
    description:
      "Modern digital agency website built with React + Vite. Showcases services, portfolio, team members, and a contact form with Web3Forms. Includes scroll animations, a dark mode and a responsive layout.",
    technologies: [
      technologies.react,
      technologies.vite,
      technologies.tailwind,
      technologies.javascript,
    ],
    image: "/screenshoots/agency4.png",
    images: [
      "/screenshoots/agency4.png",
      "/screenshoots/agency5.png",
      "/screenshoots/agency6.png",
    ],
    source_code_link: "https://github.com/nil1143/agency-app",
    live_link: "https://calm-sopapillas-ca278b.netlify.app/",
    category: "frontend",
    aiAssisted: false,
    features: [
      {
        title: "Theme Toggle System",
        description:
          "Light/dark mode with localStorage persistence and OS preference detection for consistent theming across sessions.",
      },
      {
        title: "Custom Animated Cursor",
        description:
          "Dual-element cursor (dot + ring) with requestAnimationFrame for smooth, low‑overhead tracking and interactive states.",
      },
      {
        title: "Interactive Services & Portfolio",
        description:
          "Mouse-tracking gradients and hover scale transitions for service cards and portfolio items to increase engagement.",
      },
      {
        title: "Contact Form with Web3Forms",
        description:
          "Client-side form submissions via Web3Forms with real-time toast feedback and robust error handling—no backend required.",
      },
      {
        title: "Scroll-Based Animations & Responsive Nav",
        description:
          "Motion-powered entrance animations with viewport detection and a sticky, mobile-friendly navbar for smooth navigation.",
      },
    ],
    highlights: [
      {
        title: "Theme Persistence & System Preference",
        description:
          "Unified theme management using localStorage and prefers-color-scheme detection with dynamic class toggling for Tailwind dark mode.",
      },
      {
        title: "Interactive Gradient Implementation",
        description:
          "Mouse-relative gradient overlay using getBoundingClientRect(), blur filters and mix-blend-lighten for a polished, performant effect.",
      },
      {
        title: "Serverless Form Integration",
        description:
          "Seamless Web3Forms integration with toast notifications for success/error states, avoiding the need for a custom backend.",
      },
    ],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const otherProjects = projects.filter((project) => !project.featured);

export const getProjectBySlug = (slug: string) => {
  return projects.find((project) => project.slug === slug);
};
