# MERN Stack Developer Portfolio

A responsive single-page developer portfolio built with React, Vite, strict TypeScript, Tailwind CSS v4, Framer Motion, and Lucide React.

## Requirements

- Node.js 20.19+ or 22.12+
- npm 10+

## Install and run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Production build

```bash
npm run typecheck
npm run build
npm run preview
```

The production output is written to `dist/`.

## Configuration

Edit **`src/data/portfolioData.ts`** to configure:

- `personalInfo.fullName`, `email`, `phone`, and social profile URLs.
- Professional summary and title.
- Skills, professional experience, and project content.
- Each project's `liveDemoUrl` and `githubUrl`.

Leave unavailable URLs as `undefined`. The UI conditionally hides unavailable contact links and project anchors. The contact form sends real messages through [EmailJS](https://www.emailjs.com/) directly from the browser. No custom backend is required.

### Configure EmailJS

1. Create an account at [EmailJS](https://www.emailjs.com/) and add an email service connected to the inbox where you want to receive portfolio messages.
2. Create an EmailJS email template. Configure its **To Email** field as `{{to_email}}`, its **Reply-To** field as `{{reply_to}}`, and use these template variables in the subject/body:
   - `{{to_email}}` — your receiving email address.
   - `{{from_name}}` — the visitor's name.
   - `{{reply_to}}` — the visitor's email address.
   - `{{subject}}` — the submitted subject.
   - `{{message}}` — the submitted message.
3. Copy `.env.example` to `.env` in the project root.
4. Set `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` using the values from your EmailJS account.
5. Set `personalInfo.email` in `src/data/portfolioData.ts` to the email address that should receive messages.
6. Restart the Vite development server after changing `.env` values.

Example template content:

```text
Subject: {{subject}}

You received a new portfolio contact message.

Name: {{from_name}}
Email: {{reply_to}}

Message:
{{message}}
```

The EmailJS public key is intended for browser use, so it is not a server-side secret. Restrict allowed origins/domains in your EmailJS account and configure the provider's available anti-abuse protections and usage limits. Never put an email service password or private API key in a `VITE_` variable. The form validates required fields, prevents duplicate submissions while sending, reports success/failure, and resets only after EmailJS confirms success.

Replace the neutral CSS project visuals in `src/components/common/ProjectVisual.tsx` with genuine project screenshots when they are available. Do not add fabricated screenshots or metrics.

## Architecture

```text
src/
├── components/
│   ├── common/       # Reusable visual primitives
│   ├── layout/       # Navbar and footer
│   └── sections/     # Hero, about, skills, experience, projects, contact
├── data/             # Centralized portfolio content
├── hooks/            # Theme and active-section behavior
├── layouts/          # Shared page layout
├── pages/            # SPA page composition
├── types/            # Strict TypeScript domain types
├── utils/            # Navigation helpers
├── App.tsx
├── index.css
└── main.tsx
```

## Navigation and section IDs

This is a single-page application with no client-side router because all navigation targets are sections on the same page. The navbar uses these IDs:

- `home`
- `about`
- `skills`
- `experience`
- `projects`
- `contact`

`IntersectionObserver` drives active navigation highlighting. Section scrolling uses `scrollIntoView`, and CSS scroll margin accounts for the sticky navbar.

## Notes

- Theme preference is stored in browser `localStorage` under `portfolio-theme`.
- Framer Motion animations respect `prefers-reduced-motion`.
- Tailwind CSS v4 is installed through the Vite plugin. The current design uses a small custom CSS design system for precise responsive styling; Tailwind utilities can be introduced alongside it.
- No backend, API, router, analytics, or form provider is required to run this static portfolio.
