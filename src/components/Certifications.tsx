import data from "@/data/certifications.json";
import { certificationSchema } from "@/lib/schemas";
import { CertificationCard } from "./CertificationCard";

interface Props {
  type: "certifications" | "achievements";
}

export default function Certifications({ type }: Props) {
  const items = certificationSchema.parse(data)[type];

  return (
    <ul className="border-b">
      {items.map((item) => (
        <CertificationCard key={item.name} certification={item} />
      ))}
    </ul>
  );
}
