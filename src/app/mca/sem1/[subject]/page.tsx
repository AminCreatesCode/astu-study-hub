import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SubjectBrowser } from "@/components/SubjectBrowser";
import { resources } from "@/data/resources";
import { subjects } from "@/data/subjects";

export const dynamicParams = false;

export function generateStaticParams() {
  return subjects.map((subject) => ({
    subject: subject.slug,
  }));
}

type PageProps = {
  params: Promise<{ subject: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { subject: slug } = await params;
  const subject = subjects.find((s) => s.slug === slug);
  if (!subject) {
    return { title: "Subject Not Found — AEC MCA" };
  }
  return {
    title: `${subject.name} (${subject.code}) — AEC MCA Sem 1`,
    description: `Class notes, PPTs, assignments, and PYQs for ${subject.name} (${subject.code}) at AEC.`,
  };
}

/**
 * Static subject page generated for every Semester 1 subject in src/data/subjects.ts.
 */
export default async function SubjectPage({ params }: PageProps) {
  const { subject: slug } = await params;
  const subject = subjects.find((s) => s.slug === slug);
  if (!subject) {
    notFound();
  }

  const subjectResources = resources.filter(
    (item) => item.subjectSlug === subject.slug
  );

  return (
    <SubjectBrowser subject={subject} subjectResources={subjectResources} />
  );
}
