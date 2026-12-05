"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import type { MenuItem, MenuSection } from "@/content/menu";
import styles from "./menu.module.css";

export function MenuSections({ sections, imagesAreIllustrative }: { sections: MenuSection[]; imagesAreIllustrative: boolean }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [preview, setPreview] = useState<{ item: MenuItem; top: number } | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  function showPreview(item: MenuItem, row: HTMLElement) {
    const wrapper = wrapperRef.current;
    if (item.image === null || wrapper === null) return;
    setPreview({ item, top: row.getBoundingClientRect().top - wrapper.getBoundingClientRect().top });
  }

  return (
    <div ref={wrapperRef} className={styles.menu} onPointerLeave={() => setPreview(null)}>
      {sections.map((section) => (
        <section
          key={section.id}
          className={styles.section}
          aria-labelledby={`menu-${section.id}`}
        >
          <h2 id={`menu-${section.id}`} className={styles.sectionTitle}>{section.title}</h2>
          <ul className={styles.items} role="list">
            {section.items.map((item, index) => {
              const figureId = `menu-figure-${section.id}-${index}`;
              const isOpen = openId === figureId;
              return (
                <li
                  key={item.name}
                  className={styles.item}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") showPreview(item, event.currentTarget);
                  }}
                >
                  <h3 className={styles.itemName}>
                    {item.image !== null ? (
                      <button
                        type="button"
                        className={styles.itemButton}
                        aria-expanded={isOpen}
                        aria-controls={figureId}
                        onClick={() => setOpenId(isOpen ? null : figureId)}
                      >
                        <span className={styles.itemLabel}>{item.name}</span>
                        {item.price !== null && <span className={styles.itemPrice}>{item.price}</span>}
                        <span className={styles.itemToggle} aria-hidden="true" />
                      </button>
                    ) : (
                      <span className={styles.itemRow}>
                        <span className={styles.itemLabel}>{item.name}</span>
                        {item.price !== null && <span className={styles.itemPrice}>{item.price}</span>}
                      </span>
                    )}
                  </h3>
                  {item.ingredients.length > 0 && (
                    <ul className={styles.ingredients} role="list">
                      {item.ingredients.map((ingredient, index) => <li key={`${ingredient}-${index}`}>{ingredient}</li>)}
                    </ul>
                  )}
                  {item.description !== null && <p className={styles.description}>{item.description}</p>}
                  {item.image !== null && (
                    <figure
                      id={figureId}
                      className={styles.itemFigure}
                      hidden={!isOpen}
                    >
                      <Image
                        src={item.image.src}
                        width={item.image.width}
                        height={item.image.height}
                        alt={item.name}
                        sizes="280px"
                        quality={75}
                        className={styles.itemImage}
                      />
                      {imagesAreIllustrative && <figcaption className={styles.figureCaption}>Imagen ilustrativa</figcaption>}
                    </figure>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      {preview !== null && preview.item.image !== null && (
        <figure
          className={styles.preview}
          style={{ "--preview-top": `${preview.top}px` } as CSSProperties}
          aria-hidden="true"
        >
          <Image
            key={preview.item.name}
            src={preview.item.image.src}
            width={preview.item.image.width}
            height={preview.item.image.height}
            alt=""
            sizes="280px"
            quality={75}
            className={styles.previewImage}
          />
          {imagesAreIllustrative && <figcaption className={styles.figureCaption}>Imagen ilustrativa</figcaption>}
        </figure>
      )}
    </div>
  );
}
