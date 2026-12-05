# Project: Campus Notes and PYQ Portal (Test Version v0.1)

## Goal
A centralised website where students of the MCA department at AEC (Assam Engineering College, Guwahati, under Assam Science and Technology University) can find class notes, PPTs, assignments and previous year questions (PYQs) in one place. Students currently waste time asking seniors and friends before exams. This test version is for MCA Semester 1 only. The main focus of v0.1 is the look, feel and browsing experience.

## Stack
- Next.js (App Router) with TypeScript, exported as a static site (no backend)
- Tailwind CSS
- Framer Motion for animations
- Deployable on Vercel, Netlify or GitHub Pages
(If a simpler setup such as Vite + React fits better, it is fine to use it. Keep it static.)

## Data source
- Files stay in Google Drive. Do NOT download or copy them into the repo.
- All resources are listed in one data file: `src/data/resources.ts` (typed array). Add a second file `src/data/subjects.ts` for subjects.
- The site stores only the Drive file ID and shows the file with Drive's preview embed:
  `https://drive.google.com/file/d/<DRIVE_FILE_ID>/preview`
  and an "Open in Drive" link: `https://drive.google.com/file/d/<DRIVE_FILE_ID>/view`
- You cannot read the Drive folder yourself. Use placeholder entries with fake IDs (clearly marked `TODO_REPLACE_ID`) until the real data file is provided.

### Subject shape
```ts
type Subject = {
  slug: string;          // "coa", "daa", "dbms", "os", "ptpj", "dsc", "mfc"
  code: string;          // short tag used in Drive folder names, e.g. "COA"
  name: string;          // full name
  semester: number;      // 1 for now
  program: "MCA";
  appliesTo: "all" | "non-cs-only";  // Mathematical Foundation of Computing is non-CS only; show a badge
};
```

### Resource shape
```ts
type ResourceType =
  | "notes" | "ppt" | "assignment"
  | "pyq_cat1" | "pyq_cat2" | "pyq_endsem" | "syllabus";

type Resource = {
  id: string;
  subjectSlug: string;
  type: ResourceType;
  title: string;
  year?: number;          // exam year for PYQs
  driveFileId: string;
  contributedBy: string;  // name shown on the card
  addedOn: string;        // ISO date
};
```

### Semester 1 subjects
- DSC: Data Structures using C
- COA: Computer Organization and Architecture
- DAA: Design and Analysis of Algorithms
- DBMS: Advanced Database Systems
- MFC: Mathematical Foundation of Computing (non-CS only badge)
- OS: Operating Systems
- PTPJ: Programming Techniques using Python and Java

Each subject has three groups: Assignments, Class notes and PPTs, PYQ (CAT 1, CAT 2, End Sem). There is also a Semester 1 syllabus PDF.

## Pages
1. `/` Landing page: hero section, short pitch, a "Browse Semester 1" button, a few stats (subjects count, resources count), how it works, contribute section, footer.
2. `/mca/sem1` Grid of subject cards.
3. `/mca/sem1/[subject]` Subject page with tabs: Notes and PPTs, Assignments, PYQ. PYQ tab has sub-filters for CAT 1, CAT 2, End Sem and a year filter.
4. A global search (client-side) over subject names and resource titles.
5. A file preview modal: embedded Drive preview, an "Open in Drive" button, and the "Contributed by" name.
6. A "Login" button in the navbar that only opens a small "Coming soon" popup. No real auth.
7. A "Contribute" button that links to an external Google Form URL kept in one constant (`CONTRIBUTE_FORM_URL`, placeholder for now).

## Design direction
- Tech theme: dark background, neon accent colors (cyan and violet), monospace headings or a terminal-style hero, subtle grid or particle background.
- Dynamic effects: smooth page and card transitions, hover glow on cards, animated counters, typing effect in the hero. Keep effects tasteful.
- Most users open this on a phone, often on slow data right before exams. So:
  - Fully responsive, mobile first.
  - Keep effects light (respect `prefers-reduced-motion`), no heavy libraries or huge images.
  - Browsing pages (subject and resource lists) must stay fast and simple. Put the heaviest effects on the landing page.
- Good contrast and readable text. Keyboard accessible.

## Out of scope for v0.1 (do NOT build)
- Real login or user accounts
- Database or any backend API
- File upload and admin approval panel
- Upvotes, leaderboards, comments, analytics, AI features
- Other semesters or departments (but keep the data model ready to add them)
- The textbook folder ("[Book] Data Structures using C"): do not list it publicly

## Rules for the agent
- Keep code simple and readable. The developer is a student learning, so add short comments on non-obvious parts.
- Do not add dependencies without a reason. Mention any new dependency you add.
- Keep all data in `src/data/`, separate from components, so a database can replace it later without rewriting the UI.
- Do not invent real Drive IDs or fake contributor names that look real. Use clearly marked placeholders.
- Footer must include a short disclaimer: materials are shared for student reference, and a contact email for takedown requests (placeholder `TODO_CONTACT_EMAIL`).
- Before finishing a task, run the build and fix errors.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
