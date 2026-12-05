"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FaLinkedin } from "react-icons/fa";
import { ContributeButton } from "@/components/ContributeButton";
import { usePortalOverlay } from "@/components/PortalOverlayProvider";
import { DEVELOPER_LINKEDIN_URL } from "@/data/constants";

/**
 * Minimal top navigation bar: site name, mobile/desktop search trigger,
 * Semester 1 link, Contribute link, and Login "Coming soon" popup.
 */
export function Navbar() {
  const { openSearch } = usePortalOverlay();
  const [loginOpen, setLoginOpen] = useState(false);

  useEffect(() => {
    if (!loginOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLoginOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [loginOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#090b10]/90 backdrop-blur-md">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-3 sm:px-6"
        >
          <Link
            href="/"
            className="flex items-center gap-2 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          >
            <span className="font-display text-base font-bold tracking-tight text-zinc-100 sm:text-lg">
              AEC MCA<span className="text-cyan-400">.</span>
            </span>
            <span className="hidden font-mono text-[11px] text-zinc-500 sm:inline">
              SEM 1
            </span>
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* Search button (icon-only below 400px so navbar fits 360px cleanly) */}
            <button
              type="button"
              onClick={() => openSearch("")}
              aria-label="Search notes and PYQs"
              className="inline-flex min-h-10 min-w-10 cursor-pointer items-center justify-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/80 px-2.5 py-1.5 text-xs text-zinc-300 transition hover:border-zinc-700 hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 sm:min-h-0 sm:min-w-0"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                className="h-4 w-4 text-zinc-400"
              >
                <circle cx="9" cy="9" r="6" />
                <path d="m13.5 13.5 3.5 3.5" strokeLinecap="round" />
              </svg>
              <span className="hidden min-[400px]:inline sm:hidden">Search</span>
              <span className="hidden font-mono text-[11px] text-zinc-400 sm:inline">
                Ctrl+K
              </span>
            </button>

            <Link
              href="/mca/sem1"
              className="inline-flex min-h-10 items-center rounded-lg px-2 py-1.5 text-xs font-medium text-zinc-300 transition hover:bg-zinc-900 hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 sm:min-h-0 sm:px-2.5 sm:text-sm"
            >
              Semester 1
            </Link>

            <ContributeButton
              className="hidden rounded-lg px-2.5 py-1.5 text-sm font-medium text-zinc-300 transition hover:bg-zinc-900 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 sm:inline-block"
            >
              Contribute
            </ContributeButton>

            <a
              href={DEVELOPER_LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Developer's LinkedIn profile"
              title="Developer profile · LinkedIn"
              className="inline-flex min-h-10 min-w-10 items-center justify-center gap-1.5 rounded-lg text-sm font-medium text-zinc-400 transition hover:bg-zinc-900 hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 sm:min-h-0 sm:min-w-0 sm:px-2.5 sm:py-1.5"
            >
              <FaLinkedin aria-hidden="true" className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">Developer</span>
            </a>

            <button
              type="button"
              onClick={() => setLoginOpen(true)}
              className="inline-flex min-h-10 cursor-pointer items-center rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-cyan-400/50 hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 sm:min-h-0 sm:px-3 sm:text-sm"
            >
              Login
            </button>
          </div>
        </nav>
      </header>

      {/* Small "Coming soon" popup for Login */}
      {loginOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="login-coming-soon-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setLoginOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-zinc-800 bg-[#101218] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                  v0.1
                </p>
                <h2
                  id="login-coming-soon-title"
                  className="font-display mt-1 text-lg font-semibold text-zinc-100"
                >
                  Login — Coming soon
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close popup"
                onClick={() => setLoginOpen(false)}
                className="cursor-pointer rounded-md border border-zinc-700 px-2 py-1 font-mono text-xs text-zinc-400 transition hover:border-zinc-500 hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                ESC
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              No account is required right now. All Semester 1 notes, PPTs,
              assignments, and PYQs are open to browse directly.
            </p>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setLoginOpen(false)}
                className="cursor-pointer rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
