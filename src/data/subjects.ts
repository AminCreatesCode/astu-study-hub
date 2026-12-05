export type Subject = {
  slug: string; // "coa", "daa", "dbms", "os", "ptpj", "dsc", "mfc"
  code: string; // short tag used in Drive folder names, e.g. "COA"
  name: string; // full name
  semester: number; // 1 for now
  program: "MCA";
  appliesTo: "all" | "non-cs-only"; // Mathematical Foundation of Computing is non-CS only; show a badge
};

/**
 * Semester 1 subjects for MCA at Assam Engineering College (ASTU).
 * Kept separate from components so a database can replace this later.
 */
export const subjects: Subject[] = [
  {
    slug: "dsc",
    code: "DSC",
    name: "Data Structures using C",
    semester: 1,
    program: "MCA",
    appliesTo: "all",
  },
  {
    slug: "coa",
    code: "COA",
    name: "Computer Organization and Architecture",
    semester: 1,
    program: "MCA",
    appliesTo: "all",
  },
  {
    slug: "daa",
    code: "DAA",
    name: "Design and Analysis of Algorithms",
    semester: 1,
    program: "MCA",
    appliesTo: "all",
  },
  {
    slug: "dbms",
    code: "DBMS",
    name: "Advanced Database Systems",
    semester: 1,
    program: "MCA",
    appliesTo: "all",
  },
  {
    slug: "mfc",
    code: "MFC",
    name: "Mathematical Foundation of Computing",
    semester: 1,
    program: "MCA",
    appliesTo: "non-cs-only",
  },
  {
    slug: "os",
    code: "OS",
    name: "Operating Systems",
    semester: 1,
    program: "MCA",
    appliesTo: "all",
  },
  {
    slug: "ptpj",
    code: "PTPJ",
    name: "Programming Techniques using Python and Java",
    semester: 1,
    program: "MCA",
    appliesTo: "all",
  },
];
