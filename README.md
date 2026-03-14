# Iman Nilforoush — Personal Portfolio

A professional, recruiter-friendly portfolio for software engineering and AI/ML roles. Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Next.js** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (scroll and hover animations)
- Responsive, dark theme, accessible

## Run Locally

1. **Install dependencies** (if not already done):
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Before You Share

1. **Update links and resume**
   - Edit `src/lib/content.ts` and set:
     - `LINKS.github` — your GitHub profile URL
     - `LINKS.linkedin` — your LinkedIn profile URL
     - `LINKS.email` — your email (e.g. `mailto:you@uw.edu`)
     - `LINKS.resume` — path to your resume PDF (e.g. `/resume.pdf`)

2. **Add your resume PDF**
   - Add your resume to the `public/` folder (e.g. `public/resume.pdf`).
   - Set `LINKS.resume` in `src/lib/content.ts` to that path (e.g. `/resume.pdf`). If the file is missing, the Download Resume button will still work but will 404 until you add the file.

3. **Project links**
   - In `src/lib/content.ts`, update each project’s `github` and `demo` URLs. Leave `demo` as `""` if you don’t have a live link.

## Deploy to Vercel

1. **Push your repo to GitHub** (if not already).

2. **Import the project on Vercel**:
   - Go to [vercel.com](https://vercel.com) and sign in (e.g. with GitHub).
   - Click **Add New** → **Project**.
   - Import your GitHub repository for this portfolio.
   - Leave **Framework Preset** as **Next.js** and **Root Directory** as `.`.
   - Click **Deploy**.

3. **Optional: custom domain**
   - After deploy, go to **Project → Settings → Domains** and add your domain.

4. **Resume and env**
   - The site is static/frontend; no environment variables are required for basic use.
   - To make the contact form actually send email, add a service (e.g. Formspree, Netlify Forms) and wire the form in `src/components/Contact.tsx`.

If you see a Next.js warning about multiple lockfiles (e.g. a parent directory), you can ignore it or set `turbopack.root` in `next.config.ts`; the app will still build and run.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx    # Root layout, metadata, Navbar/Footer
│   ├── page.tsx      # Home page (all sections)
│   └── globals.css   # Global styles, theme variables
├── components/
│   ├── Navbar.tsx    # Sticky nav + mobile menu
│   ├── Footer.tsx    # Footer with links
│   ├── Section.tsx   # Reusable section + scroll animation
│   ├── Hero.tsx      # Hero with CTAs and social links
│   ├── About.tsx     # About + “What I bring” cards
│   ├── Projects.tsx  # Featured projects + category filter
│   ├── Experience.tsx# Experience timeline
│   ├── Skills.tsx    # Skills by category
│   ├── Education.tsx # Education + coursework
│   └── Contact.tsx   # Contact copy + form (frontend-only)
└── lib/
    └── content.ts    # All editable copy, links, projects, experience, skills, education
```

## Editing Content

- **Copy, links, projects, experience, skills, education**: edit `src/lib/content.ts`.
- **Section structure and layout**: edit the corresponding component in `src/components/`.

## Scripts

| Command       | Description                |
|--------------|----------------------------|
| `npm run dev`| Start dev server           |
| `npm run build` | Production build        |
| `npm run start` | Start production server |
| `npm run lint`  | Run ESLint              |

## License

Private use. All rights reserved.
