import Experience from "@/components/Experience";
import LinkWithIcon from "@/components/LinkWithIcon";
import Posts from "@/components/Posts";
import { ProductCard } from "@/components/ProductCard";
import Projects from "@/components/Projects";
import Publications from "@/components/Publications";
import Socials from "@/components/Socials";
import StatusBadge from "@/components/StatusBadge";
import PhotoStack from "@/components/PhotoStack";
import certificationsData from "@/data/certifications.json";
import photosData from "@/data/photos.json";
import projectsData from "@/data/projects.json";
import publicationsData from "@/data/publications.json";
import { getPosts } from "@/lib/posts";
import { getProducts } from "@/lib/products";
import { ArrowRightIcon, FileDown } from "lucide-react";
import Link from "next/link";
import path from "path";

const blogDirectory = path.join(process.cwd(), "content");
const ABHI_BIRTH_YEAR = 2005;
const LIMIT = 2; // max show 2

function SectionHeader({ title, href, more = "view more" }: { title: string; href?: string; more?: string }) {
  return (
    <div className="mb-7 flex items-end justify-between gap-4">
      <h2 className="title text-3xl sm:text-[42px]">{title}</h2>
      {href && (
        <LinkWithIcon href={href} position="right" icon={<ArrowRightIcon className="size-5" />} text={more} />
      )}
    </div>
  );
}

export default async function Home() {
  const posts = await getPosts(blogDirectory, LIMIT);
  const products = getProducts().filter((product) => product.released);

  const stats = [
    { value: products.length, label: "apps shipped" },
    {
      value: publicationsData.publications.length,
      label: publicationsData.publications.length === 1 ? "IEEE publication" : "IEEE publications",
    },
    { value: projectsData.projects.length, label: "projects" },
    {
      value: certificationsData.certifications.length + certificationsData.achievements.length,
      label: "certifications & achievements",
    },
  ];

  return (
    <article className="flex flex-col gap-[88px] pb-8">
      <div>
        <section className="flex flex-wrap items-center gap-12 pb-12 pt-10 sm:pt-[72px]">
          <div className="min-w-0 flex-[999_1_480px]">
            <h1 className="title text-[44px] sm:text-[78px] sm:leading-[1.02]">hi abhinand here 👋</h1>
            <p className="mt-6 max-w-[60ch] text-lg sm:text-[19px]">
              {/* Update my age */}
              {new Date().getFullYear() - ABHI_BIRTH_YEAR}
              -year-old Full Stack Developer from India, currently pursuing a
              B.Tech in Computer Science at{" "}
              <Link
                href="https://www.srmist.edu.in/"
                target="_blank"
                className="border-b-2 border-primary font-semibold"
              >
                SRM Institute of Science and Technology
              </Link>
            </p>
            <p className="mt-3 max-w-[60ch] text-[17px] text-muted-foreground">
              Full-stack web developer who enjoys building self-hosted projects and exploring clean, scalable code.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/Abhinand_Resume.pdf"
                target="_blank"
                className="inline-flex h-12 items-center gap-2.5 rounded-xl bg-primary px-[22px] font-semibold text-primary-foreground transition hover:brightness-110"
              >
                Resume
                <FileDown className="size-5" />
              </Link>
              <Socials />
            </div>
          </div>
          <div className="relative max-w-[340px] flex-[1_1_260px]">
            <PhotoStack photos={photosData.photos} />
            <StatusBadge />
          </div>
        </section>

        <section
          aria-label="At a glance"
          className="grid grid-cols-2 border-y md:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="py-6 pr-4">
              <b className="block font-display text-[44px] font-bold leading-none tracking-[-0.03em]">
                {s.value}
              </b>
              <span className="text-sm text-muted-foreground">{s.label}</span>
            </div>
          ))}
        </section>
      </div>

      {products.length > 0 && (
        <section>
          <SectionHeader title="shipped." href="/products" more="all apps" />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </section>
      )}

      <section>
        <SectionHeader title="experience." />
        <Experience />
      </section>

      <section>
        <SectionHeader title="publications." href="/publications" />
        <Publications />
      </section>

      <section>
        <SectionHeader title="featured projects" href="/projects" />
        <Projects limit={LIMIT} />
      </section>

      <section>
        <SectionHeader title="recent posts" href="/blog" />
        <Posts posts={posts} />
      </section>
    </article>
  );
}
