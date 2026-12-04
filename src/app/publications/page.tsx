import Publications from "@/components/Publications";

export default async function PublicationsPage() {
  return (
    <article className="mt-16 flex flex-col gap-8 pb-16">
      <h1 className="title sm:text-6xl">my publications.</h1>

      <Publications />
    </article>
  );
}
