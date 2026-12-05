import type { CSSProperties } from "react";
import type { MenuSection } from "@/content/menu";
import styles from "./menu.module.css";

export function MenuSections({ sections }: { sections: MenuSection[] }) {
  return sections.map((section, i) => (
    <section
      key={section.id}
      className={styles.section}
      aria-labelledby={`menu-${section.id}`}
      style={{ "--i": i } as CSSProperties}
    >
      <div className={styles.sectionHeader}>
        <h2 id={`menu-${section.id}`} className={styles.sectionTitle}>{section.title}</h2>
      </div>
      <ul className={styles.items}>
        {section.items.map(({ name, price, ingredients, tastingNotes, description }) => (
          <li key={name} className={styles.item}>
            <h3 className={styles.itemName}>{name}</h3>
            {ingredients.length > 0 && (
              <ul className={styles.ingredients}>
                {ingredients.map((ingredient, index) => <li key={`${ingredient}-${index}`}>{ingredient}</li>)}
              </ul>
            )}
            {tastingNotes !== null && <p className={styles.tastingNotes}>Notas de sabor: {tastingNotes}</p>}
            {description !== null && <p className={styles.description}>{description}</p>}
            {price !== null && <p className={styles.itemPrice}>{price}</p>}
          </li>
        ))}
      </ul>
    </section>
  ));
}
