import type { ImageAsset } from "@/config/site.config";

export type MenuItem = { name: string; ingredients: string[]; tastingNotes: string | null; description: string | null; price: string | null };
export type MenuSection = { id: string; title: string; items: MenuItem[] };

// Transcribed from the owner's printed carta (Instagram story); Daiquiri and Martini were unreadable and are omitted.
export const menuSections: MenuSection[] = [
  { id: "autor", title: "Cocktails de autor", items: [
    { name: "Seda y sal", ingredients: ["Gin", "Melón", "Alga", "Pepino", "Ajonjolí"], tastingNotes: "sedoso, dulce, salino.", description: null, price: "9" },
    { name: "Jackson Pollock", ingredients: ["Tequila", "Vainilla", "Toronja", "ARTE"], tastingNotes: "cremoso, sour.", description: null, price: "11" },
    { name: "Pensamiento intrusivo", ingredients: ["Vodka", "Lychee", "Albahaca", "Cítrico"], tastingNotes: "sedoso, fresco.", description: null, price: "9" },
    { name: "Piedmontese", ingredients: ["Rones", "Trufa", "Vermut", "Mezcal"], tastingNotes: "oloroso, ahumado, fuerte, umami.", description: null, price: "11" },
    { name: "Gira oriental", ingredients: ["Jack Daniel's", "Ajonjolí", "Piña", "Avena", "Cerveza"], tastingNotes: "ahumado, cremoso, sour.", description: null, price: "9" },
    { name: "Fórmula", ingredients: ["Aperitivo Cocchi", "Piña", "Bombay Sapphire", "Especias"], tastingNotes: "amargo, frutal.", description: null, price: "11" },
    { name: "Louvre", ingredients: ["Mezcal", "Tabaco", "Maracuyá"], tastingNotes: "ahumado, especiado, frutal.", description: null, price: "10" },
    { name: "Tiramisú", ingredients: ["Vodka", "Cold Brew", "Mascarpone"], tastingNotes: "dulce, cremoso, amargo.", description: null, price: "9" },
    { name: "Flor de Napa", ingredients: ["Bombay Sapphire", "Colapio de Napa", "Jazmín", "Tónica"], tastingNotes: "herbal, floral, ligero.", description: null, price: "10" },
    { name: "Cosecha", ingredients: ["Jack Daniel's", "Manzana", "Amaro Montenegro", "Cacao"], tastingNotes: "cremoso, frutal, fuerte.", description: null, price: "10" },
    { name: "Nube umami", ingredients: ["Tequila", "Coco", "Miso", "Aire", "Coco"], tastingNotes: "umami, salino, herbal, cremoso.", description: null, price: "9" },
    { name: "Jardín prohibido", ingredients: ["Vodka", "Guayaba", "Flor de Sauco", "Jengibre"], tastingNotes: "ligero, frutal.", description: null, price: "10" },
    { name: "Rubí efervescente", ingredients: ["Mezcal", "Fresa", "Burbujas", "Picante", "Vermut"], tastingNotes: "ahumado, picante, ligero.", description: null, price: "9" },
    { name: "El secreto del laboratorio", ingredients: [], tastingNotes: "?", description: null, price: "?" },
  ] },
  { id: "clasicos", title: "Cócteles clásicos", items: [
    { name: "Mojito", ingredients: ["Ron", "Cordial", "Licor Hierbas"], tastingNotes: null, description: null, price: "9" },
    { name: "Negroni", ingredients: [], tastingNotes: null, description: "Las pruebas concluyen que se mantiene la fórmula.", price: "9" },
    { name: "Paloma", ingredients: ["Tequila", "Toronja", "Pimiento Rojo", "Solución Salina"], tastingNotes: null, description: null, price: "9" },
  ] },
];

export const menuPanelImage: ImageAsset = { src: "/assets/photography/menu/menu-panel.webp", width: 1080, height: 1920 };
