# ASTU Study Hub (MCA Semester 1)

A centralised static portal for MCA Semester 1 notes, slides, assignments, syllabus, and previous year question papers (PYQs) at Assam Engineering College (AEC), Guwahati.

Students often waste time hunting through group chats and asking seniors for notes and question papers right before exams. This portal puts all Semester 1 materials in one fast, mobile-friendly place.

## Preview

[![ASTU Study Hub homepage](public/images/home-preview.png)](https://amincreatescode.github.io/astu-study-hub/)

## Features

- **Semester 1 & subject pages:** Browse all 7 MCA Semester 1 subjects (`DSC`, `COA`, `DAA`, `DBMS`, `MFC`, `OS`, `PTPJ`), including a `Non-CS only` badge on `MFC` and bulk CAT papers download.
- **PYQ filters:** Filter by `All`, `CAT 1`, `CAT 2`, `End Sem`, and exam year (newest first), with combined CAT 1 & 2 papers grouped cleanly in `All`.
- **`Ctrl+K` instant search:** Client-side command palette (with a mobile search button) across subject names, resource titles, types, and years.
- **File preview modal:** Embedded Google Drive preview with an `Open in Drive` link and contributor credit.
- **Contribute flow:** Links to the submission form with a follow-up prompt when returning to the site tab.

## Tech Stack

- Next.js (App Router, static export via `output: "export"`) + TypeScript
- Tailwind CSS
- Framer Motion
- `react-icons` and self-hosted `@fontsource` fonts
- Google Drive for file storage and previews (no backend or database)

## How the Data Works

- Source records live in `data-source/resources.csv` (storing Google Drive file IDs rather than copying files into the repo).
- Running `npm run generate-data` executes `scripts/generate-data.mjs` and rebuilds `src/data/resources.ts`, separating subject resources, `semesterResources` (such as the syllabus), and the bulk CAT `.zip` archive.
- Subject definitions are in `src/data/subjects.ts`, and site URLs/contact constants are in `src/data/constants.ts`.


## Contributing Materials

Have notes, slides, assignments, or question papers to share? Submit your Google Drive link through the [contribution form](https://forms.gle/fECLw1frSrzqASmy8).

## Disclaimer

This is a student-run project and is **not** an official website of Assam Engineering College (AEC) or Assam Science and Technology University (ASTU). Materials are shared solely for student reference.

For takedown or removal requests, contact `amin.mca-26-02@aec.ac.in`.

---

Built by Amin Barbhuiya, MCA 2026-28, Department of Computer Application, AEC.
