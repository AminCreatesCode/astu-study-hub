"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { getDrivePreviewUrl, getDriveViewUrl } from "@/data/constants";
import {
  formatContributorName,
  RESOURCE_TYPE_LABELS,
  type DisplayResource,
} from "@/lib/resources";

type FilePreviewModalProps = {
  resource: DisplayResource | null;
  subjectName?: string;
  onClose: () => void;
};

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, iframe, [tabindex]:not([tabindex="-1"])';

/**
 * Embedded Google Drive preview modal with "Open in Drive" link, contributor credit,
 * mobile support, Escape/backdrop close, and keyboard focus trapping.
 */
export function FilePreviewModal({
  resource,
  subjectName,
  onClose,
}: FilePreviewModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!resource) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    // Prevent background page scrolling on mobile while preview is open
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Move focus into the dialog after mount
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey) {
          if (
            document.activeElement === first ||
            !dialogRef.current.contains(document.activeElement)
          ) {
            event.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !dialogRef.current.contains(document.activeElement)
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [resource, onClose]);

  return (
    <AnimatePresence>
      {resource && (
        <motion.div
          key="preview-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-2.5 backdrop-blur-sm sm:p-6"
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            key="preview-dialog"
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="flex h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-[#101218] sm:h-[88vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex flex-col gap-3 border-b border-zinc-800 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded border border-zinc-700 bg-zinc-900 px-1.5 py-0.5 font-mono text-[11px] uppercase text-cyan-400">
                    {resource.subjectSlug === "general"
                      ? "SEM 1"
                      : resource.subjectSlug.toUpperCase()}
                  </span>
                  <span className="rounded border border-zinc-800 bg-zinc-900/70 px-1.5 py-0.5 font-mono text-[11px] text-zinc-300">
                    {resource.isCombinedCat
                      ? "CAT 1 & 2"
                      : RESOURCE_TYPE_LABELS[resource.type]}
                  </span>
                  {resource.year && (
                    <span className="font-mono text-[11px] text-zinc-400">
                      {resource.year}
                    </span>
                  )}
                  {subjectName && (
                    <span className="hidden truncate text-xs text-zinc-400 sm:inline">
                      · {subjectName}
                    </span>
                  )}
                </div>

                <h2
                  id="preview-modal-title"
                  className="font-display mt-1.5 truncate text-base font-semibold text-zinc-100 sm:text-lg"
                >
                  {resource.title}
                </h2>
                {resource.contributedBy && (
                  <p className="mt-0.5 text-xs text-zinc-400">
                    Contributed by{" "}
                    <span className="text-zinc-200">
                      {formatContributorName(resource.contributedBy)}
                    </span>
                  </p>
                )}
              </div>

              <div className="flex shrink-0 items-center justify-end gap-2">
                <a
                  href={getDriveViewUrl(resource.driveFileId)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400 px-3.5 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 sm:text-sm"
                >
                  Open in Drive
                  <span aria-hidden="true">↗</span>
                </a>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close preview"
                  className="cursor-pointer rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 font-mono text-xs text-zinc-300 transition hover:border-zinc-500 hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  Close
                </button>
              </div>
            </div>

            {/* Embedded Google Drive viewer */}
            <div className="relative flex-1 bg-[#090b10]">
              <iframe
                src={getDrivePreviewUrl(resource.driveFileId)}
                title={resource.title}
                className="h-full w-full border-0"
                allow="autoplay"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
