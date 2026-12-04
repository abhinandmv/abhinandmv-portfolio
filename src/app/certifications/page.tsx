import Certifications from "@/components/Certifications";

export default async function CertificationsPage() {
  return (
    <article className="mt-16 flex flex-col gap-8 pb-16">
      <h1 className="title sm:text-6xl">my certifications.</h1>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        <section>
          <h2 className="mb-2 text-sm font-semibold text-primary">Certifications</h2>
          <Certifications type="certifications" />
        </section>

        <section>
          <h2 className="mb-2 text-sm font-semibold text-primary">Achievements</h2>
          <Certifications type="achievements" />
        </section>
      </div>
    </article>
  );
}
