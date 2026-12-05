import { CONTACT_EMAIL, DEVELOPER_LINKEDIN_URL } from "@/data/constants";

/**
 * Shared site footer with reference disclaimer, takedown contact email,
 * and project attribution.
 */
export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#050811]/90">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-slate-400 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1.5">
          <p className="font-medium text-slate-200">
            Built by{" "}
            <a
              href={DEVELOPER_LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-300 underline decoration-cyan-500/40 underline-offset-4 transition hover:text-cyan-200"
            >
              Amin Barbhuiya
            </a>{" "}
            · MCA 2026–28, Department of Computer Application, AEC
          </p>
          <p className="text-xs text-slate-400">
            Student-run project. Not an official website of AEC or ASTU.
          </p>
        </div>

        <div className="space-y-1.5 text-xs text-slate-400 md:text-right">
          <p>
            Disclaimer: All notes, slides, and question papers are shared
            solely for student reference.
          </p>
          <p>
            Takedown or removal requests:{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-mono text-cyan-300 underline decoration-cyan-500/40 underline-offset-4 transition hover:text-cyan-200"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
