import JsonLd from "@/components/layout/JsonLd";
import { serviceSchema } from "@/lib/structuredData";
import { services } from "@/data/services";

// Service structured data from the central service list.
export default function ServiceJsonLd({ slug }) {
  const service = services.find((item) => item.slug === slug);
  return <JsonLd data={serviceSchema({ name: service.title, description: service.summary, path: service.href })} />;
}
