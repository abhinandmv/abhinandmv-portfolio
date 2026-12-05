import EducationPath from "@/components/EducationPath";
import educationData from "@/data/education.json";
import { educationSchema } from "@/lib/schemas";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Education",
};

export default function EducationPage() {
  // latest first: present at the top of the path, past at the bottom
  const education = educationSchema.parse(educationData).education;

  return (
    <article className="mt-16 flex flex-col gap-6 pb-16">
      <h1 className="title sm:text-6xl">education.</h1>
      <EducationPath items={education} />
    </article>
  );
}
