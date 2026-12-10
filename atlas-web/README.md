# Atlas Boutique

## Setup

```bash
npm install
npm run dev
```

Apri **http://localhost:3000**

## Build per produzione

```bash
npm run build
npm run preview
```

La cartella `dist/` è pronta per il deploy su Netlify, Vercel, ecc.

## Personalizzazione

### Numero WhatsApp
`src/data/index.js` riga 1:
```js
export const ATLAS_WHATSAPP = '39XXXXXXXXX';
```

### Prodotti
`src/data/index.js` → array `ATLAS_PRODUCTS`

### Lingua default
`src/App.jsx`:
```js
const [lang, setLang] = useState('fr'); // fr | ar | it | es | en
```

## Struttura

```
src/
├── main.jsx                   ← entry point
├── App.jsx                    ← routing principale
├── index.css                  ← design system + animazioni
├── data/
│   └── index.js               ← prodotti, i18n, carrello
└── components/
    ├── AtlasMotion.jsx         ← curtain, marquee, animazioni
    ├── AtlasShop.jsx           ← shop UI (cards, header, filtri)
    ├── AtlasCheckout.jsx       ← checkout + pagina successo
    └── AtlasScreens.jsx        ← dettaglio prodotto
```
