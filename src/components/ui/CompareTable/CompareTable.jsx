import styles from "./CompareTable.module.scss";

// A ruled comparison table that becomes stacked rows on phones.
// columns: header labels. rows: [{ title, description, cells: [node], end: node, endQuoted }]
// The last column is right-aligned (a price or a status).
export default function CompareTable({ caption, columns, rows, endStyle = "price" }) {
  return (
    <div className={styles.wrap}>
      <table className={`${styles.cmp} ${endStyle === "status" ? styles.cap : ""}`}>
        <caption className="vh">{caption}</caption>
        <thead>
          <tr>
            {columns.map((label) => (
              <th scope="col" key={label}>
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.title}>
              <th scope="row">
                <span className={styles.lt}>{row.title}</span>
                <span className={styles.ld}>{row.description}</span>
              </th>
              {row.cells.map((cell, index) => (
                <td key={index}>{cell}</td>
              ))}
              <td className={endStyle === "price" ? `${styles.rg} ${row.endQuoted ? styles.q : ""}` : undefined}>
                {row.end}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
