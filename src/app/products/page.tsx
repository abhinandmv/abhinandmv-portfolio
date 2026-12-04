import { ProductCard } from "@/components/ProductCard";
import { getProducts } from "@/lib/products";
import type { Metadata } from "next";

const released = getProducts().filter((product) => product.released);

export const metadata: Metadata = {
  title: "Apps",
  robots: released.length > 0 ? undefined : { index: false, follow: false },
};

export default function ProductsPage() {
  return (
    <article className="mt-16 flex flex-col gap-8 pb-16">
      <div>
        <h1 className="title sm:text-6xl">shipped.</h1>
        <p className="mt-3 text-[17px] text-muted-foreground">
          Apps I&apos;ve designed, built and shipped.
        </p>
      </div>

      {released.length === 0 ? (
        <p className="text-muted-foreground">Something new is on the way.</p>
      ) : (
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {released.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </section>
      )}
    </article>
  );
}
