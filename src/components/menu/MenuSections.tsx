import type { MenuSection } from "@/content/menu";
import styles from "./menu.module.css";

export function MenuSections({ sections }: { sections: MenuSection[] }) {
  return sections.map((section) => (
    <section
      key={section.id}
      className={styles.section}
      aria-labelledby={`menu-${section.id}`}
    >
      <h2 id={`menu-${section.id}`} className={styles.sectionTitle}>{section.title}</h2>
      <ul className={styles.items} role="list">
        {section.items.map((item) => (
          <li key={item.name} className={styles.item}>
            <div className={styles.itemHeader}>
              <h3 className={styles.itemName}>{item.name}</h3>
              {item.price !== null && <p className={styles.itemPrice}>{item.price}</p>}
            </div>
            {item.ingredients.length > 0 && (
              <ul className={styles.ingredients} role="list">
                {item.ingredients.map((ingredient, index) => <li key={`${ingredient}-${index}`}>{ingredient}</li>)}
              </ul>
            )}
            {item.description !== null && <p className={styles.description}>{item.description}</p>}
          </li>
        ))}
      </ul>
    </section>
  ));
}
