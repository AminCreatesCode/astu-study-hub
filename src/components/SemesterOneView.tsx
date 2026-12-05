"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ContributeButton } from "@/components/ContributeButton";
import { usePortalOverlay } from "@/components/PortalOverlayProvider";
import { SubjectGrid } from "@/components/SubjectGrid";
import {
  getDriveDownloadUrl,
  getDriveViewUrl,
} from "@/data/constants";
import type { Resource } from "@/data/resources";
import type { Subject } from "@/data/subjects";
import {
  formatContributorName,
  RESOURCE_TYPE_LABELS,
  type DisplayResource,
  type SubjectTypeCounts,
} from "@/lib/resources";

type SemesterOneViewProps = {
  subjects: Subject[];
  subjectBreakdown: Record<string, SubjectTypeCounts>;
  totalFilesCount: number;
  semesterResources: DisplayResource[];
  bulkCatArchive: Resource | null;
};

/**
 * Overview page for /mca/sem1:
 * - Header with dynamic subject & file counts
 * - All 7 Semester 1 subject cards
 * - Semester resources (Syllabus PDF from semesterResources + CAT papers .zip)
 * - Small contribute prompt
 */
export function SemesterOneView({
  subjects,
  subjectBreakdown,
  totalFilesCount,
  semesterResources,
  bulkCatArchive,
}: SemesterOneViewProps) {
  const { openPreview } = usePortalOverlay();

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="mx-auto max-w-5xl px-4 pt-8 pb-16 sm:px-6 sm:pt-12"
    >
      {/* Back link */}
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 transition hover:text-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
      >
        <span aria-hidden="true">←</span>
        Home
      </Link>

      {/* Header */}
      <header className="mt-4 border-b border-zinc-800 pb-6">
        <p className="font-mono text-xs uppercase tracking-wider text-cyan-400">
          AEC Guwahati · ASTU
        </p>
        <h1 className="font-display mt-2 text-2xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
          MCA Semester 1
        </h1>
        <p className="mt-2 text-sm text-zinc-400 sm:text-base">
          {subjects.length} subjects · {totalFilesCount} files across class
          notes, PPTs, assignments, syllabus, and PYQs.
        </p>
      </header>

      {/* 7 Subject cards */}
      <section aria-labelledby="sem1-subjects-heading" className="pt-8 pb-12">
        <h2
          id="sem1-subjects-heading"
          className="font-display mb-4 text-lg font-semibold text-zinc-100 sm:text-xl"
        >
          Subjects
        </h2>
        <SubjectGrid subjects={subjects} subjectBreakdown={subjectBreakdown} />
      </section>

      {/* Semester resources (syllabus PDF + bulk CAT papers zip) */}
      {(semesterResources.length > 0 || bulkCatArchive) && (
        <section aria-labelledby="semester-resources-heading" className="pb-10">
          <h2
            id="semester-resources-heading"
            className="font-display mb-4 text-lg font-semibold text-zinc-100 sm:text-xl"
          >
            Semester resources
          </h2>

          <div className="divide-y divide-zinc-800/80 overflow-hidden rounded-xl border border-zinc-800 bg-[#101218]">
            {semesterResources.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded border border-zinc-700 bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] text-cyan-400">
                      {RESOURCE_TYPE_LABELS[item.type]}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500">
                      PDF
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-zinc-100 sm:text-base">
                    {item.title}
                  </p>
                  {item.contributedBy && (
                    <p className="mt-0.5 text-xs text-zinc-400">
                      Contributed by {formatContributorName(item.contributedBy)}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openPreview(item)}
                    className="cursor-pointer rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-cyan-400/60 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                  >
                    Preview PDF
                  </button>
                  <a
                    href={getDriveViewUrl(item.driveFileId)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                  >
                    Open in Drive
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            ))}

            {bulkCatArchive && (
              <div className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded border border-cyan-500/30 bg-cyan-400/10 px-1.5 py-0.5 font-mono text-[10px] text-cyan-300">
                      BULK ZIP
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500">
                      2026
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-zinc-100 sm:text-base">
                    {bulkCatArchive.title}
                  </p>
                  {bulkCatArchive.contributedBy && (
                    <p className="mt-0.5 text-xs text-zinc-400">
                      Contributed by{" "}
                      {formatContributorName(bulkCatArchive.contributedBy)}
                    </p>
                  )}
                </div>

                <div className="shrink-0">
                  <a
                    href={getDriveDownloadUrl(bulkCatArchive.driveFileId)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-cyan-400 px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 sm:w-auto sm:text-sm"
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
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Small contribute prompt */}
      <section aria-label="Contribute study materials">
        <div className="flex flex-col gap-3 rounded-xl border border-zinc-800 bg-[#101218] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <p className="text-sm text-zinc-300">
            Missing notes or PYQs for a subject?{" "}
            <span className="text-zinc-400">
              Help add materials for Semester 1.
            </span>
          </p>
          <ContributeButton className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-cyan-400/50 bg-cyan-400/10 px-4 py-2 text-xs font-semibold text-cyan-300 transition hover:border-cyan-400 hover:bg-cyan-400/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 sm:text-sm">
            Contribute
            <span aria-hidden="true">↗</span>
          </ContributeButton>
        </div>
      </section>
    </motion.div>
  );
}
