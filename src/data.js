// Démonstration non officielle. Prix indicatifs, à confirmer avec l'établissement.
export const BUSINESS = {
  "slug": "le-vintage-food-truck-saint-sever",
  "storageKey": "le-vintage-food-truck-saint-sever_cart_v1",
  "name": "Le Vintage Food Truck",
  "shortName": "Le Vintage Food Truck",
  "neighborhood": "Saint-Sever, France",
  "tagline": "Burgers artisanaux servis avec frites à Saint-Sever.",
  "heroImage": "/images/hero-loja.webp",
  "heroAlt": "Le Vintage Food Truck",
  "address": "Saint-Sever",
  "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Le%20Vintage%20Food%20Truck%20Saint-Sever",
  "hoursText": "Horaires à confirmer",
  "openLabel": "Démo",
  "closedLabel": "Démo",
  "ratingLabel": "Voir sur Google Maps",
  "whatsapp": "5511977044976",
  "orderTypes": [
    {
      "id": "retirada",
      "label": "À emporter"
    },
    {
      "id": "mesa",
      "label": "Sur place"
    }
  ],
  "payments": [
    "Carte bancaire",
    "Espèces"
  ],
  "paymentSummary": "Carte bancaire et espèces (à confirmer)",
  "highlights": [
    "Pain du boulanger",
    "Burgers servis avec frites",
    "Commande directe sur WhatsApp"
  ],
  "upgradeOffer": null,
  "primaryCta": {
    "categoryId": "burgers",
    "label": "Les classiques"
  },
  "secondaryCta": {
    "categoryId": "speciaux",
    "label": "Les gourmands"
  },
  "searchPlaceholder": "Chercher dans la carte...",
  "footerSubtext": "Proposition de carte en ligne, pas encore activée.",
  "tutorialSteps": [
    {
      "id": "0",
      "iconName": "smartphone",
      "badge": "1 · Un seul lien",
      "title": "La carte s’ouvre sur le téléphone",
      "desc": "Aucune application : le client ouvre le lien ou scanne le QR code et voit photos et prix.",
      "tip": "Fonctionne depuis Google Maps, Instagram et WhatsApp."
    },
    {
      "id": "1",
      "iconName": "trending",
      "badge": "2 · Suggestions",
      "title": "Une boisson proposée avant l’envoi",
      "desc": "En relisant sa commande, le client ajoute une boisson d’un geste.",
      "tip": "Moins d’allers-retours."
    },
    {
      "id": "2",
      "iconName": "message",
      "badge": "3 · Commande sur WhatsApp",
      "title": "Tout arrive bien organisé",
      "desc": "Articles, quantités, retrait et paiement dans un seul message."
    },
    {
      "id": "3",
      "iconName": "zap",
      "badge": "4 · Sans commission",
      "title": "Les commandes sont à vous",
      "desc": "Le Vintage Food Truck reçoit les commandes en direct, sans commission.",
      "tip": "Essayez de composer une commande."
    }
  ]
}

export const CATEGORIES = [
  {
    "id": "burgers",
    "name": "Les classiques",
    "subtitle": "Avec frites"
  },
  {
    "id": "speciaux",
    "name": "Les gourmands",
    "subtitle": "Avec frites"
  },
  {
    "id": "boissons",
    "name": "Boissons",
    "subtitle": "Pour accompagner"
  }
]

export const FEATURED_IDS = [
  "vintage",
  "duo",
  "chevre-miel",
  "cheddar"
]
export const CROSS_SELL_DRINK_IDS = [
  "cola",
  "eau"
]

export const ITEMS = [
  {
    "id": "cheddar",
    "category": "burgers",
    "name": "Cheddar",
    "price": 11.0,
    "image": "/images/cheddar.webp",
    "desc": "Bœuf, cheddar, tomate, oignon, salade. Avec frites.",
    "options": []
  },
  {
    "id": "auvergnat",
    "category": "burgers",
    "name": "L’Auvergnat",
    "price": 11.0,
    "image": "/images/auvergnat.webp",
    "desc": "Bœuf, bleu d’Auvergne, crudités. Avec frites.",
    "options": []
  },
  {
    "id": "chevre-miel",
    "category": "burgers",
    "name": "Le Chèvre Miel",
    "price": 11.0,
    "image": "/images/chevre-miel.webp",
    "desc": "Bœuf, chèvre, miel, crudités. Avec frites.",
    "options": []
  },
  {
    "id": "duo",
    "category": "speciaux",
    "name": "Le Duo",
    "price": 11.5,
    "image": "/images/duo.webp",
    "desc": "Emmental, cheddar et bacon. Avec frites.",
    "options": []
  },
  {
    "id": "vintage",
    "category": "speciaux",
    "name": "Le Vintage",
    "price": 12.0,
    "image": "/images/vintage.webp",
    "desc": "Poitrine grillée, œuf et cheddar. Avec frites.",
    "options": [],
    "tag": "La signature"
  },
  {
    "id": "cola",
    "category": "boissons",
    "name": "Soda cola",
    "price": 2.0,
    "image": "/images/cola.webp",
    "desc": "Bien frais.",
    "options": []
  },
  {
    "id": "eau",
    "category": "boissons",
    "name": "Eau",
    "price": 1.2,
    "image": "/images/eau.webp",
    "desc": "Bouteille fraîche.",
    "options": []
  }
]

const eur = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' })
export function formatEUR(v) {
  return eur.format(v)
}

export function isOpenNow() {
  return true
}
