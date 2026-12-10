export const ATLAS_WHATSAPP = '39XXXXXXXXX'; // ← cambia con il tuo numero

import { useState } from 'react';

// atlas-data.jsx — products, copy, cart state for the Atlas redesign
// Loaded as Babel script; exports to window for sibling scripts to consume.

export const ATLAS_PRODUCTS = [
  // — Beauté / Cosmetici
  {
    id: 'p1', cat: 'beauty', monogram: 'K', brand: 'BYPHASSE',
    name:    { fr: 'Spray Kératine liquide',  it: 'Spray Cheratina liquida',  en: 'Liquid Keratin Spray',  es: 'Spray Queratina líquida',  ar: 'بخاخ كيراتين' },
    desc:    { fr: 'Cheveux secs · sans rinçage · 250ml', it: 'Capelli secchi · senza risciacquo · 250ml', en: 'Dry hair · leave-in · 250ml', es: 'Cabello seco · sin enjuague · 250ml', ar: 'للشعر الجاف · بدون شطف · 250 مل' },
    price: 9.00, stock: 20,
  },
  {
    id: 'p2', cat: 'beauty', monogram: 'C', brand: 'NUXE',
    name:    { fr: 'Crème hydratante visage', it: 'Crema viso idratante', en: 'Face hydration cream', es: 'Crema hidratante facial', ar: 'كريم مرطب للوجه' },
    desc:    { fr: 'Hydratation 24h · tous types · 200ml', it: 'Idratazione 24h · tutti i tipi · 200ml', en: '24h hydration · all skin · 200ml', es: 'Hidratación 24h · todos · 200ml', ar: 'ترطيب 24 ساعة · 200 مل' },
    price: 7.00, stock: 15,
  },
  {
    id: 'p3', cat: 'beauty', monogram: 'S', brand: 'L\u2019ORÉAL',
    name:    { fr: 'Sérum éclat Vitamine C',  it: 'Siero illuminante Vitamina C',  en: 'Vitamin C glow serum', es: 'Sérum iluminador Vitamina C',  ar: 'سيروم فيتامين سي' },
    desc:    { fr: 'Anti-taches · concentré · 30ml', it: 'Anti-macchie · concentrato · 30ml', en: 'Dark spots · concentrate · 30ml', es: 'Antimanchas · concentrado · 30ml', ar: 'ضد البقع · مركّز · 30 مل' },
    price: 14.50, stock: 9,
  },

  // — Maison / Casa
  {
    id: 'p4', cat: 'home', monogram: 'B', brand: 'ACTION',
    name:    { fr: 'Bougie parfumée vanille', it: 'Candela profumata vaniglia', en: 'Vanilla scented candle', es: 'Vela perfumada de vainilla', ar: 'شمعة عطرية فانيلا' },
    desc:    { fr: 'Cire végétale · 180g · 40h', it: 'Cera vegetale · 180g · 40h', en: 'Plant wax · 180g · 40h', es: 'Cera vegetal · 180g · 40h', ar: 'شمع نباتي · 180غ · 40 ساعة' },
    price: 6.50, stock: 32,
  },
  {
    id: 'p5', cat: 'home', monogram: 'D', brand: 'PRIMARK HOME',
    name:    { fr: 'Drap de bain en coton',   it: 'Asciugamano in cotone',   en: 'Cotton bath towel',   es: 'Toalla de baño de algodón',  ar: 'منشفة حمام قطنية' },
    desc:    { fr: '100% coton · 70x140cm',   it: '100% cotone · 70x140cm', en: '100% cotton · 70x140cm', es: '100% algodón · 70x140cm', ar: '100٪ قطن · 70x140 سم' },
    price: 12.00, stock: 18,
  },
  {
    id: 'p6', cat: 'home', monogram: 'O', brand: 'MAISONS',
    name:    { fr: 'Diffuseur oud & ambre',   it: 'Diffusore oud & ambra',   en: 'Oud & amber diffuser',  es: 'Difusor oud y ámbar', ar: 'مرطّب عطري عود وعنبر' },
    desc:    { fr: 'Roseaux · base bois · 100ml', it: 'Bastoncini · base legno · 100ml', en: 'Reeds · wood base · 100ml', es: 'Varillas · base madera · 100ml', ar: 'أعواد · قاعدة خشب · 100 مل' },
    price: 18.00, stock: 6,
  },

  // — Mode / Abbigliamento
  {
    id: 'p7', cat: 'fashion', monogram: 'T', brand: 'PRIMARK',
    name:    { fr: 'T-shirt coton bio',   it: 'T-shirt cotone bio',   en: 'Organic cotton tee',     es: 'Camiseta algodón orgánico', ar: 'تيشيرت قطن عضوي' },
    desc:    { fr: 'Coupe droite · 4 coloris', it: 'Taglio dritto · 4 colori', en: 'Straight cut · 4 colors', es: 'Corte recto · 4 colores', ar: 'قصة مستقيمة · 4 ألوان' },
    price: 8.50, stock: 40,
  },
  {
    id: 'p8', cat: 'fashion', monogram: 'R', brand: 'PRIMARK',
    name:    { fr: 'Robe d\u2019été en lin', it: 'Abito estivo in lino', en: 'Linen summer dress', es: 'Vestido de lino', ar: 'فستان كتان صيفي' },
    desc:    { fr: 'Lin lavé · S — L', it: 'Lino lavato · S — L', en: 'Washed linen · S — L', es: 'Lino lavado · S — L', ar: 'كتان مغسول · S - L' },
    price: 19.00, stock: 12,
  },
  {
    id: 'p10', cat: 'fashion', monogram: 'P', brand: 'PRIMARK',
    name:    { fr: 'Pyjama coton imprimé', it: 'Pigiama cotone stampato', en: 'Printed cotton pyjamas', es: 'Pijama algodón estampado', ar: 'بيجامة قطن مطبوعة' },
    desc:    { fr: 'Coton doux · Tailles S — XL', it: 'Cotone morbido · S — XL', en: 'Soft cotton · S — XL', es: 'Algodón suave · S — XL', ar: 'قطن ناعم · مقاسات S - XL' },
    price: 16.00, stock: 12,
  },
  {
    id: 'p11', cat: 'beauty', monogram: 'A', brand: 'ACTION',
    name:    { fr: 'Masque argan & kératine', it: 'Maschera argan & cheratina', en: 'Argan & keratin mask', es: 'Mascarilla argán & keratina', ar: 'قناع الأرغان والكيراتين' },
    desc:    { fr: 'Nutrition intense · 300ml', it: 'Nutrimento intenso · 300ml', en: 'Intense nutrition · 300ml', es: 'Nutrición intensa · 300ml', ar: 'تغذية مكثفة · 300 مل' },
    price: 8.00, stock: 16,
  },
  {
    id: 'p9', cat: 'fashion', monogram: 'P', brand: 'C&A',
    name:    { fr: 'Pull tricot doux', it: 'Maglione morbido', en: 'Soft knit sweater', es: 'Jersey suave', ar: 'سترة صوف ناعمة' },
    desc:    { fr: 'Maille douce · col rond · S — XL', it: 'Maglia morbida · girocollo · S — XL', en: 'Soft knit · crew · S — XL', es: 'Punto suave · cuello redondo · S — XL', ar: 'تريكو ناعم · ياقة دائرية · S - XL' },
    price: 22.00, stock: 7,
  },
];

// ── i18n copy (UI-level strings, not translations of product fields) ───────
export const ATLAS_I18N = {
  fr: {
    tagline: 'D\u2019Europe au Maroc, chaque quinzaine',
    nextShip: 'Prochaines expéditions',
    days: 'j',
    next: 'Prochain',
    cycleLeft: 'Départ le',
    catAll: 'Tout', catBeauty: 'Beauté', catHome: 'Maison', catFashion: 'Mode',
    inStock: 'En stock', lowStock: 'Plus que', soldOut: 'Épuisé',
    addToCart: 'Ajouter', inCart: 'au panier',
    proceed: 'Voir le panier', cartEmpty: 'Panier vide',
    items: 'articles', item: 'article',
    total: 'Total', deliveryIncl: 'Livraison incluse',
    contact: 'WhatsApp',
    serviceTitle: 'Le service',
    s1Title: 'Livraison bimensuelle', s1Body: 'Deux départs par mois, le 5 et le 20. Chaque commande rejoint le prochain cycle.',
    s2Title: 'Vrais produits d\u2019Europe', s2Body: 'Sélection chez Action, Primark, NUXE — origine garantie, prix d\u2019origine.',
    s3Title: 'Cinq langues', s3Body: 'Français, italien, arabe, espagnol, anglais — pour parler à toute la famille.',
    s4Title: 'Paiement local', s4Body: 'CashPlus, Wafacash, virement, PayPal — vous choisissez.',
    selectLang: 'Langue',
  },
  it: {
    tagline: 'Dall\u2019Europa al Marocco, ogni quindici giorni',
    nextShip: 'Prossime spedizioni', days: 'g', next: 'Prossimo', cycleLeft: 'Partenza il',
    catAll: 'Tutto', catBeauty: 'Bellezza', catHome: 'Casa', catFashion: 'Moda',
    inStock: 'Disponibile', lowStock: 'Restano', soldOut: 'Esaurito',
    addToCart: 'Aggiungi', inCart: 'nel carrello',
    proceed: 'Vai al carrello', cartEmpty: 'Carrello vuoto',
    items: 'articoli', item: 'articolo',
    total: 'Totale', deliveryIncl: 'Spedizione inclusa',
    contact: 'WhatsApp',
    serviceTitle: 'Il servizio',
    s1Title: 'Spedizioni bimensili', s1Body: 'Due partenze al mese, il 5 e il 20. Ogni ordine entra nel ciclo successivo.',
    s2Title: 'Prodotti veri d\u2019Europa', s2Body: 'Selezione da Action, Primark, NUXE — origine garantita, prezzo d\u2019origine.',
    s3Title: 'Cinque lingue', s3Body: 'Francese, italiano, arabo, spagnolo, inglese — per tutta la famiglia.',
    s4Title: 'Pagamento locale', s4Body: 'CashPlus, Wafacash, bonifico, PayPal — scegli tu.',
    selectLang: 'Lingua',
  },
  en: {
    tagline: 'From Europe to Morocco, every two weeks',
    nextShip: 'Next shipments', days: 'd', next: 'Next', cycleLeft: 'Leaves on',
    catAll: 'All', catBeauty: 'Beauty', catHome: 'Home', catFashion: 'Fashion',
    inStock: 'In stock', lowStock: 'Only', soldOut: 'Sold out',
    addToCart: 'Add', inCart: 'in cart',
    proceed: 'View cart', cartEmpty: 'Cart empty',
    items: 'items', item: 'item',
    total: 'Total', deliveryIncl: 'Shipping included',
    contact: 'WhatsApp',
    serviceTitle: 'The service',
    s1Title: 'Twice-monthly shipping', s1Body: 'Two departures a month, on the 5th and 20th. Each order joins the next run.',
    s2Title: 'Real European goods', s2Body: 'Sourced at Action, Primark, NUXE — origin guaranteed, original prices.',
    s3Title: 'Five languages', s3Body: 'French, Italian, Arabic, Spanish, English — for the whole family.',
    s4Title: 'Local payment', s4Body: 'CashPlus, Wafacash, bank transfer, PayPal — your choice.',
    selectLang: 'Language',
  },
  es: {
    tagline: 'De Europa a Marruecos, cada quince días',
    nextShip: 'Próximos envíos', days: 'd', next: 'Próximo', cycleLeft: 'Sale el',
    catAll: 'Todo', catBeauty: 'Belleza', catHome: 'Hogar', catFashion: 'Moda',
    inStock: 'Disponible', lowStock: 'Quedan', soldOut: 'Agotado',
    addToCart: 'Añadir', inCart: 'en cesta',
    proceed: 'Ver cesta', cartEmpty: 'Cesta vacía',
    items: 'artículos', item: 'artículo',
    total: 'Total', deliveryIncl: 'Envío incluido',
    contact: 'WhatsApp',
    serviceTitle: 'El servicio',
    s1Title: 'Envíos bimensuales', s1Body: 'Dos salidas al mes, el 5 y el 20. Cada pedido entra en el ciclo siguiente.',
    s2Title: 'Productos reales de Europa', s2Body: 'Selección en Action, Primark, NUXE — origen garantizado.',
    s3Title: 'Cinco idiomas', s3Body: 'Francés, italiano, árabe, español, inglés — para toda la familia.',
    s4Title: 'Pago local', s4Body: 'CashPlus, Wafacash, transferencia, PayPal — tú eliges.',
    selectLang: 'Idioma',
  },
  ar: {
    tagline: 'من أوروبا إلى المغرب، كل أسبوعين',
    nextShip: 'الشحنات القادمة', days: 'ي', next: 'القادم', cycleLeft: 'تنطلق في',
    catAll: 'الكل', catBeauty: 'تجميل', catHome: 'منزل', catFashion: 'أزياء',
    inStock: 'متوفر', lowStock: 'تبقى', soldOut: 'نفذ',
    addToCart: 'أضف', inCart: 'في السلة',
    proceed: 'عرض السلة', cartEmpty: 'السلة فارغة',
    items: 'منتجات', item: 'منتج',
    total: 'المجموع', deliveryIncl: 'الشحن مشمول',
    contact: 'واتساب',
    serviceTitle: 'الخدمة',
    s1Title: 'شحنتان شهرياً', s1Body: 'انطلاقتان شهرياً، يوم 5 ويوم 20. كل طلب يلحق بالشحنة التالية.',
    s2Title: 'منتجات أوروبية أصلية', s2Body: 'من Action و Primark و NUXE — أصل مضمون وسعر المصدر.',
    s3Title: 'خمس لغات', s3Body: 'الفرنسية والإيطالية والعربية والإسبانية والإنجليزية — لكل العائلة.',
    s4Title: 'دفع محلي', s4Body: 'CashPlus، Wafacash، تحويل، PayPal — اختر ما يناسبك.',
    selectLang: 'اللغة',
  },
};

// ── Shipping cycles — 5th and 20th of each month ───────────────────────────
export function nextCycles(now = new Date()) {
  const d = now.getDate(), m = now.getMonth(), y = now.getFullYear();
  const cycles = d < 4
    ? [new Date(y, m, 5), new Date(y, m, 20)]
    : d < 19
      ? [new Date(y, m, 20), new Date(y, m + 1, 5)]
      : [new Date(y, m + 1, 5), new Date(y, m + 1, 20)];
  return cycles.map(dt => ({
    date: dt,
    days: Math.max(0, Math.ceil((dt.getTime() - now.getTime()) / 86400000)),
  }));
}

const LOCALE_MAP = { fr:'fr-FR', it:'it-IT', en:'en-GB', es:'es-ES', ar:'ar-MA' };
export function formatCycleDate(date, lang) {
  return date.toLocaleDateString(LOCALE_MAP[lang] || 'fr-FR', {
    day: 'numeric', month: 'long',
  });
}


// ── Cart hook ───────────────────────────────────────────────────────────────
export function useAtlasCart() {
  const [items, setItems] = useState([]);
  const add = (prod) => setItems(prev => {
    const ex = prev.find(i => i.id === prod.id);
    if (ex) return prev.map(i => i.id === prod.id ? { ...i, qty: i.qty + 1 } : i);
    return [...prev, { id: prod.id, price: prod.price, qty: 1 }];
  });
  const setQty = (id, qty) => setItems(prev => qty <= 0
    ? prev.filter(i => i.id !== id)
    : prev.map(i => i.id === id ? { ...i, qty } : i));
  const clear = () => setItems([]);
  const count = () => items.reduce((s,i) => s + i.qty, 0);
  const total = () => items.reduce((s,i) => s + i.qty * i.price, 0);
  return { items, add, setQty, clear, count, total };
}

