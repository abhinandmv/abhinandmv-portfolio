import Projects from "@/components/Projects";

export default async function ProjectPage() {
  return (
    <article className="mt-16 flex flex-col gap-8 pb-16">
      <h1 className="title sm:text-6xl">my projects.</h1>

      <Projects />
    </article>
  );
}
