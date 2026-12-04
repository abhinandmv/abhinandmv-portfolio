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
    <div className="mb-5 flex flex-wrap items-end justify-between gap-x-4 gap-y-2 sm:mb-7">
      <h2 className="title text-[28px] sm:text-[42px]">{title}</h2>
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
    <article className="flex flex-col gap-16 pb-8 sm:gap-[88px]">
      <div>
        <section className="flex flex-wrap items-center gap-10 pb-10 pt-8 sm:gap-12 sm:pb-12 sm:pt-[72px]">
          <div className="min-w-0 flex-[999_1_380px]">
            <h1 className="title text-[34px] sm:text-6xl lg:text-[78px] lg:leading-[1.02]">hi abhinand here 👋</h1>
            <p className="mt-4 max-w-[60ch] text-base sm:mt-6 sm:text-[19px]">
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
            <p className="mt-3 max-w-[60ch] text-[15px] text-muted-foreground sm:text-[17px]">
              Full-stack web developer who enjoys building self-hosted projects and exploring clean, scalable code.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2 sm:mt-8 sm:gap-3">
              <Link
                href="/Abhinand_Resume.pdf"
                target="_blank"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-4 font-semibold sm:h-12 sm:gap-2.5 sm:px-[22px] text-primary-foreground transition hover:brightness-110"
              >
                Resume
                <FileDown className="size-5" />
              </Link>
              <Socials />
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[260px] sm:max-w-[300px] md:mx-0 md:flex-[1_1_260px] lg:max-w-[340px]">
            <PhotoStack photos={photosData.photos} />
            <StatusBadge />
          </div>
        </section>

        <section
          aria-label="At a glance"
          className="grid grid-cols-2 border-y md:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="py-4 pr-4 sm:py-6">
              <b className="block font-display text-4xl font-bold sm:text-[44px] leading-none tracking-[-0.03em]">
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
