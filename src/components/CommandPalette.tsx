"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { resources, semesterResources } from "@/data/resources";
import { subjects, type Subject } from "@/data/subjects";
import {
  formatContributorName,
  getUniqueResources,
  RESOURCE_TYPE_LABELS,
  searchPortal,
  type DisplayResource,
} from "@/lib/resources";

type CommandPaletteProps = {
  open: boolean;
  initialQuery: string;
  onClose: () => void;
  onSelectResource: (resource: DisplayResource) => void;
};

type SearchEntry =
  | { kind: "subject"; subject: Subject }
  | { kind: "resource"; resource: DisplayResource };

/**
 * Global Ctrl+K / mobile command palette for instant search across
 * subjects, resource titles, types, and exam years.
 */
export function CommandPalette({
  open,
  initialQuery,
  onClose,
  onSelectResource,
}: CommandPaletteProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState(initialQuery);
  const [activeIndex, setActiveIndex] = useState(0);

  const allSearchableResources = useMemo(
    () => getUniqueResources([...semesterResources, ...resources]),
    []
  );

  // Sync initial query when opened from the landing search bar
  useEffect(() => {
    if (open) {
      setQuery(initialQuery);
      setActiveIndex(0);
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 20);
      return () => window.clearTimeout(timer);
    }
  }, [open, initialQuery]);

  const results = useMemo(
    () => searchPortal(query, subjects, allSearchableResources),
    [query, allSearchableResources]
  );

  const flatEntries = useMemo<SearchEntry[]>(() => {
    const list: SearchEntry[] = results.subjects.map((subject) => ({
      kind: "subject",
      subject,
    }));
    for (const resource of results.resources) {
      list.push({ kind: "resource", resource });
    }
    return list;
  }, [results]);

  // Keep keyboard highlight within bounds
  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleActivate = (entry: SearchEntry) => {
    onClose();
    if (entry.kind === "subject") {
      router.push(`/mca/sem1/${entry.subject.slug}`);
    } else {
      onSelectResource(entry.resource);
    }
  };

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (flatEntries.length === 0) return;

      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((prev) => (prev + 1) % flatEntries.length);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((prev) =>
          prev === 0 ? flatEntries.length - 1 : prev - 1
        );
      } else if (event.key === "Enter") {
        const selected = flatEntries[activeIndex];
        if (selected) {
          event.preventDefault();
          handleActivate(selected);
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const subjectBySlug = useMemo(
    () => new Map(subjects.map((s) => [s.slug, s])),
    []
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="palette-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          role="dialog"
          aria-modal="true"
          aria-label="Search subjects and study materials"
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-3 pt-14 pb-6 backdrop-blur-sm sm:pt-24"
          onClick={onClose}
        >
          <motion.div
            key="palette-panel"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="flex max-h-[78vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-[#101218] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search input row */}
            <div className="flex items-center gap-3 border-b border-zinc-800 px-4 py-3">
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                className="h-5 w-5 shrink-0 text-cyan-400"
              >
                <circle cx="9" cy="9" r="6" />
                <path d="m13.5 13.5 3.5 3.5" strokeLinecap="round" />
              </svg>

              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search subjects, notes, PYQs, type, or year (e.g. OS 2024)..."
                className="w-full bg-transparent text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none sm:text-base"
              />

              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded border border-zinc-700 bg-zinc-900 px-2 py-1 font-mono text-[11px] text-zinc-400 transition hover:border-zinc-500 hover:text-zinc-200"
              >
                ESC
              </button>
            </div>

            {/* Results list */}
            <div className="overflow-y-auto p-2 sm:p-3">
              {flatEntries.length === 0 ? (
                <div className="px-4 py-10 text-center">
                  <p className="text-sm text-zinc-300">
                    No matching subjects or files for &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    Try a subject code (COA, DBMS, OS), a type (PYQ, PPT,
                    Assignment), or a year (2025).
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {results.subjects.length > 0 && (
                    <div>
                      <p className="px-2.5 pb-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                        Subjects
                      </p>
                      <ul className="space-y-1">
                        {results.subjects.map((subject, idx) => {
                          const entryIndex = idx;
                          const isActive = activeIndex === entryIndex;
                          return (
                            <li key={subject.slug}>
                              <button
                                type="button"
                                onMouseEnter={() => setActiveIndex(entryIndex)}
                                onClick={() =>
                                  handleActivate({ kind: "subject", subject })
                                }
                                className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                                  isActive
                                    ? "bg-zinc-800/90 text-zinc-50"
                                    : "text-zinc-300 hover:bg-zinc-900"
                                }`}
                              >
                                <div className="flex min-w-0 items-center gap-3">
                                  <span className="shrink-0 rounded border border-zinc-700 bg-zinc-900 px-1.5 py-0.5 font-mono text-[11px] text-cyan-400">
                                    {subject.code}
                                  </span>
                                  <span className="truncate text-sm font-medium">
                                    {subject.name}
                                  </span>
                                </div>
                                {subject.appliesTo === "non-cs-only" && (
                                  <span className="shrink-0 rounded border border-zinc-700 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                                    Non-CS
                                  </span>
                                )}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}

                  {results.resources.length > 0 && (
                    <div>
                      <p className="px-2.5 pb-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                        Files ({results.resources.length}
                        {results.resources.length === 20 ? "+" : ""})
                      </p>
                      <ul className="space-y-1">
                        {results.resources.map((item, idx) => {
                          const entryIndex = results.subjects.length + idx;
                          const isActive = activeIndex === entryIndex;
                          const subject = subjectBySlug.get(item.subjectSlug);
                          return (
                            <li key={item.id}>
                              <button
                                type="button"
                                onMouseEnter={() => setActiveIndex(entryIndex)}
                                onClick={() =>
                                  handleActivate({
                                    kind: "resource",
                                    resource: item,
                                  })
                                }
                                className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                                  isActive
                                    ? "bg-zinc-800/90 text-zinc-50"
                                    : "text-zinc-300 hover:bg-zinc-900"
                                }`}
                              >
                                <div className="min-w-0 flex-1">
                                  <p className="truncate text-sm font-medium text-zinc-100">
                                    {item.title}
                                  </p>
                                  <p className="mt-0.5 truncate text-xs text-zinc-400">
                                    {subject
                                      ? subject.name
                                      : "Semester 1 General"}
                                    {item.contributedBy
                                      ? ` · ${formatContributorName(item.contributedBy)}`
                                      : ""}
                                  </p>
                                </div>

                                <div className="flex shrink-0 items-center gap-1.5">
                                  <span className="rounded border border-zinc-700 bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] text-cyan-400">
                                    {item.subjectSlug === "general"
                                      ? "GEN"
                                      : item.subjectSlug.toUpperCase()}
                                  </span>
                                  <span className="rounded border border-zinc-800 bg-zinc-900/70 px-1.5 py-0.5 font-mono text-[10px] text-zinc-300">
                                    {item.isCombinedCat
                                      ? "CAT 1 & 2"
                                      : RESOURCE_TYPE_LABELS[item.type]}
                                  </span>
                                  {item.year && (
                                    <span className="font-mono text-[10px] text-zinc-400">
                                      {item.year}
                                    </span>
                                  )}
                                </div>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}

                  {query.trim() === "" && (
                    <p className="px-3 pt-1 pb-2 text-xs text-zinc-500">
                      Start typing to search all notes, slides, assignments,
                      syllabus, and PYQs.
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Footer hints */}
            <div className="hidden items-center justify-between border-t border-zinc-800/80 bg-zinc-950/60 px-4 py-2 font-mono text-[11px] text-zinc-500 sm:flex">
              <span>↑↓ navigate · ↵ open</span>
              <span>ESC close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
