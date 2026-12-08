import Link from "next/link";
import JsonLd from "@/components/layout/JsonLd";
import { breadcrumbSchema } from "@/lib/structuredData";
import styles from "./Breadcrumbs.module.scss";

// items: [{ name, path }]. "Home" is added automatically. The last item is
// the current page. Also emits BreadcrumbList structured data.
export default function Breadcrumbs({ items, tone = "default" }) {
  const all = [{ name: "Home", path: "/" }, ...items];

  return (
    <>
      <nav className={`${styles.crumb} ${styles[tone] || ""}`} aria-label="Breadcrumb">
        <ol>
          {all.map((item, index) =>
            index < all.length - 1 ? (
              <li key={item.path}>
                <Link href={item.path}>{item.name}</Link>
              </li>
            ) : (
              <li key={item.path} aria-current="page">
                {item.name}
              </li>
            )
          )}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(all)} />
    </>
  );
}
