import { ContributeSection } from "@/components/ContributeSection";
import { LandingPage } from "@/components/LandingPage";
import {
  bulkCatArchive,
  resources,
  semesterResources,
} from "@/data/resources";
import { subjects } from "@/data/subjects";
import {
  getLatestResources,
  getSubjectBreakdown,
} from "@/lib/resources";

/**
 * Landing page for the AEC MCA Study Material Portal (v0.1).
 */
export default function HomePage() {
  const subjectBreakdown = getSubjectBreakdown(resources);
  const latestResources = getLatestResources(resources, 6);
  const syllabusResource =
    semesterResources.find((item) => item.type === "syllabus") ?? null;

  return (
    <>
      <LandingPage
        subjects={subjects}
        subjectBreakdown={subjectBreakdown}
        latestResources={latestResources}
        bulkCatArchive={bulkCatArchive}
        syllabusResource={syllabusResource}
      />
      <ContributeSection />
    </>
  );
}
