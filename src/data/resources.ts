export type ResourceType =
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
export const bulkCatArchive: Resource | null = {
  "id": "general-1",
  "subjectSlug": "general",
  "type": "pyq_cat1",
  "title": "All Paper CAT 1 & 2 2026",
  "driveFileId": "1lZVMlsGxG_hmeX4_5LzTY2qxgYT1w-8M",
  "contributedBy": "Amin Barbhuiya(MCA 26-28)",
  "addedOn": "2026-12-05"
};

// Semester-wide resources (rows with subjectSlug === "general", e.g., syllabus)
export const semesterResources: Resource[] = [
  {
    "id": "general-2",
    "subjectSlug": "general",
    "type": "syllabus",
    "title": "Syllabus-1st-sem-MCA",
    "driveFileId": "1Zr8ZwkpmU3ptZjh2lTaJ71r-bhknojOq",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  }
];

// Subject-specific resources (generated from data-source/resources.csv)
export const resources: Resource[] = [
  {
    "id": "mfc-1",
    "subjectSlug": "mfc",
    "type": "notes",
    "title": "Sets",
    "driveFileId": "1yoy3Jkc72SxYUSimPXhKlMtastSUy4w_",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "mfc-2",
    "subjectSlug": "mfc",
    "type": "notes",
    "title": "Relations",
    "driveFileId": "1MbeTi1qBRcjAux0Pjj3F4el6MGSsklGc",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "mfc-3",
    "subjectSlug": "mfc",
    "type": "notes",
    "title": "Matrices",
    "driveFileId": "1Qpze_1_UsQPZ7TYf4zHJqYciVqcj4YVM",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "mfc-4",
    "subjectSlug": "mfc",
    "type": "notes",
    "title": "Proportion",
    "driveFileId": "1KZB7x4e2HmrrI8RyO9rpFzK3dXva9KTw",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "os-1",
    "subjectSlug": "os",
    "type": "pyq_cat2",
    "title": "2026 OS CAT 2 PYQ",
    "year": 2026,
    "driveFileId": "1savxmd_gzBgpVmd2UkrZeAU6AZjGe8aX",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "os-2",
    "subjectSlug": "os",
    "type": "pyq_cat1",
    "title": "2026 OS CAT 1 PYQ",
    "year": 2026,
    "driveFileId": "1fiYSkoDRZy4lIRiqDQcrNWhVU3Aranjt",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "os-3",
    "subjectSlug": "os",
    "type": "pyq_endsem",
    "title": "OS PYQ 2021",
    "year": 2021,
    "driveFileId": "1F1wcNHfa0tNlb66qQEyWz9LASPLb76A3",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "os-4",
    "subjectSlug": "os",
    "type": "pyq_endsem",
    "title": "OS PYQ 2023",
    "year": 2023,
    "driveFileId": "1JuYWNyotCHjMcNry8GZHOBZx9Tb841d0",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "os-5",
    "subjectSlug": "os",
    "type": "pyq_endsem",
    "title": "OS PYQ 2024",
    "year": 2024,
    "driveFileId": "19rR69kch6IJrQTL8BtHv8zQKvGMtHuXG",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "os-6",
    "subjectSlug": "os",
    "type": "pyq_endsem",
    "title": "OS PYQ 2022",
    "year": 2022,
    "driveFileId": "1Q9xbPUTYl2iaLDFBSACmNzTpKrIdVWdt",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "os-7",
    "subjectSlug": "os",
    "type": "pyq_endsem",
    "title": "OS PYQ 2022 Solved",
    "year": 2022,
    "driveFileId": "1iIrqiGs-h7lqZOLiI6aYozHY0GmX6pk4",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "os-8",
    "subjectSlug": "os",
    "type": "pyq_cat1",
    "title": "OS JEC 2023 CAT 1 1",
    "year": 2023,
    "driveFileId": "1fHNx7AE0e9W1qqP_GaIH0RKtbPt3kUEA",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "os-9",
    "subjectSlug": "os",
    "type": "pyq_cat1",
    "title": "OS JEC 2023 CAT 1 2",
    "year": 2023,
    "driveFileId": "1lu0OQI3CVD_jAfFI1hrp3hSvtS41e5lm",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "os-10",
    "subjectSlug": "os",
    "type": "pyq_cat1",
    "title": "OS JEC 2024 CAT 1",
    "year": 2024,
    "driveFileId": "1fX_hNatU0cMCmNu5NvgDwZV_Z5MIwT8s",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "os-11",
    "subjectSlug": "os",
    "type": "pyq_cat1",
    "title": "OS AEC 2025 CAT",
    "year": 2025,
    "driveFileId": "1hHCAtTX4lAl0MsnhlnSghHsM4OIcDdMj",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "os-12",
    "subjectSlug": "os",
    "type": "pyq_cat2",
    "title": "OS AEC 2025 CAT",
    "year": 2025,
    "driveFileId": "1hHCAtTX4lAl0MsnhlnSghHsM4OIcDdMj",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "os-13",
    "subjectSlug": "os",
    "type": "pyq_endsem",
    "title": "OS PYQ 2025",
    "year": 2025,
    "driveFileId": "1DZshqtu0ivFmKzBXlydYAS9x6a19Til1",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "daa-1",
    "subjectSlug": "daa",
    "type": "notes",
    "title": "Introduction to Algorithms (Third Edition) by Thomas H. Cormen",
    "driveFileId": "1jTkjij12Yx5P1azVRKkAY40JxRAH7kJd",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "daa-2",
    "subjectSlug": "daa",
    "type": "notes",
    "title": "Cormen Algorithms - Slides",
    "driveFileId": "1vXB-TzRcnKtz3hkz_3yGloL_Ta9UK7o4",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "daa-3",
    "subjectSlug": "daa",
    "type": "pyq_cat1",
    "title": "2026 DAA CAT 1 PYQ",
    "year": 2026,
    "driveFileId": "1E-MD8vH2DMeB1EXKuVMO06jzOahF7buR",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "daa-4",
    "subjectSlug": "daa",
    "type": "pyq_cat2",
    "title": "2026 DAA CAT 2 PYQ",
    "year": 2026,
    "driveFileId": "1S93gkYfEqr9FIXCM16Fv5OqoBAsXX88q",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "daa-5",
    "subjectSlug": "daa",
    "type": "pyq_endsem",
    "title": "DAA PYQ 2021 Solved",
    "year": 2021,
    "driveFileId": "1ie1KPl9DmgE2YelIGvABM35GmIZ1a-YM",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "daa-6",
    "subjectSlug": "daa",
    "type": "pyq_endsem",
    "title": "DAA PYQ 2021",
    "year": 2021,
    "driveFileId": "1pcMyIK7eceHbRpFMGhJIrfl6XZ2hpSQ_",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "daa-7",
    "subjectSlug": "daa",
    "type": "pyq_endsem",
    "title": "DAA PYQ 2022",
    "year": 2022,
    "driveFileId": "1-SfnKSgZMCPVGKVRfp1bDhz7vCFVD_qN",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "daa-8",
    "subjectSlug": "daa",
    "type": "pyq_cat1",
    "title": "DAA JEC 2024 CAT 1",
    "year": 2024,
    "driveFileId": "1yYQG-hlQjK1UHx-Phzh7BjDRRZm0WHXr",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "daa-9",
    "subjectSlug": "daa",
    "type": "pyq_cat1",
    "title": "DAA JEC 2023 CAT 1",
    "year": 2023,
    "driveFileId": "1_4iOv4Fm1cEe-AXUIRiSD56tszkYmHCN",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "daa-10",
    "subjectSlug": "daa",
    "type": "pyq_endsem",
    "title": "DAA PYQ 2023",
    "year": 2023,
    "driveFileId": "1D-X3Jx67dhC5Nn9V5CIeiY-bxULnGdHy",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "daa-11",
    "subjectSlug": "daa",
    "type": "pyq_endsem",
    "title": "DAA PYQ 2024",
    "year": 2024,
    "driveFileId": "1qDjncUZfWycZFQwgbURmR19vpz_c2KHj",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "daa-12",
    "subjectSlug": "daa",
    "type": "pyq_cat2",
    "title": "DAA JEC 2023 CAT 2",
    "year": 2023,
    "driveFileId": "1CJ7Ly29TIKOh50YzD5qaCkQnS4SterBO",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "daa-13",
    "subjectSlug": "daa",
    "type": "pyq_cat1",
    "title": "DAA AEC 2025 CAT",
    "year": 2025,
    "driveFileId": "1Et1iNnqpCd4GapRbkVgi-n79nHTB4W-L",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "daa-14",
    "subjectSlug": "daa",
    "type": "pyq_cat2",
    "title": "DAA AEC 2025 CAT",
    "year": 2025,
    "driveFileId": "1Et1iNnqpCd4GapRbkVgi-n79nHTB4W-L",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "daa-15",
    "subjectSlug": "daa",
    "type": "pyq_endsem",
    "title": "DAA PYQ 2025",
    "year": 2025,
    "driveFileId": "1ZhaKH2ePjKIKTcpvL1pHoh7evUxWRY_p",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "daa-16",
    "subjectSlug": "daa",
    "type": "assignment",
    "title": "DAA AEC 2026 Assignment 4",
    "driveFileId": "1MRUM0IB1YvbQrkmFEKXW73HmqHOl1mOJ",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "daa-17",
    "subjectSlug": "daa",
    "type": "assignment",
    "title": "DAA AEC 2026 Assignment 3",
    "driveFileId": "1q-XriAtxysiZTGnue1KO1l5uBvYvMuuv",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "daa-18",
    "subjectSlug": "daa",
    "type": "assignment",
    "title": "DAA AEC 2026 Assignment 2",
    "driveFileId": "1xGnVO3kL5K8ED1MM6cje5ygtHp4gvR-r",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "daa-19",
    "subjectSlug": "daa",
    "type": "assignment",
    "title": "DAA AEC 2026 Assignment 1",
    "driveFileId": "1zyRjmID3Wzo2Bn0GLalGZ25HW1_Nq9y3",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "daa-20",
    "subjectSlug": "daa",
    "type": "assignment",
    "title": "DAA AEC 2025 Assignment 4",
    "driveFileId": "1LZdiOiT1EeNDEba3h-m-eQ0nTWZd79T5",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "daa-21",
    "subjectSlug": "daa",
    "type": "assignment",
    "title": "DAA AEC 2025 Assignment 3",
    "driveFileId": "19oYABCW10ALBPW2LaVaUBHwm34i-BCC6",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "coa-1",
    "subjectSlug": "coa",
    "type": "pyq_cat1",
    "title": "2025 CAT 1 & 2 COA AEC docx",
    "year": 2025,
    "driveFileId": "1c_eVLFUUENZbvod5ziJwIaAhohhrfjJq",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "coa-2",
    "subjectSlug": "coa",
    "type": "pyq_cat1",
    "title": "2026 COA CAT 1 PYQ",
    "year": 2026,
    "driveFileId": "1cMYUs9qpptCgSXW3gYizPiWABePO5aL_",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "coa-3",
    "subjectSlug": "coa",
    "type": "pyq_cat2",
    "title": "2026 COA CAT 2 PYQ",
    "year": 2026,
    "driveFileId": "1ASrernrGxQPhPsCz9KcAlacWBejhfVgk",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "coa-4",
    "subjectSlug": "coa",
    "type": "pyq_endsem",
    "title": "COA PYQ 2022 Solved",
    "year": 2022,
    "driveFileId": "1n7_t84_NYk3VYsb_aprS3QgRBL9kUjk9",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "coa-5",
    "subjectSlug": "coa",
    "type": "pyq_endsem",
    "title": "COA PYQ 2022",
    "year": 2022,
    "driveFileId": "1jdEadRxnTKe3-i7_AhBuYsT3aCMKNB4U",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "coa-6",
    "subjectSlug": "coa",
    "type": "pyq_endsem",
    "title": "COA PYQ 2021",
    "year": 2021,
    "driveFileId": "1ij-nBpR7c6ZMMfJ-8wSGSrBrZI16lfdV",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "coa-7",
    "subjectSlug": "coa",
    "type": "pyq_endsem",
    "title": "COA PYQ 2021 Solved",
    "year": 2021,
    "driveFileId": "1sCesqOCN-Bv8S_kD4m-McI5FE7TkYPgQ",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "coa-8",
    "subjectSlug": "coa",
    "type": "pyq_cat2",
    "title": "COA JEC 2023 CAT 2",
    "year": 2023,
    "driveFileId": "185cPe1UgYq1LYHD8hCLnwruHalwgBs-y",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "coa-9",
    "subjectSlug": "coa",
    "type": "pyq_cat1",
    "title": "COA JEC 2024 CAT 1",
    "year": 2024,
    "driveFileId": "1Y1H0dp5eAj-5SBw6URZVbuB_teI3rdtX",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "coa-10",
    "subjectSlug": "coa",
    "type": "pyq_endsem",
    "title": "COA PYQ 2023",
    "year": 2023,
    "driveFileId": "1qbhQBjWvalfzNp60dXipJE5W0dKjd4Ws",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "coa-11",
    "subjectSlug": "coa",
    "type": "pyq_endsem",
    "title": "COA PYQ 2024",
    "year": 2024,
    "driveFileId": "15UJFhqdK0Lb1ifJDogOCv0rj8NHahjS6",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "coa-12",
    "subjectSlug": "coa",
    "type": "pyq_endsem",
    "title": "COA PYQ 2025",
    "year": 2025,
    "driveFileId": "1d2pC_90cIhT-UOJa8D_Lifrg36jwNjP-",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "coa-13",
    "subjectSlug": "coa",
    "type": "assignment",
    "title": "2026 COA Assignments (CO1 - CO4) - Digitized by offcourse the great Barbhuiya",
    "driveFileId": "15RWWGuVYTU1b_mDExC7M4aPb4EMr4pL4",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "coa-14",
    "subjectSlug": "coa",
    "type": "assignment",
    "title": "COA AEC 2025 Assignment",
    "driveFileId": "17DtwJ-v4rNhTuf8iOA7-pzIxWINoB4fw",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-1",
    "subjectSlug": "dbms",
    "type": "ppt",
    "title": "DBMS Full Notes",
    "driveFileId": "1X9VG4yNddi21LUXOzCwzwxO5XAdCm9_K",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-2",
    "subjectSlug": "dbms",
    "type": "ppt",
    "title": "DBMS SQL",
    "driveFileId": "1ZK71lMFiG0uZSnozBP_aVbpk-sB8LgUt",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-3",
    "subjectSlug": "dbms",
    "type": "ppt",
    "title": "DBMS Relational Query Language.",
    "driveFileId": "1Ia5Mw1HbCC3svNQLMN--70aeojvyrMkL",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-4",
    "subjectSlug": "dbms",
    "type": "ppt",
    "title": "ER model.",
    "driveFileId": "1XxrM9EyvAo-V5xpeW5KdTsg3NH3pXyvg",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-5",
    "subjectSlug": "dbms",
    "type": "ppt",
    "title": "DBMS Language",
    "driveFileId": "1WnNCe5REVxP5qBqoP2hHpX6kJLvofKaD",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-6",
    "subjectSlug": "dbms",
    "type": "ppt",
    "title": "DBMS Intro to DBMS",
    "driveFileId": "1hQl71CnrOQxw4DFU1ECOL17zGgOW2nJb",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-7",
    "subjectSlug": "dbms",
    "type": "ppt",
    "title": "Parallel Databases",
    "driveFileId": "1yDiv08zTzImAhQMV3EodcHd_zTwTTEc7",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-8",
    "subjectSlug": "dbms",
    "type": "ppt",
    "title": "SQL",
    "driveFileId": "1SttUVUXsjbxxaTVU_2h1D8xh02J1h_Lo",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-9",
    "subjectSlug": "dbms",
    "type": "ppt",
    "title": "Integrity Constraints and Functional Dependencies",
    "driveFileId": "1yY-gwl5MkFC2Tf4K-u9lo5mZrAj1fkio",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-10",
    "subjectSlug": "dbms",
    "type": "ppt",
    "title": "Normalization",
    "driveFileId": "1M6TYPsMinyE2e_i-EiSJXNhuSEPgQ-Cy",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-11",
    "subjectSlug": "dbms",
    "type": "ppt",
    "title": "Transactions and Serializability",
    "driveFileId": "1_KfMbN7JeirmE5ZQliMjua4I3HMbI5Rq",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-12",
    "subjectSlug": "dbms",
    "type": "ppt",
    "title": "Concurrency Control",
    "driveFileId": "1FosbCL2UWkb4Gs0Y9_HLneFpIrMBKhWV",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-13",
    "subjectSlug": "dbms",
    "type": "ppt",
    "title": "Recovery System",
    "driveFileId": "1hOhuvvWhR34qK2aoQmklMDH9r7ckXZaZ",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-14",
    "subjectSlug": "dbms",
    "type": "ppt",
    "title": "Distributed Database",
    "driveFileId": "1fpjm7S1deBFkzH1_4RN6sOCP4AbxdmKw",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-15",
    "subjectSlug": "dbms",
    "type": "ppt",
    "title": "Database Security",
    "driveFileId": "1-vXN6c_pz3HIw1-iL44Jzv2SSuIeb01b",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-16",
    "subjectSlug": "dbms",
    "type": "ppt",
    "title": "Deadlocks",
    "driveFileId": "134AH9A0dnhduXKXbvzOeg6mNSOm2vOHN",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-17",
    "subjectSlug": "dbms",
    "type": "ppt",
    "title": "Query Optimization",
    "driveFileId": "1lFoRj4k6dD0wxX_0IJNpAMI1yGOwZ0Zw",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-18",
    "subjectSlug": "dbms",
    "type": "ppt",
    "title": "Query Processing and Indexing, Hashing",
    "driveFileId": "1ybV0TzB7RwjFmu_E1MhsZteUTa504BeF",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-19",
    "subjectSlug": "dbms",
    "type": "assignment",
    "title": "2026 DBMS Assignment",
    "driveFileId": "1xt0IfnTk-P1FsdlIswGizC3oyxQu-V2Y",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-20",
    "subjectSlug": "dbms",
    "type": "pyq_cat1",
    "title": "2026 ADA CAT 1 PYQ",
    "year": 2026,
    "driveFileId": "11uiIXRbXjoPcQgbYCTmTLAodalIpaqR6",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-21",
    "subjectSlug": "dbms",
    "type": "pyq_cat2",
    "title": "2026 ADA CAT 2 PYQ",
    "year": 2026,
    "driveFileId": "1-HCkJrphI5zNkmS3Nf8sA-Ldk8XHugou",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-22",
    "subjectSlug": "dbms",
    "type": "pyq_endsem",
    "title": "ADS PYQ 2022",
    "year": 2022,
    "driveFileId": "1VmqHyGcLnAZ9GB41OwXvRN2HcwO-s3in",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-23",
    "subjectSlug": "dbms",
    "type": "pyq_endsem",
    "title": "ADS PYQ 2023",
    "year": 2023,
    "driveFileId": "1VjMvwY1xJutzknDUxn2vWm8QJPkOGc_-",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-24",
    "subjectSlug": "dbms",
    "type": "pyq_cat1",
    "title": "ADS JEC 2023 CAT",
    "year": 2023,
    "driveFileId": "13AC4r_ZL9BpvTXSMMGoRJOTPqvlpYznz",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-25",
    "subjectSlug": "dbms",
    "type": "pyq_endsem",
    "title": "ADS PYQ 2024",
    "year": 2024,
    "driveFileId": "1JQpo1opABJm9xHuZjsKlLlgNDmekfiKj",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-26",
    "subjectSlug": "dbms",
    "type": "pyq_endsem",
    "title": "ADS PYQ 2021",
    "year": 2021,
    "driveFileId": "1L1b4IKCkS9oRnIxt8ViYQqa48lGG69Ly",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-27",
    "subjectSlug": "dbms",
    "type": "pyq_cat1",
    "title": "ADS JEC 2024 CAT 1",
    "year": 2024,
    "driveFileId": "1w6G40Fdzn1WTuy2-90ZLzwZ5WgKt1sEt",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-28",
    "subjectSlug": "dbms",
    "type": "pyq_cat2",
    "title": "ADS AEC 2025 CAT 2",
    "year": 2025,
    "driveFileId": "1qZAK2K1nEBr_iizGib59DEA6mDqdnIkx",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-29",
    "subjectSlug": "dbms",
    "type": "pyq_cat1",
    "title": "ADS AEC 2025 CAT 1",
    "year": 2025,
    "driveFileId": "1s08JO-A3y--t_G8CoabV19jJPoiyrQQa",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-30",
    "subjectSlug": "dbms",
    "type": "pyq_cat1",
    "title": "ADS AEC 2024 CAT",
    "year": 2024,
    "driveFileId": "1fLdMdqN3BtiMlsFDN71-6Ji82nW1bpqM",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-31",
    "subjectSlug": "dbms",
    "type": "pyq_cat2",
    "title": "ADS AEC 2024 CAT",
    "year": 2024,
    "driveFileId": "1fLdMdqN3BtiMlsFDN71-6Ji82nW1bpqM",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "dbms-32",
    "subjectSlug": "dbms",
    "type": "pyq_endsem",
    "title": "ADS PYQ 2025",
    "year": 2025,
    "driveFileId": "1SzngXO8iQsKd7ue9QC-byPKh0DFBXW57",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-1",
    "subjectSlug": "ptpj",
    "type": "pyq_cat2",
    "title": "2026 PTPJ CAT 2 PYQ",
    "year": 2026,
    "driveFileId": "1LhWl0iBK2M38PmwqhaDvdADbwHoBQNKc",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-2",
    "subjectSlug": "ptpj",
    "type": "pyq_cat1",
    "title": "2026 PTPJ CAT 1 PYQ",
    "year": 2026,
    "driveFileId": "1MHboIW6NRnfMmqutF8fdH97zDuR1g4qX",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-3",
    "subjectSlug": "ptpj",
    "type": "pyq_endsem",
    "title": "PTPJ PYQ 2023",
    "year": 2023,
    "driveFileId": "1iKjZGN879hHxmXr_clFcXwb5Rw4mXgIT",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-4",
    "subjectSlug": "ptpj",
    "type": "pyq_endsem",
    "title": "PTPJ PYQ 2024",
    "year": 2024,
    "driveFileId": "1Cdq4TPhBUv62iy8fOVxn8Z_6XzcqRmES",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-5",
    "subjectSlug": "ptpj",
    "type": "pyq_endsem",
    "title": "PTPJ PYQ 2022",
    "year": 2022,
    "driveFileId": "1v1xIqMHyWbMxCPoRTVXJemkZoh63Ok4n",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-6",
    "subjectSlug": "ptpj",
    "type": "pyq_endsem",
    "title": "PTPJ PYQ 2021",
    "year": 2021,
    "driveFileId": "1gFvQL30kAxajEoXZfbR0ysU74EIfQw2f",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-7",
    "subjectSlug": "ptpj",
    "type": "pyq_cat1",
    "title": "PTPJ JEC 2023 CAT",
    "year": 2023,
    "driveFileId": "1XHp1dyE4IYQbx_nFnIoYIGr0taXWW1i-",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-8",
    "subjectSlug": "ptpj",
    "type": "pyq_cat2",
    "title": "PTPJ JEC 2023 CAT",
    "year": 2023,
    "driveFileId": "1XHp1dyE4IYQbx_nFnIoYIGr0taXWW1i-",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-9",
    "subjectSlug": "ptpj",
    "type": "pyq_cat1",
    "title": "PTPJ JEC 2024 CAT 1",
    "year": 2024,
    "driveFileId": "1wzT5WRt5iXC-nXU2DKWMhjyNUP4ACwf7",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-10",
    "subjectSlug": "ptpj",
    "type": "pyq_endsem",
    "title": "PTPJ PYQ 2025",
    "year": 2025,
    "driveFileId": "129RGeToEvK0x3krCffnXvQEcravvhx4P",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-11",
    "subjectSlug": "ptpj",
    "type": "notes",
    "title": "2026 1MCA PTPJ Class30 Python Basic14",
    "driveFileId": "1y4bwQRdgKOck3oOy27kv0QCYAvHtqYsF",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-12",
    "subjectSlug": "ptpj",
    "type": "notes",
    "title": "2026 1MCA PTPJ Class 25 Python GUI Java",
    "driveFileId": "13DyQP1maJ1FjMqy_DSxg6NTm-nyHTtyp",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-13",
    "subjectSlug": "ptpj",
    "type": "notes",
    "title": "2026 1MCA PTPJ Class 24 Python OOP",
    "driveFileId": "12JJysIAQJ5Fpo-nI2LFs1vdg3k2Cn1NL",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-14",
    "subjectSlug": "ptpj",
    "type": "notes",
    "title": "2026 1MCA PTPJ Class 23 Python Functions",
    "driveFileId": "15mgHMj0jz3ledgUgejAUKuZ66dN2yhWE",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-15",
    "subjectSlug": "ptpj",
    "type": "notes",
    "title": "2026 1MCA PTPJ Class18 & 19 Abstract, Interface, Exceptions",
    "driveFileId": "1e8wqrqs83m4LuVWzpvo_0Al-jPkS6cT1",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-16",
    "subjectSlug": "ptpj",
    "type": "pyq_cat1",
    "title": "1MCA PTPJ CAT1 QP",
    "year": 2026,
    "driveFileId": "1KqWJWbM2TYeIC6Qxu4tUbmypZhltBt1y",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-17",
    "subjectSlug": "ptpj",
    "type": "notes",
    "title": "2026 1MCA PTPJ Class12 OOP",
    "driveFileId": "1ZefGzZzBIXgd8v78LUsqUThhtJNrVHSm",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-18",
    "subjectSlug": "ptpj",
    "type": "notes",
    "title": "2026 1MCA PTPJ Class10&11 OOP",
    "driveFileId": "1dCz8Txizh998_a8PUeM2iU4MsvxuSFTy",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-19",
    "subjectSlug": "ptpj",
    "type": "notes",
    "title": "2026 1MCA PTPJ Class8 OOP",
    "driveFileId": "1l23C01xH6GyVyroHTCKrwbvurNuGrXoY",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-20",
    "subjectSlug": "ptpj",
    "type": "notes",
    "title": "2026 1MCA PTPJ Class5&6",
    "driveFileId": "1JqzxYIIonnlIhNqvP3hUFtBp2BYO9rk2",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-21",
    "subjectSlug": "ptpj",
    "type": "notes",
    "title": "2026 1MCA PTPJ Class4",
    "driveFileId": "1N0OKSqKsOVqs5Gt0yrnINxYxS-MIvQvo",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-22",
    "subjectSlug": "ptpj",
    "type": "notes",
    "title": "2026 1MCA PTPJ Class3",
    "driveFileId": "1cWtm6dEdFO1P8vaX6jBUUpPVLNvT_gZ7",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-23",
    "subjectSlug": "ptpj",
    "type": "notes",
    "title": "2026 1MCA PTPJ Class2",
    "driveFileId": "1LS-3j5o_zepgfrA-gFQBWlWurKa6gt1X",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-24",
    "subjectSlug": "ptpj",
    "type": "notes",
    "title": "2026 1MCA PTPJ Class1",
    "driveFileId": "1Te1HR21sBAXGbYt0p2OOCszFdHJG2jhA",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-25",
    "subjectSlug": "ptpj",
    "type": "notes",
    "title": "2026 1MCA PTPJ Class7 (1)",
    "driveFileId": "1vawlrn1D0jkkBEjZC2adfA8V4kYI_rrS",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-26",
    "subjectSlug": "ptpj",
    "type": "notes",
    "title": "Class 4 OOP Concepts",
    "driveFileId": "1DGI59Gmlb7U5u_ZKS3rimJIdaepBZBEy",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-27",
    "subjectSlug": "ptpj",
    "type": "notes",
    "title": "Class 6 OOP Concepts",
    "driveFileId": "1C_W0ruVvmSdktqXEh8YOJfEV8qsg979Y",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-28",
    "subjectSlug": "ptpj",
    "type": "notes",
    "title": "Class 5 OOP Concepts",
    "driveFileId": "1a6fFZ0iS_WzjgpNQidFqFYEQ99IvfvNX",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-29",
    "subjectSlug": "ptpj",
    "type": "notes",
    "title": "Class 7 OOP Concepts",
    "driveFileId": "1yN_zfCs6kcPCbvxZUs2S5QGxqUlQuMlZ",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-30",
    "subjectSlug": "ptpj",
    "type": "notes",
    "title": "Class 8 OOP Concepts",
    "driveFileId": "1V2GhDy4h5uQ2zVsmqdSBwO3aS2G33uRI",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-31",
    "subjectSlug": "ptpj",
    "type": "notes",
    "title": "Class 9 OOP Concepts Python",
    "driveFileId": "1AysctvLK2GTy-_tPh3XF-S408bm1yuiD",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-32",
    "subjectSlug": "ptpj",
    "type": "notes",
    "title": "Class 3 OOP Concepts",
    "driveFileId": "1GEz3rPz-8EQ1fn3JYCPNvsOinJB4ILr8",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-33",
    "subjectSlug": "ptpj",
    "type": "assignment",
    "title": "1MCA Lab Assignment on Python Function 22Nov2026",
    "driveFileId": "1moIF7UDdvGDms6aXRKkSzpZ-yczXsJiX",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-34",
    "subjectSlug": "ptpj",
    "type": "assignment",
    "title": "1MCA PTPJ Module 1 - without OOP Laboratory Assignments 23Nov2026",
    "driveFileId": "1cUySwQyO8TfKNT_tBhvPOB_m7siZsuGF",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-35",
    "subjectSlug": "ptpj",
    "type": "assignment",
    "title": "1MCA PTPJ Module 1&2 OOP Lab Assignments 23Nov2026",
    "driveFileId": "1BDqQ3o2EEODAyp_nBwykuJrbcEnVXctF",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-36",
    "subjectSlug": "ptpj",
    "type": "assignment",
    "title": "1MCA PTPJ Module 5 2nd part Laboratory Assignments 26Nov2026",
    "driveFileId": "1R6bFvIdTF8zhveB9lleSdp7y3PMfRXf5",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-37",
    "subjectSlug": "ptpj",
    "type": "assignment",
    "title": "1MCA PTPJ Module 6 Laboratory Assignments 26Nov2026",
    "driveFileId": "1zxB5YuxQjBhRQVgJk2Zhm5mjxfVTcy7Y",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-38",
    "subjectSlug": "ptpj",
    "type": "assignment",
    "title": "1MCA PTPJ Module 6 Theory Assignments 26Nov2026",
    "driveFileId": "1xaNhBfAyBSHoC_LWBhe33pBJK7yi1_jG",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-39",
    "subjectSlug": "ptpj",
    "type": "assignment",
    "title": "1MCA Lab Assignment on 26-10-2026",
    "driveFileId": "1qILRrEccg86Ua3JuonYf6vYdHYPU1zAR",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-40",
    "subjectSlug": "ptpj",
    "type": "assignment",
    "title": "Assignments questions",
    "driveFileId": "10MuSHduxOGcyAkSvBxCXzyF-qq-Ko4Ws",
    "contributedBy": "Priyanuj Gogoi(MCA 2025-27)",
    "addedOn": "2026-12-05"
  },
  {
    "id": "ptpj-41",
    "subjectSlug": "ptpj",
    "type": "assignment",
    "title": "question only -1MCA Lab Assignment 4&5 on 3rd Sept 2026",
    "driveFileId": "1ThEg6ypmxj0zbL0zK3-CGhzqIIkY-xCg",
    "contributedBy": "Amin Barbhuiya(MCA 26-28)",
    "addedOn": "2026-12-05"
  }
];
