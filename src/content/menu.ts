export type MenuItem = { name: string; ingredients: string[]; description: string | null; price: string | null };
export type MenuSection = { id: string; title: string; items: MenuItem[] };

// Transcribed from the owner's printed carta (Instagram story); Daiquiri and Martini were unreadable and are omitted; tasting notes are not shown.
export const menuSections: MenuSection[] = [
  { id: "autor", title: "Cocktails de autor", items: [
    { name: "Seda y sal", ingredients: ["Gin", "Melón", "Alga", "Pepino", "Ajonjolí"], description: null, price: "9" },
    { name: "Jackson Pollock", ingredients: ["Tequila", "Vainilla", "Toronja", "ARTE"], description: null, price: "11" },
    { name: "Pensamiento intrusivo", ingredients: ["Vodka", "Lychee", "Albahaca", "Cítrico"], description: null, price: "9" },
    { name: "Piedmontese", ingredients: ["Rones", "Trufa", "Vermut", "Mezcal"], description: null, price: "11" },
    { name: "Gira oriental", ingredients: ["Jack Daniel's", "Ajonjolí", "Piña", "Avena", "Cerveza"], description: null, price: "9" },
    { name: "Fórmula", ingredients: ["Aperitivo Cocchi", "Piña", "Bombay Sapphire", "Especias"], description: null, price: "11" },
    { name: "Louvre", ingredients: ["Mezcal", "Tabaco", "Maracuyá"], description: null, price: "10" },
    { name: "Tiramisú", ingredients: ["Vodka", "Cold Brew", "Mascarpone"], description: null, price: "9" },
    { name: "Flor de Napa", ingredients: ["Bombay Sapphire", "Colapio de Napa", "Jazmín", "Tónica"], description: null, price: "10" },
    { name: "Cosecha", ingredients: ["Jack Daniel's", "Manzana", "Amaro Montenegro", "Cacao"], description: null, price: "10" },
    { name: "Nube umami", ingredients: ["Tequila", "Coco", "Miso", "Aire", "Coco"], description: null, price: "9" },
    { name: "Jardín prohibido", ingredients: ["Vodka", "Guayaba", "Flor de Sauco", "Jengibre"], description: null, price: "10" },
    { name: "Rubí efervescente", ingredients: ["Mezcal", "Fresa", "Burbujas", "Picante", "Vermut"], description: null, price: "9" },
    { name: "El secreto del laboratorio", ingredients: [], description: null, price: "?" },
  ] },
  { id: "clasicos", title: "Cócteles clásicos", items: [
    { name: "Mojito", ingredients: ["Ron", "Cordial", "Licor Hierbas"], description: null, price: "9" },
    { name: "Negroni", ingredients: [], description: "Las pruebas concluyen que se mantiene la fórmula.", price: "9" },
    { name: "Paloma", ingredients: ["Tequila", "Toronja", "Pimiento Rojo", "Solución Salina"], description: null, price: "9" },
  ] },
];

