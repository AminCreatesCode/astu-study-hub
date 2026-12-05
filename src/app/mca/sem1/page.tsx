import type { Metadata } from "next";
import { SemesterOneView } from "@/components/SemesterOneView";
import {
  bulkCatArchive,
  resources,
  semesterResources,
} from "@/data/resources";
import { subjects } from "@/data/subjects";
import {
  getSubjectBreakdown,
  getUniqueResources,
} from "@/lib/resources";

export const metadata: Metadata = {
  title: "MCA Semester 1 — AEC Study Portal",
  description:
    "Browse all 7 MCA Semester 1 subjects, syllabus, notes, assignments, and PYQs at Assam Engineering College.",
};

/**
 * Static index page for MCA Semester 1 (/mca/sem1).
 */
export default function SemesterOnePage() {
  const subjectBreakdown = getSubjectBreakdown(resources);
  const totalFilesCount = getUniqueResources([
    ...resources,
    ...semesterResources,
  ]).length;

  return (
    <SemesterOneView
      subjects={subjects}
      subjectBreakdown={subjectBreakdown}
      totalFilesCount={totalFilesCount}
      semesterResources={semesterResources}
      bulkCatArchive={bulkCatArchive}
    />
  );
}
