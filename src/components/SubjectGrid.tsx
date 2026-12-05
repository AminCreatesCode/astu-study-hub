import Link from "next/link";
import type { Subject } from "@/data/subjects";
import type { SubjectTypeCounts } from "@/lib/resources";

function formatSubjectSummary(counts?: SubjectTypeCounts): string {
  if (!counts || counts.total === 0) {
    return "No materials yet";
  }

  const parts: string[] = [];
  if (counts.notes > 0 && counts.ppt > 0) {
    parts.push(`${counts.notes + counts.ppt} notes & PPTs`);
  } else if (counts.notes > 0) {
    parts.push(`${counts.notes} ${counts.notes === 1 ? "note" : "notes"}`);
  } else if (counts.ppt > 0) {
    parts.push(`${counts.ppt} ${counts.ppt === 1 ? "PPT" : "PPTs"}`);
  }

  if (counts.assignment > 0) {
    parts.push(
      `${counts.assignment} ${counts.assignment === 1 ? "assignment" : "assignments"}`
    );
  }

  if (counts.pyq > 0) {
    parts.push(`${counts.pyq} ${counts.pyq === 1 ? "PYQ" : "PYQs"}`);
  }

  return parts.join(" · ");
}

type SubjectGridProps = {
  subjects: Subject[];
  subjectBreakdown: Record<string, SubjectTypeCounts>;
};

/**
 * Shared 7-subject card grid used on both the landing page and /mca/sem1.
 */
export function SubjectGrid({ subjects, subjectBreakdown }: SubjectGridProps) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {subjects.map((subject) => {
        const counts = subjectBreakdown[subject.slug];
        const total = counts?.total ?? 0;

        return (
          <Link
            key={subject.slug}
            href={`/mca/sem1/${subject.slug}`}
            className="group flex flex-col justify-between rounded-xl border border-zinc-800 bg-[#101218] p-4 transition duration-150 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-[#13161e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded border border-zinc-700 bg-zinc-900 px-1.5 py-0.5 font-mono text-[11px] font-medium text-cyan-400">
                    {subject.code}
                  </span>
                  {subject.appliesTo === "non-cs-only" && (
                    <span className="rounded border border-zinc-700 bg-zinc-900/70 px-1.5 py-0.5 font-mono text-[10px] text-zinc-300">
                      Non-CS only
                    </span>
                  )}
                </div>

                <span className="font-mono text-[11px] text-zinc-500">
                  {total === 0 ? "Empty" : `${total} files`}
                </span>
              </div>

              <h3 className="font-display mt-3 text-base font-semibold leading-snug text-zinc-100 transition group-hover:text-cyan-300">
                {subject.name}
              </h3>
            </div>

            <p className="mt-4 font-mono text-[11px] text-zinc-400 transition group-hover:text-zinc-300">
              {formatSubjectSummary(counts)}
            </p>
          </Link>
        );
      })}
    </div>
  );
}
