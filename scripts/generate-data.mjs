/**
 * Converts data-source/resources.csv into src/data/resources.ts.
 * Run with: npm run generate-data
 */
import fs from "node:fs";
import path from "node:path";

const csvPath = path.resolve("data-source/resources.csv");
const outPath = path.resolve("src/data/resources.ts");
const text = fs.readFileSync(csvPath, "utf8");

// Minimal RFC 4180 CSV parser supporting quoted fields with commas
function parseCSV(str) {
  const rows = [];
  let row = [];
  let val = "";
  let inQuotes = false;

  for (let i = 0; i < str.length; i++) {
    const c = str[i];
    const next = str[i + 1];

    if (inQuotes) {
      if (c === '"' && next === '"') {
        val += '"';
        i++;
      } else if (c === '"') {
        inQuotes = false;
      } else {
        val += c;
      }
    } else {
      if (c === '"') {
        inQuotes = true;
      } else if (c === ",") {
        row.push(val);
        val = "";
      } else if (c === "\r" && next === "\n") {
        row.push(val);
        rows.push(row);
        row = [];
        val = "";
        i++;
      } else if (c === "\n") {
        row.push(val);
        rows.push(row);
        row = [];
        val = "";
      } else {
        val += c;
      }
    }
  }

  if (val.length > 0 || row.length > 0) {
    row.push(val);
    rows.push(row);
  }

  return rows;
}

const validTypes = new Set([
  "notes",
  "ppt",
  "assignment",
  "pyq_cat1",
  "pyq_cat2",
  "pyq_endsem",
  "syllabus",
]);

function makeTitle(fileName, extension) {
  let title = fileName.trim();
  if (extension && title.toLowerCase().endsWith("." + extension.toLowerCase())) {
    title = title.slice(0, -(extension.length + 1));
  }
  // Replace underscores with spaces and collapse repeated whitespace
  return title.replace(/_/g, " ").replace(/\s+/g, " ").trim();
}

function isZipArchive(fileName, extension) {
  const ext = (extension || "").trim().toLowerCase();
  return ext === "zip" || fileName.trim().toLowerCase().endsWith(".zip");
}

const rows = parseCSV(text);
const resources = [];
const semesterResources = [];
const unmapped = [];
const counters = {};
let bulkCatArchive = null;
const todayIso = new Date().toISOString().slice(0, 10);

for (let i = 1; i < rows.length; i++) {
  const rowNum = i + 1;
  const [
    subjectFolder,
    category,
    _subPath,
    fileName,
    extension,
    guessedType,
    driveFileId,
    _previewLink,
    _sharing,
    yearRaw,
    contributedBy,
    subjectSlug,
  ] = rows[i];

  if (!validTypes.has(guessedType) || !driveFileId || !subjectSlug) {
    unmapped.push({
      rowNum,
      subjectFolder,
      category,
      fileName,
      guessedType,
      subjectSlug,
    });
    continue;
  }

  counters[subjectSlug] = (counters[subjectSlug] || 0) + 1;
  const item = {
    id: `${subjectSlug}-${counters[subjectSlug]}`,
    subjectSlug,
    type: guessedType,
    title: makeTitle(fileName, extension),
    ...(yearRaw && yearRaw.trim() !== ""
      ? { year: Number(yearRaw.trim()) }
      : {}),
    driveFileId: driveFileId.trim(),
    contributedBy: (contributedBy || "").trim(),
    addedOn: todayIso,
  };

  // Treat the bulk .zip archive as a special download link rather than a normal card
  if (isZipArchive(fileName, extension)) {
    bulkCatArchive = item;
    continue;
  }

  if (subjectSlug === "general") {
    semesterResources.push(item);
  } else {
    resources.push(item);
  }
}

const tsContent = `export type ResourceType =
  | "notes"
  | "ppt"
  | "assignment"
  | "pyq_cat1"
  | "pyq_cat2"
  | "pyq_endsem"
  | "syllabus";

export type Resource = {
  id: string;
  subjectSlug: string;
  type: ResourceType;
  title: string;
  year?: number; // exam year for PYQs
  driveFileId: string;
  contributedBy: string; // name shown on the card
  addedOn: string; // ISO date
};

// Special bulk archive (.zip) excluded from normal resource cards
export const bulkCatArchive: Resource | null = ${JSON.stringify(bulkCatArchive, null, 2)};

// Semester-wide resources (rows with subjectSlug === "general", e.g., syllabus)
export const semesterResources: Resource[] = ${JSON.stringify(semesterResources, null, 2)};

// Subject-specific resources (generated from data-source/resources.csv)
export const resources: Resource[] = ${JSON.stringify(resources, null, 2)};
`;

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, tsContent, "utf8");

console.log(
  `Generated src/data/resources.ts: ${resources.length} subject resources, ${semesterResources.length} semester resources, bulk archive: ${bulkCatArchive ? bulkCatArchive.title : "none"}, unmapped: ${unmapped.length}`
);
if (unmapped.length > 0) {
  console.log("Unmapped rows:", unmapped);
}
