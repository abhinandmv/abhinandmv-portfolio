import { Product } from "@/lib/schemas";
import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import { storeIcons } from "./StoreIcons";

interface Props {
  product: Product;
}

// The whole card links to the product page; store links live there, so no links nest inside this one.
export function ProductCard({ product }: Props) {
  const { slug, name, tagline, icon, image, links } = product;

  return (
    <Link
      href={`/products/${slug}`}
      className="card-lift group flex flex-col overflow-hidden rounded-3xl border bg-card"
    >
      {image && (
        <div className="aspect-video overflow-hidden bg-muted">
          <Image
            src={image}
            alt=""
            width={900}
            height={506}
            className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-center gap-3.5">
          <Image src={icon} alt="" width={56} height={56} className="rounded-[14px]" />
          <div>
            <h3 className="font-display text-2xl font-bold tracking-tight">{name}</h3>
            <p className="text-[15px] text-muted-foreground">{tagline}</p>
          </div>
        </div>
        <div className="mt-auto flex flex-wrap gap-2">
          {links.length > 0 ? (
            links.map((link) => (
              <span
                key={link.href}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-foreground px-3.5 text-[13px] font-semibold text-background"
              >
                {storeIcons[link.icon] ?? <Icon name={link.icon} aria-hidden="true" className="size-4" />}
                {link.name}
              </span>
            ))
          ) : (
            <span className="inline-flex h-9 items-center rounded-lg border border-dashed border-muted-foreground px-3.5 text-[13px] font-medium text-muted-foreground">
              Coming soon to the Mac App Store
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
