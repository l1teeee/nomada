import type { MenuSection } from "@/content/menu";
import styles from "./menu.module.css";

export function formatIndex(n: number): string {
  return String(n).padStart(2, "0");
}

export function MenuSections({ sections }: { sections: MenuSection[] }) {
  return sections.map((section) => (
    <section
      key={section.id}
      className={styles.section}
      aria-labelledby={`menu-${section.id}`}
    >
      <div className={styles.sectionAside}>
        <p className={styles.sectionIndex}>01 — {formatIndex(section.items.length)}</p>
        <h2 id={`menu-${section.id}`} className={styles.sectionTitle}>{section.title}</h2>
      </div>
      <ol className={styles.items}>
        {section.items.map((item, j) => (
          <li key={item.name} className={item.isSecret ? `${styles.item} ${styles.itemSecret}` : styles.item}>
            <span className={styles.itemNumber} aria-hidden="true">{formatIndex(j + 1)}</span>
            <div className={styles.itemBody}>
              <h3 className={styles.itemName}>{item.name}</h3>
              {item.ingredients.length > 0 && (
                <ul className={styles.ingredients}>
                  {item.ingredients.map((ingredient, index) => <li key={`${ingredient}-${index}`}>{ingredient}</li>)}
                </ul>
              )}
              {item.tastingNotes !== null && <p className={styles.tastingNotes}>Notas de sabor: {item.tastingNotes}</p>}
              {item.description !== null && <p className={styles.description}>{item.description}</p>}
            </div>
            {item.price !== null && <p className={styles.itemPrice}>{item.price}</p>}
          </li>
        ))}
      </ol>
    </section>
  ));
}
