"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ContributeButton } from "@/components/ContributeButton";
import { usePortalOverlay } from "@/components/PortalOverlayProvider";
import type { Resource } from "@/data/resources";
import type { Subject } from "@/data/subjects";
import {
  formatContributorName,
  getFilteredPyqs,
  getUniqueResources,
  isPyqType,
  RESOURCE_TYPE_LABELS,
  type DisplayResource,
  type PyqFilter,
} from "@/lib/resources";

type SubjectTab = "notes_ppts" | "assignments" | "pyq";

type SubjectBrowserProps = {
  subject: Subject;
  subjectResources: Resource[];
};

const PYQ_CHIPS: { value: PyqFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "pyq_cat1", label: "CAT 1" },
  { value: "pyq_cat2", label: "CAT 2" },
  { value: "pyq_endsem", label: "End Sem" },
];

/**
 * Interactive subject resource browser rendered inside /mca/sem1/[subject].
 * Supports Notes & PPTs, Assignments, and PYQ tabs with exam-type & year filters.
 */
export function SubjectBrowser({
  subject,
  subjectResources,
}: SubjectBrowserProps) {
  const { openPreview } = usePortalOverlay();

  const notesAndPpts = useMemo(
    () =>
      getUniqueResources(
        subjectResources.filter(
          (item) => item.type === "notes" || item.type === "ppt"
        )
      ),
    [subjectResources]
  );

  const assignments = useMemo(
    () =>
      getUniqueResources(
        subjectResources.filter((item) => item.type === "assignment")
      ),
    [subjectResources]
  );

  const allUniquePyqs = useMemo(
    () => getFilteredPyqs(subjectResources, "all"),
    [subjectResources]
  );

  const totalFilesCount =
    notesAndPpts.length + assignments.length + allUniquePyqs.length;

  // Start on the first tab that has materials so subjects like OS/COA show content right away
  const defaultTab: SubjectTab =
    notesAndPpts.length > 0
      ? "notes_ppts"
      : assignments.length > 0
        ? "assignments"
        : "pyq";

  const [activeTab, setActiveTab] = useState<SubjectTab>(defaultTab);
  const [pyqFilter, setPyqFilter] = useState<PyqFilter>("all");
  const [selectedYear, setSelectedYear] = useState<number | "all">("all");

  // Available exam years for the active PYQ filter (newest first)
  const availableYears = useMemo(() => {
    const pyqsForFilter = getFilteredPyqs(subjectResources, pyqFilter);
    const years = new Set<number>();
    for (const item of pyqsForFilter) {
      if (item.year) years.add(item.year);
    }
    return Array.from(years).sort((a, b) => b - a);
  }, [subjectResources, pyqFilter]);

  const filteredPyqs = useMemo(() => {
    const base = getFilteredPyqs(subjectResources, pyqFilter);
    if (selectedYear === "all") return base;
    return base.filter((item) => item.year === selectedYear);
  }, [subjectResources, pyqFilter, selectedYear]);

  const activeRows: DisplayResource[] =
    activeTab === "notes_ppts"
      ? notesAndPpts
      : activeTab === "assignments"
        ? assignments
        : filteredPyqs;

  const tabs: { id: SubjectTab; label: string; count: number }[] = [
    { id: "notes_ppts", label: "Notes and PPTs", count: notesAndPpts.length },
    { id: "assignments", label: "Assignments", count: assignments.length },
    { id: "pyq", label: "PYQ", count: allUniquePyqs.length },
  ];

  const handlePyqFilterChange = (nextFilter: PyqFilter) => {
    setPyqFilter(nextFilter);
    // Reset year filter if the chosen year doesn't exist in the new category
    if (selectedYear !== "all") {
      const hasYear = getFilteredPyqs(subjectResources, nextFilter).some(
        (item) => item.year === selectedYear
      );
      if (!hasYear) setSelectedYear("all");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="mx-auto max-w-5xl px-4 pt-8 pb-16 sm:px-6 sm:pt-12"
    >
      {/* Back navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-xs text-zinc-500">
        <Link
          href="/"
          className="text-zinc-400 transition hover:text-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
        >
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          href="/mca/sem1"
          className="text-zinc-400 transition hover:text-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
        >
          Semester 1
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-zinc-200">{subject.code}</span>
      </nav>

      {/* Subject Header */}
      <header className="mt-4 border-b border-zinc-800 pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded border border-zinc-700 bg-zinc-900 px-2 py-0.5 font-mono text-xs font-medium text-cyan-400">
            {subject.code}
          </span>
          <span className="font-mono text-xs text-zinc-500">
            MCA · SEM {subject.semester}
          </span>
          {subject.appliesTo === "non-cs-only" && (
            <span className="rounded border border-zinc-700 bg-zinc-900/70 px-2 py-0.5 font-mono text-[11px] text-zinc-200">
              Non-CS only
            </span>
          )}
          <span className="ml-auto font-mono text-xs text-zinc-400">
            {totalFilesCount} {totalFilesCount === 1 ? "file" : "files"}
          </span>
        </div>

        <h1 className="font-display mt-3 text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
          {subject.name}
        </h1>
      </header>

      {/* Subject-wide empty state (e.g. DSC) */}
      {totalFilesCount === 0 ? (
        <section
          aria-label="No materials available"
          className="mt-8 rounded-2xl border border-zinc-800 bg-[#101218] p-8 text-center sm:p-12"
        >
          <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
            {subject.code} // Empty
          </p>
          <h2 className="font-display mt-2 text-xl font-semibold text-zinc-100">
            No materials yet, be the first to contribute
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-zinc-400">
            Share class notes, slides, assignments, or previous year question
            papers for {subject.name} so classmates can find them here.
          </p>
          <div className="mt-6">
            <ContributeButton className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300">
              Contribute materials
              <span aria-hidden="true">↗</span>
            </ContributeButton>
          </div>
        </section>
      ) : (
        <div className="mt-6">
          {/* Tabs */}
          <div
            role="tablist"
            aria-label="Resource categories"
            className="flex flex-wrap gap-2 border-b border-zinc-800 pb-3"
          >
            {tabs.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                    isSelected
                      ? "border-cyan-400/60 bg-cyan-400/10 text-cyan-300"
                      : "border-zinc-800 bg-[#101218] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono text-xs ${
                      isSelected ? "text-cyan-400" : "text-zinc-500"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* PYQ filter chips + Year filter */}
          {activeTab === "pyq" && allUniquePyqs.length > 0 && (
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div
                aria-label="Filter PYQs by exam"
                className="flex flex-wrap items-center gap-1.5"
              >
                {PYQ_CHIPS.map((chip) => {
                  const active = pyqFilter === chip.value;
                  return (
                    <button
                      key={chip.value}
                      type="button"
                      onClick={() => handlePyqFilterChange(chip.value)}
                      className={`cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-xs transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                        active
                          ? "border-cyan-400/60 bg-cyan-400/15 text-cyan-300"
                          : "border-zinc-800 bg-[#101218] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                      }`}
                    >
                      {chip.label}
                    </button>
                  );
                })}
              </div>

              {availableYears.length > 0 && (
                <div className="flex items-center gap-2">
                  <label
                    htmlFor="pyq-year-filter"
                    className="font-mono text-xs text-zinc-500"
                  >
                    Year:
                  </label>
                  <select
                    id="pyq-year-filter"
                    value={selectedYear}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSelectedYear(val === "all" ? "all" : Number(val));
                    }}
                    className="cursor-pointer rounded-lg border border-zinc-800 bg-[#101218] px-3 py-1.5 font-mono text-xs text-zinc-200 transition hover:border-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                  >
                    <option value="all">All years</option>
                    {availableYears.map((yr) => (
                      <option key={yr} value={yr}>
                        {yr}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          )}

          {/* Resource rows list */}
          {activeRows.length === 0 ? (
            <div className="mt-6 rounded-xl border border-zinc-800 bg-[#101218] p-8 text-center">
              <p className="text-sm font-medium text-zinc-200">
                No materials yet, be the first to contribute
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                {activeTab === "pyq" &&
                (pyqFilter !== "all" || selectedYear !== "all")
                  ? "No question papers match this filter."
                  : `Nothing has been uploaded under ${
                      tabs.find((t) => t.id === activeTab)?.label
                    } for ${subject.code} yet.`}
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                {activeTab === "pyq" &&
                  (pyqFilter !== "all" || selectedYear !== "all") && (
                    <button
                      type="button"
                      onClick={() => {
                        setPyqFilter("all");
                        setSelectedYear("all");
                      }}
                      className="cursor-pointer rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-zinc-500"
                    >
                      Reset filters
                    </button>
                  )}
                <ContributeButton className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/50 bg-cyan-400/10 px-3.5 py-2 text-xs font-semibold text-cyan-300 transition hover:border-cyan-400 hover:bg-cyan-400/20">
                  Contribute
                  <span aria-hidden="true">↗</span>
                </ContributeButton>
              </div>
            </div>
          ) : (
            <ul
              aria-label="Subject resources"
              className="mt-4 divide-y divide-zinc-800/80 overflow-hidden rounded-xl border border-zinc-800 bg-[#101218]"
            >
              {activeRows.map((item) => {
                const badgeLabel = item.isCombinedCat
                  ? "CAT 1 & 2"
                  : RESOURCE_TYPE_LABELS[item.type];
                const contributor = item.contributedBy
                  ? formatContributorName(item.contributedBy)
                  : "";

                return (
                  <li
                    key={`${item.id}-${item.type}`}
                    className="flex flex-col gap-3 px-4 py-3.5 transition hover:bg-[#13161e] sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded border px-1.5 py-0.5 font-mono text-[10px] ${
                            item.isCombinedCat || isPyqType(item.type)
                              ? "border-cyan-500/30 bg-cyan-400/10 text-cyan-300"
                              : "border-zinc-700 bg-zinc-900 text-zinc-300"
                          }`}
                        >
                          {badgeLabel}
                        </span>
                        {item.year && (
                          <span className="font-mono text-[11px] text-zinc-400">
                            {item.year}
                          </span>
                        )}
                      </div>

                      <p className="mt-1.5 text-sm font-medium text-zinc-100 sm:text-base">
                        {item.title}
                      </p>

                      {contributor && (
                        <p className="mt-0.5 text-xs text-zinc-400">
                          Contributed by {contributor}
                        </p>
                      )}
                    </div>

                    <div className="shrink-0">
                      <button
                        type="button"
                        onClick={() => openPreview(item)}
                        className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-cyan-400/60 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 sm:w-auto"
                      >
                        Preview
                        <span aria-hidden="true">→</span>
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </motion.div>
  );
}
