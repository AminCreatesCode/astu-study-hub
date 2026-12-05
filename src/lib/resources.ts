import type { Resource, ResourceType } from "@/data/resources";
import type { Subject } from "@/data/subjects";

export type PyqFilter = "all" | "pyq_cat1" | "pyq_cat2" | "pyq_endsem";

export type DisplayResource = Resource & {
  /** True when a single Drive file covers both CAT 1 and CAT 2. */
  isCombinedCat?: boolean;
};

export type SubjectTypeCounts = {
  total: number;
  notes: number;
  ppt: number;
  assignment: number;
  pyq: number;
};

export const RESOURCE_TYPE_LABELS: Record<ResourceType, string> = {
  notes: "Notes",
  ppt: "PPT",
  assignment: "Assignment",
  pyq_cat1: "CAT 1",
  pyq_cat2: "CAT 2",
  pyq_endsem: "End Sem",
  syllabus: "Syllabus",
};

export function isPyqType(type: ResourceType): boolean {
  return type === "pyq_cat1" || type === "pyq_cat2" || type === "pyq_endsem";
}

/** Ensures a space before parenthetical batch tags like "Amin Barbhuiya (MCA 26-28)". */
export function formatContributorName(name: string): string {
  return name.replace(/(\S)\(/g, "$1 (").trim();
}

/**
 * Returns resources deduplicated by driveFileId, flagging files that appear
 * under both pyq_cat1 and pyq_cat2 with `isCombinedCat: true`.
 */
export function getUniqueResources(list: Resource[]): DisplayResource[] {
  const catTypesByDriveId = new Map<string, Set<ResourceType>>();
  for (const item of list) {
    if (item.type === "pyq_cat1" || item.type === "pyq_cat2") {
      const types = catTypesByDriveId.get(item.driveFileId) ?? new Set();
      types.add(item.type);
      catTypesByDriveId.set(item.driveFileId, types);
    }
  }

  const seen = new Set<string>();
  const unique: DisplayResource[] = [];

  for (const item of list) {
    if (seen.has(item.driveFileId)) continue;
    seen.add(item.driveFileId);

    const catTypes = catTypesByDriveId.get(item.driveFileId);
    const isCombinedCat =
      Boolean(catTypes?.has("pyq_cat1")) && Boolean(catTypes?.has("pyq_cat2"));

    unique.push({
      ...item,
      isCombinedCat,
    });
  }

  return unique;
}

/**
 * Formats PYQ resources according to the active exam filter, sorted newest year first:
 * - Unfiltered ("all"): deduplicates by driveFileId with `isCombinedCat` for "CAT 1 & 2" badge.
 * - Specific filter ("pyq_cat1" | "pyq_cat2" | "pyq_endsem"): returns matching entries normally.
 */
export function getFilteredPyqs(
  list: Resource[],
  filter: PyqFilter = "all"
): DisplayResource[] {
  const pyqs = list.filter((item) => isPyqType(item.type));
  const filtered =
    filter === "all"
      ? getUniqueResources(pyqs)
      : pyqs.filter((item) => item.type === filter);

  return [...filtered].sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
}

/** Computes unique file counts broken down by type for every subject. */
export function getSubjectBreakdown(
  list: Resource[]
): Record<string, SubjectTypeCounts> {
  const breakdown: Record<string, SubjectTypeCounts> = {};

  for (const item of getUniqueResources(list)) {
    if (!breakdown[item.subjectSlug]) {
      breakdown[item.subjectSlug] = {
        total: 0,
        notes: 0,
        ppt: 0,
        assignment: 0,
        pyq: 0,
      };
    }

    const entry = breakdown[item.subjectSlug];
    entry.total += 1;

    if (item.type === "notes") entry.notes += 1;
    else if (item.type === "ppt") entry.ppt += 1;
    else if (item.type === "assignment") entry.assignment += 1;
    else if (isPyqType(item.type)) entry.pyq += 1;
  }

  return breakdown;
}

function extractEffectiveYear(item: Resource): number {
  if (item.year) return item.year;
  const match = item.title.match(/\b(20\d{2})\b/);
  return match ? Number(match[1]) : 0;
}

/**
 * Returns the most recent unique resources sorted by addedOn, then exam/file year.
 * Picks at most 2 per subject first so the landing row shows variety across courses.
 */
export function getLatestResources(
  list: Resource[],
  limit = 6
): DisplayResource[] {
  const sorted = [...getUniqueResources(list)].sort((a, b) => {
    const dateDiff = b.addedOn.localeCompare(a.addedOn);
    if (dateDiff !== 0) return dateDiff;
    return extractEffectiveYear(b) - extractEffectiveYear(a);
  });

  const picked: DisplayResource[] = [];
  const perSubject = new Map<string, number>();

  for (const item of sorted) {
    const count = perSubject.get(item.subjectSlug) ?? 0;
    if (count >= 2) continue;
    picked.push(item);
    perSubject.set(item.subjectSlug, count + 1);
    if (picked.length >= limit) break;
  }

  return picked;
}

/**
 * Instant multi-token client-side search across subjects and resources
 * (title, subject name/code, resource type, and year).
 */
export function searchPortal(
  query: string,
  subjects: Subject[],
  allResources: DisplayResource[]
): { subjects: Subject[]; resources: DisplayResource[] } {
  const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) {
    return {
      subjects,
      resources: [],
    };
  }

  const subjectBySlug = new Map(subjects.map((s) => [s.slug, s]));

  const matchedSubjects = subjects.filter((subject) => {
    const haystack = [
      subject.code,
      subject.name,
      subject.slug,
      subject.appliesTo === "non-cs-only" ? "non-cs non cs" : "",
    ]
      .join(" ")
      .toLowerCase();
    return tokens.every((token) => haystack.includes(token));
  });

  const matchedResources = allResources.filter((item) => {
    const subject = subjectBySlug.get(item.subjectSlug);
    const typeLabel = RESOURCE_TYPE_LABELS[item.type];
    const pyqAliases = isPyqType(item.type) ? "pyq previous year question" : "";
    const combinedAliases = item.isCombinedCat ? "cat 1 cat 2 cat1 cat2" : "";
    const typeAlias =
      item.type === "pyq_cat1"
        ? "cat1 cat 1"
        : item.type === "pyq_cat2"
          ? "cat2 cat 2"
          : item.type === "pyq_endsem"
            ? "endsem end sem"
            : item.type === "ppt"
              ? "slides pptx"
              : "";

    const haystack = [
      item.title,
      item.subjectSlug,
      subject?.code ?? "",
      subject?.name ?? "",
      item.type,
      typeLabel,
      typeAlias,
      pyqAliases,
      combinedAliases,
      item.year ? String(item.year) : "",
    ]
      .join(" ")
      .toLowerCase();

    return tokens.every((token) => haystack.includes(token));
  });

  return {
    subjects: matchedSubjects,
    resources: matchedResources.slice(0, 20),
  };
}
