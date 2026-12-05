"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { CONTRIBUTE_FORM_URL } from "@/data/constants";
import { useContributeFollowUp } from "@/hooks/useContributeFollowUp";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

/**
 * Accessible follow-up modal shown when a visitor returns to the tab at least
 * 5 seconds after clicking any Contribute button.
 */
export function ContributeFollowUpModal() {
  const { step, dismiss, handleSubmitted, handleNotYet, handleReopenForm } =
    useContributeFollowUp();

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const isOpen = step !== "closed";

  // Lock body scroll, restore previous focus on close, and handle Esc + focus trap
  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        dismiss();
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
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen, dismiss]);

  // Keep focus inside the modal whenever it opens or switches steps
  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      const firstButton = dialogRef.current?.querySelector<HTMLElement>(
        "[data-primary-action]"
      );
      firstButton?.focus();
    }, 20);
    return () => window.clearTimeout(timer);
  }, [isOpen, step]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="contribute-followup-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="contribute-followup-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={dismiss}
        >
          <motion.div
            ref={dialogRef}
            key="contribute-followup-dialog"
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="w-full max-w-md rounded-2xl border border-zinc-800 bg-[#101218] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                  Contribute
                </p>
                <h2
                  id="contribute-followup-title"
                  className="font-display mt-1 text-lg font-semibold text-zinc-100 sm:text-xl"
                >
                  {step === "submitted"
                    ? "Submission received"
                    : step === "not_yet"
                      ? "No worries"
                      : "Did you submit the form?"}
                </h2>
              </div>

              <button
                type="button"
                onClick={dismiss}
                aria-label="Close popup"
                className="cursor-pointer rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1 font-mono text-xs text-zinc-400 transition hover:border-zinc-500 hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                ESC
              </button>
            </div>

            {step === "prompt" && (
              <>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  Let us know if you finished uploading your notes or question
                  papers in the Google Form.
                </p>

                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={handleNotYet}
                    className="cursor-pointer rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-500 hover:text-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                  >
                    Not yet
                  </button>
                  <button
                    type="button"
                    data-primary-action
                    onClick={handleSubmitted}
                    className="cursor-pointer rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                  >
                    Yes, I submitted
                  </button>
                </div>
              </>
            )}

            {step === "submitted" && (
              <>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  Thank you for contributing! We&apos;ll check your files and
                  add them to the site as soon as possible.
                </p>

                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    data-primary-action
                    onClick={dismiss}
                    className="cursor-pointer rounded-xl bg-cyan-400 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                  >
                    Close
                  </button>
                </div>
              </>
            )}

            {step === "not_yet" && (
              <>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  You can reopen the submission form anytime, or share your
                  materials later.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
                  <button
                    type="button"
                    onClick={dismiss}
                    className="cursor-pointer text-sm font-medium text-zinc-400 underline decoration-zinc-600 underline-offset-4 transition hover:text-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                  >
                    Maybe later
                  </button>
                  <a
                    data-primary-action
                    href={CONTRIBUTE_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleReopenForm}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                  >
                    Open the form again
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
