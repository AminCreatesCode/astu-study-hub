"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePortalOverlay } from "@/components/PortalOverlayProvider";
import { SubjectGrid } from "@/components/SubjectGrid";
import { getDriveDownloadUrl } from "@/data/constants";
import type { Resource } from "@/data/resources";
import type { Subject } from "@/data/subjects";
import {
  formatContributorName,
  RESOURCE_TYPE_LABELS,
  type DisplayResource,
  type SubjectTypeCounts,
} from "@/lib/resources";

type LandingPageProps = {
  subjects: Subject[];
  subjectBreakdown: Record<string, SubjectTypeCounts>;
  latestResources: DisplayResource[];
  bulkCatArchive: Resource | null;
  syllabusResource: DisplayResource | null;
};

/**
 * Landing page:
 * 1. Short one-line plain headline
 * 2. Prominent search bar triggering the Ctrl+K command palette
 * 3. 7 Semester 1 subject cards in a grid with real type counts
 * 4. "Latest added" row (opens Drive preview modal)
 * 5. Bulk CAT papers (.zip) download button (+ syllabus preview link)
 */
export function LandingPage({
  subjects,
  subjectBreakdown,
  latestResources,
  bulkCatArchive,
  syllabusResource,
}: LandingPageProps) {
  const { openSearch, openPreview } = usePortalOverlay();

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="mx-auto max-w-5xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14"
    >
      {/* 1. Short one-line headline & main search bar */}
      <section aria-label="Search study materials" className="pb-10">
        <h1 className="font-display text-2xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
          MCA Semester 1 notes, slides &amp; PYQs in one place.
        </h1>
        <p className="mt-2 text-sm text-zinc-400 sm:text-base">
          Assam Engineering College (ASTU) · Skip the group chat hunt before
          exams.
        </p>

        {/* Large search bar as the primary element */}
        <div className="mt-6">
          <div className="relative flex items-center rounded-2xl border border-zinc-800 bg-[#101218] transition focus-within:border-cyan-400/70 hover:border-zinc-700">
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              className="ml-4 h-5 w-5 shrink-0 text-cyan-400"
            >
              <circle cx="9" cy="9" r="6" />
              <path d="m13.5 13.5 3.5 3.5" strokeLinecap="round" />
            </svg>

            <input
              type="text"
              readOnly
              value=""
              onClick={() => openSearch("")}
              onKeyDown={(e) => {
                // Forward printable characters directly into the command palette
                if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
                  e.preventDefault();
                  openSearch(e.key);
                } else if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openSearch("");
                }
              }}
              aria-label="Search subjects, notes, PYQs, type, or year"
              placeholder="Search subjects, notes, PYQs, type, or year (e.g. OS 2024)..."
              className="w-full cursor-pointer bg-transparent px-3.5 py-4 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none sm:text-base"
            />

            <button
              type="button"
              onClick={() => openSearch("")}
              className="mr-3 hidden shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1 font-mono text-xs text-zinc-400 transition hover:border-zinc-500 hover:text-zinc-200 sm:inline-flex"
            >
              Ctrl K
            </button>
          </div>
        </div>
      </section>

      {/* 2. 7 Subject cards in a grid */}
      <section aria-labelledby="subjects-heading" className="pb-12">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2
            id="subjects-heading"
            className="font-display text-lg font-semibold text-zinc-100 sm:text-xl"
          >
            Semester 1 Subjects
          </h2>
          <Link
            href="/mca/sem1"
            className="font-mono text-xs text-cyan-400 transition hover:text-cyan-300"
          >
            View all →
          </Link>
        </div>

        <SubjectGrid subjects={subjects} subjectBreakdown={subjectBreakdown} />
      </section>

      {/* 3. Latest added row */}
      <section aria-labelledby="latest-heading" className="pb-10">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2
            id="latest-heading"
            className="font-display text-lg font-semibold text-zinc-100 sm:text-xl"
          >
            Latest added
          </h2>
          <span className="font-mono text-[11px] text-zinc-500">
            Click to preview
          </span>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-3">
          {latestResources.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openPreview(item)}
              className="flex min-w-[260px] shrink-0 cursor-pointer flex-col justify-between rounded-xl border border-zinc-800 bg-[#101218] p-4 text-left transition duration-150 hover:border-cyan-400/50 hover:bg-[#13161e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 sm:min-w-0"
            >
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded border border-zinc-700 bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] text-cyan-400">
                    {item.subjectSlug.toUpperCase()}
                  </span>
                  <span className="rounded border border-zinc-800 bg-zinc-900/70 px-1.5 py-0.5 font-mono text-[10px] text-zinc-300">
                    {item.isCombinedCat
                      ? "CAT 1 & 2"
                      : RESOURCE_TYPE_LABELS[item.type]}
                  </span>
                  {item.year && (
                    <span className="font-mono text-[10px] text-zinc-500">
                      {item.year}
                    </span>
                  )}
                </div>

                <p className="mt-2.5 line-clamp-2 text-sm font-medium text-zinc-100">
                  {item.title}
                </p>
              </div>

              {item.contributedBy && (
                <p className="mt-3 truncate text-xs text-zinc-500">
                  By {formatContributorName(item.contributedBy)}
                </p>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* 4. CAT papers zip button (+ Syllabus quick preview) */}
      {(bulkCatArchive || syllabusResource) && (
        <section
          aria-label="Bulk exam papers and syllabus"
          className="flex flex-col gap-3 rounded-xl border border-zinc-800 bg-[#101218] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
        >
          <div>
            <p className="text-sm font-medium text-zinc-100">
              Need all CAT papers or the official syllabus at once?
            </p>
            <p className="text-xs text-zinc-400">
              Quick links for MCA Semester 1 exam prep.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {syllabusResource && (
              <button
                type="button"
                onClick={() => openPreview(syllabusResource)}
                className="cursor-pointer rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-xs font-medium text-zinc-200 transition hover:border-cyan-400/50 hover:text-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 sm:text-sm"
              >
                Sem 1 Syllabus
              </button>
            )}

            {bulkCatArchive && (
              <a
                href={getDriveDownloadUrl(bulkCatArchive.driveFileId)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-xs font-semibold text-zinc-950 transition hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 sm:text-sm"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-4 w-4"
                >
                  <path d="M10.75 2.75a.75.75 0 0 0-1.5 0v8.614L6.295 8.235a.75.75 0 1 0-1.09 1.03l4.25 4.5a.75.75 0 0 0 1.09 0l4.25-4.5a.75.75 0 0 0-1.09-1.03l-2.955 3.129V2.75Z" />
                  <path d="M3.5 12.75a.75.75 0 0 0-1.5 0v2.5A2.75 2.75 0 0 0 4.75 18h10.5A2.75 2.75 0 0 0 18 15.25v-2.5a.75.75 0 0 0-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5Z" />
                </svg>
                Download all CAT papers (.zip)
              </a>
            )}
          </div>
        </section>
      )}
    </motion.div>
  );
}
