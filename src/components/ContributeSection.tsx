import { ContributeButton } from "@/components/ContributeButton";

/**
 * Simple community callout linking to the Google Form for submitting materials.
 */
export function ContributeSection() {
  return (
    <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
      <div className="flex flex-col gap-5 rounded-2xl border border-zinc-800 bg-[#101218] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="max-w-xl">
          <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
            Contribute
          </p>
          <h2 className="font-display mt-1 text-xl font-bold text-zinc-100 sm:text-2xl">
            Have notes or question papers to share?
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
            Subjects like Data Structures using C (DSC) still need materials.
            Submit a Drive link and get credited on every resource card.
          </p>
        </div>

        <ContributeButton className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-cyan-400/50 bg-cyan-400/10 px-5 py-2.5 text-sm font-semibold text-cyan-300 transition hover:border-cyan-400 hover:bg-cyan-400/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400">
          Contribute materials
          <span aria-hidden="true">↗</span>
        </ContributeButton>
      </div>
    </section>
  );
}
