"use client";

import Image from "next/image";
import { Fragment, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import type { ImageAsset } from "@/config/site.config";
import type { MenuItem, MenuSection } from "@/content/menu";
import styles from "./menu.module.css";

const HOVER_QUERY = "(hover: hover) and (pointer: fine) and (min-width: 960px)";

function subscribeToHover(onChange: () => void) {
  const query = window.matchMedia(HOVER_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getCanHover() {
  return window.matchMedia(HOVER_QUERY).matches;
}

function getServerCanHover() {
  return false;
}

export function MenuSections({ sections, imagesAreIllustrative, separator }: { sections: MenuSection[]; imagesAreIllustrative: boolean; separator: ImageAsset }) {
  const canHover = useSyncExternalStore(subscribeToHover, getCanHover, getServerCanHover);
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
      {sections.map((section, sectionIndex) => (
        <Fragment key={section.id}>
        {sectionIndex > 0 && (
          <div className={styles.separator} aria-hidden="true">
            <Image
              src={separator.src}
              width={separator.width}
              height={separator.height}
              alt=""
              sizes="24px"
              quality={90}
              className={styles.separatorImage}
            />
          </div>
        )}
        <section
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
                    {item.image !== null && !canHover ? (
                      <button
                        type="button"
                        className={styles.itemButton}
                        aria-expanded={isOpen}
                        aria-controls={figureId}
                        onClick={() => setOpenId(isOpen ? null : figureId)}
                      >
                        <span className={styles.itemLabel}>{item.name}</span>
                        <span className={styles.itemToggle} aria-hidden="true" />
                      </button>
                    ) : (
                      <span className={styles.itemRow}>
                        <span className={styles.itemLabel}>{item.name}</span>
                      </span>
                    )}
                  </h3>
                  {item.ingredients.length > 0 && (
                    <ul className={styles.ingredients} role="list">
                      {item.ingredients.map((ingredient, index) => <li key={`${ingredient}-${index}`}>{ingredient}</li>)}
                    </ul>
                  )}
                  {item.description !== null && <p className={styles.description}>{item.description}</p>}
                  {item.price !== null && <p className={styles.itemPrice}>{item.price}</p>}
                  {item.image !== null && !canHover && (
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
        </Fragment>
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
