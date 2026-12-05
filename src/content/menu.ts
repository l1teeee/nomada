import type { ImageAsset } from "@/config/site.config";

export type MenuItem = { image: ImageAsset | null; name: string; ingredients: string[]; description: string | null; price: string | null };
export type MenuSection = { id: string; title: string; items: MenuItem[] };

function menuImage(slug: string): ImageAsset {
  return { src: `/assets/menu/${slug}.webp`, width: 1024, height: 1536 };
}

// Provisional AI images until real photos of the drinks exist.
export const menuImagesAreIllustrative = true;

// Transcribed from the owner's printed carta (Instagram story); Daiquiri and Martini were unreadable and are omitted; tasting notes are not shown.
export const menuSections: MenuSection[] = [
  { id: "autor", title: "Cocktails de autor", items: [
    { name: "Seda y sal", ingredients: ["Gin", "Melón", "Alga", "Pepino", "Ajonjolí"], description: null, price: "9", image: menuImage("seda-y-sal") },
    { name: "Jackson Pollock", ingredients: ["Tequila", "Vainilla", "Toronja", "ARTE"], description: null, price: "11", image: menuImage("jackson-pollock") },
    { name: "Pensamiento intrusivo", ingredients: ["Vodka", "Lychee", "Albahaca", "Cítrico"], description: null, price: "9", image: menuImage("pensamiento-intrusivo") },
    { name: "Piedmontese", ingredients: ["Rones", "Trufa", "Vermut", "Mezcal"], description: null, price: "11", image: menuImage("piedmontese") },
    { name: "Gira oriental", ingredients: ["Jack Daniel's", "Ajonjolí", "Piña", "Avena", "Cerveza"], description: null, price: "9", image: menuImage("gira-oriental") },
    { name: "Fórmula", ingredients: ["Aperitivo Cocchi", "Piña", "Bombay Sapphire", "Especias"], description: null, price: "11", image: menuImage("formula") },
    { name: "Louvre", ingredients: ["Mezcal", "Tabaco", "Maracuyá"], description: null, price: "10", image: menuImage("louvre") },
    { name: "Tiramisú", ingredients: ["Vodka", "Cold Brew", "Mascarpone"], description: null, price: "9", image: menuImage("tiramisu") },
    { name: "Flor de Napa", ingredients: ["Bombay Sapphire", "Colapio de Napa", "Jazmín", "Tónica"], description: null, price: "10", image: menuImage("flor-de-napa") },
    { name: "Cosecha", ingredients: ["Jack Daniel's", "Manzana", "Amaro Montenegro", "Cacao"], description: null, price: "10", image: menuImage("cosecha") },
    { name: "Nube umami", ingredients: ["Tequila", "Coco", "Miso", "Aire", "Coco"], description: null, price: "9", image: menuImage("nube-umami") },
    { name: "Jardín prohibido", ingredients: ["Vodka", "Guayaba", "Flor de Sauco", "Jengibre"], description: null, price: "10", image: menuImage("jardin-prohibido") },
    { name: "Rubí efervescente", ingredients: ["Mezcal", "Fresa", "Burbujas", "Picante", "Vermut"], description: null, price: "9", image: menuImage("rubi-efervescente") },
    { name: "El secreto del laboratorio", ingredients: [], description: null, price: "?", image: menuImage("el-secreto-del-laboratorio") },
  ] },
  { id: "clasicos", title: "Cócteles clásicos", items: [
    { name: "Mojito", ingredients: ["Ron", "Cordial", "Licor Hierbas"], description: null, price: "9", image: menuImage("mojito") },
    { name: "Negroni", ingredients: [], description: "Las pruebas concluyen que se mantiene la fórmula.", price: "9", image: menuImage("negroni") },
    { name: "Paloma", ingredients: ["Tequila", "Toronja", "Pimiento Rojo", "Solución Salina"], description: null, price: "9", image: menuImage("paloma") },
  ] },
];

