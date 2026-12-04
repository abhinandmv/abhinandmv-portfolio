import careerData from "@/data/career.json";
import educationData from "@/data/education.json";
import { careerSchema, educationSchema } from "@/lib/schemas";
import TimelineItem from "./TimelineItem";

export default function Experience() {
  const columns = [
    { label: "Work", items: careerSchema.parse(careerData).career },
    { label: "Education", items: educationSchema.parse(educationData).education },
  ];

  return (
    <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
      {columns.map((col) => (
        <div key={col.label}>
          <h3 className="mb-2 text-sm font-semibold text-primary">{col.label}</h3>
          <ul>
            {col.items.map((exp) => (
              <TimelineItem key={exp.name} experience={exp} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
