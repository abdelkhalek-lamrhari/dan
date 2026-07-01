export type Category = 'fleurs' | 'resine' | 'vapes' | 'huiles' | 'infusions';

export interface Product {
  id: string;
  name: string;
  category: Category;
  image: string;
  price: number;
  unit?: string; // e.g. "/g"
  cbd?: string; // taux
  desc: string;
  badge?: string;
}

export const CATEGORIES: { key: Category; label: string; emoji: string; tagline: string }[] = [
  { key: 'fleurs', label: 'Fleurs CBD', emoji: '🌿', tagline: 'Têtes indoor & greenhouse' },
  { key: 'resine', label: 'Résine & Hash', emoji: '🟤', tagline: 'Pollens et charas pressés' },
  { key: 'vapes', label: 'Vapes CBD', emoji: '💨', tagline: 'Cartouches full spectrum' },
  { key: 'huiles', label: 'Huiles CBD', emoji: '💧', tagline: 'Full & large spectre' },
  { key: 'infusions', label: 'Infusions', emoji: '🍵', tagline: 'Détente & bien-être' },
];

export const PRODUCTS: Product[] = [
  // ---- Fleurs ----
  { id: 'amnesia', name: 'Amnesia', category: 'fleurs', image: '/products/fleur-amnesia.png', price: 8.9, unit: '/g', cbd: 'CBD 18%', desc: "Fleur indoor, arômes terreux et citronnés, effet relaxant.", badge: 'Indoor' },
  { id: 'lemon-haze', name: 'Lemon Haze', category: 'fleurs', image: '/products/fleur-green.png', price: 7.9, unit: '/g', cbd: 'CBD 15%', desc: "Notes d'agrumes fraîches, tête dense et résineuse." },
  { id: 'gorilla', name: 'Gorilla Glue', category: 'fleurs', image: '/products/fleur-premium.png', price: 9.9, unit: '/g', cbd: 'CBD 20%', desc: "Buds premium, puissants et collants. Édition limitée.", badge: 'Premium' },
  { id: 'small-buds', name: 'Small Buds Mix', category: 'fleurs', image: '/products/fleur-mix.png', price: 4.9, unit: '/g', cbd: 'CBD 14%', desc: "Petites têtes, le meilleur rapport qualité/prix.", badge: 'Promo' },
  // ---- Résine / Hash ----
  { id: 'nepal', name: 'Nepal Temple Ball', category: 'resine', image: '/products/hash-nepal.png', price: 9.9, unit: '/g', cbd: 'CBD 22%', desc: "Charas pressé à la main, doux et épicé.", badge: 'Best-seller' },
  { id: 'afghan', name: 'Afghan Blond', category: 'resine', image: '/products/hash-afghan.png', price: 8.5, unit: '/g', cbd: 'CBD 18%', desc: "Hash blond, texture souple et arômes chaleureux." },
  { id: 'charas', name: 'Charas', category: 'resine', image: '/products/hash-charas.png', price: 8.9, unit: '/g', cbd: 'CBD 20%', desc: "Cubes pressés, arômes intenses et longue tenue." },
  { id: 'maroc', name: 'Maroc Premium', category: 'resine', image: '/products/hash-maroc.png', price: 7.9, unit: '/g', cbd: 'CBD 16%', desc: "Le classique marocain, équilibré et accessible." },
  // ---- Vapes ----
  { id: 'berry-gelato', name: 'Berry Gelato Vape', category: 'vapes', image: '/products/vape-berry-gelato.png', price: 19.9, cbd: '43% CBD · 11% CBG', desc: "Cartouche fruitée, full spectrum. Saveur gourmande." },
  { id: 'capone-kush', name: 'Capone Kush Vape', category: 'vapes', image: '/products/vape-capone-kush.png', price: 19.9, cbd: '55% CBD · 12% CBG', desc: "La plus puissante de la gamme, notes boisées.", badge: 'Fort' },
  { id: 'jack-herer', name: 'Jack Herer Vape', category: 'vapes', image: '/products/vape-jack-herer.png', price: 19.9, cbd: '43% CBD · 11% CBG', desc: "Profil herbacé et frais, un classique intemporel." },
  { id: 'dosidos', name: 'Do Si Dos Vape', category: 'vapes', image: '/products/vape-dosidos.png', price: 19.9, cbd: '42% CBD', desc: "Détente profonde, notes sucrées et terreuses." },
  // ---- Huiles ----
  { id: 'huile-capone', name: 'Huile de Capone', category: 'huiles', image: '/products/huile-capone.jpg', price: 39.9, cbd: 'CBG 5% · CBD 2.5%', desc: "Huile Full Spectrum à la CBG, pressée premium.", badge: 'Full Spectrum' },
  { id: 'huile-spectro', name: 'Huile Spectro 3%', category: 'huiles', image: '/products/huile-spectro.png', price: 24.9, cbd: 'Large spectre 3%', desc: "Huile large spectre, format 10 ml, goût doux." },
  // ---- Infusions ----
  { id: 'infusion-detente', name: 'Infusion Détente', category: 'infusions', image: '/products/infusion-detente.png', price: 6.9, unit: '/20g', cbd: 'CBD', desc: "Mélange de plantes et chanvre CBD pour la soirée." },
];
