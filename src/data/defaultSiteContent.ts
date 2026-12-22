import type { AdminCredentials, SiteContent, UniversePalette } from "../types/cms";

export const AVAILABLE_ASSETS = [
  { label: "Cosmetic", path: "/assets/cosmetic.webp" },
  { label: "Market", path: "/assets/market.webp" },
  { label: "Cellar", path: "/assets/cellar.webp" },
  { label: "Smoke", path: "/assets/smoke.webp" },
  { label: "Style", path: "/assets/style.webp" },
  { label: "Juice", path: "/assets/juice.webp" },
  { label: "Store", path: "/assets/store.webp" },
  { label: "Spices", path: "/assets/spices.webp" },
  { label: "Yolanda Mark", path: "/assets/yolanda-mark.png" },
  { label: "Yolanda Logo", path: "/assets/yolanda-logo.jpg" },
  { label: "Yolanda Still Life", path: "/assets/yolanda-still-life.webp" },
];

export const PALETTE_OPTIONS: { value: UniversePalette; label: string; color: string }[] = [
  { value: "rose", label: "Rose poudré", color: "#d58191" },
  { value: "green", label: "Vert marché", color: "#677e5d" },
  { value: "amber", label: "Ambre cave", color: "#9b6239" },
  { value: "smoke", label: "Fumé charbon", color: "#5f5953" },
  { value: "ink", label: "Encre nuit", color: "#303543" },
  { value: "juice", label: "Rouge bissap", color: "#bd4d5e" },
  { value: "blue", label: "Bleu store", color: "#708c9a" },
  { value: "spice", label: "Terre épices", color: "#bc653b" },
];

export const DEFAULT_ADMIN_CREDENTIALS: AdminCredentials = {
  email: "admin@yolandandmore.com",
  password: "Yolanda2026!",
};

export const defaultSiteContent: SiteContent = {
  brand: {
    name: "Yolanda",
    headerName: "Yolanda.",
    slogan: {
      fr: "Achetez · Aimez · Vivez",
      en: "Shop · Love · Live",
    },
    headerLogo: "/assets/yolanda-mark.png",
    footerLogo: "/assets/yolanda-mark.png",
    contactLogoFr: "/assets/yolanda-logo.jpg",
    contactLogoEn: "/assets/yolanda-mark.png",
    copyright: "Yolanda & More",
    locationShort: {
      fr: "Douala · Cameroun",
      en: "Douala · Cameroon",
    },
    siteTitle: {
      fr: "Yolanda — Achetez, Aimez, Vivez",
      en: "Yolanda — Shop, Love, Live",
    },
  },
  contact: {
    phone: "+237 696 899 463",
    email: "contact@yolandandmore.com",
    whatsappNumber: "237696899463",
    whatsappUrl: "https://wa.me/237696899463",
    address: {
      fr: "Douala, Cameroun",
      en: "Douala, Cameroon",
    },
    socialHandle: "@yolandandmore",
    socials: [
      { id: "instagram", label: "Instagram", url: "https://instagram.com/yolandandmore" },
      { id: "tiktok", label: "TikTok", url: "https://tiktok.com/@yolandandmore" },
      { id: "facebook", label: "Facebook", url: "https://facebook.com/yolandandmore" },
    ],
    floatingWhatsappEnabled: true,
    floatingWhatsappLabel: {
      fr: "Écrire à Yolanda sur WhatsApp",
      en: "Message Yolanda on WhatsApp",
    },
  },
  navigation: {
    home: { fr: "Accueil", en: "Home" },
    collections: { fr: "Univers", en: "Collections" },
    partner: { fr: "Espace partenaire", en: "Partner hub" },
    contact: { fr: "Contact", en: "Contact" },
    orderButton: { fr: "Commander", en: "Order" },
    megaMenuTitle: { fr: "Explorer nos mondes", en: "Explore our collections" },
  },
  home: {
    hero: {
      kicker: { fr: "Maison unique · Douala", en: "A house unlike any other · Douala" },
      eyebrow: { fr: "Achetez · Aimez · Vivez", en: "Shop · Love · Live" },
      title: "Yolanda",
      indexLabel: { fr: "08 univers · une maison", en: "08 collections · one house" },
      scrollLabel: { fr: "Découvrir", en: "Explore" },
      slideIntervalMs: 5000,
    },
    intro: {
      label: { fr: "Notre histoire", en: "Our story" },
      eyebrow: { fr: "Née au Cameroun, ouverte sur le monde", en: "Born in Cameroon, open to the world" },
      titleStart: { fr: "Un voyage sensoriel vers les", en: "A sensory journey through the world's" },
      titleEmphasis: { fr: "saveurs", en: "flavors" },
      titleEnd: { fr: ", les parfums et les couleurs du monde.", en: ", scents and colors." },
      monogram: "Y",
      asideText: {
        fr: "Yolanda réunit des produits choisis, des savoir-faire authentiques et des expériences à vivre. Une maison, plusieurs façons d'aimer.",
        en: "Yolanda brings together carefully chosen products, authentic craftsmanship and experiences to savor. One house, many things to love.",
      },
    },
    valuesSection: {
      label: { fr: "Nos valeurs", en: "Our values" },
      titleLine1: { fr: "Ce qui nous définit,", en: "What defines us," },
      titleLine2: { fr: "ce qui nous guide.", en: "what guides us." },
      description: {
        fr: "De Douala au reste du monde, nous choisissons le vrai, le beau et le bon.",
        en: "From Douala to the rest of the world, we choose what is genuine, beautiful and good.",
      },
      items: [
        { fr: "Origine", en: "Origin" },
        { fr: "Terroir", en: "Sense of place" },
        { fr: "Authenticité", en: "Authenticity" },
        { fr: "Voyage", en: "Discovery" },
        { fr: "Racines", en: "Roots" },
      ],
    },
    universesSection: {
      label: { fr: "Nos univers", en: "Our collections" },
      titleLine1: { fr: "Huit mondes.", en: "Eight worlds." },
      titleEmphasis: { fr: "Mille sensations.", en: "A thousand sensations." },
      description: {
        fr: "Chaque univers possède son rythme, sa matière et sa manière de vous surprendre.",
        en: "Each collection has its own rhythm, textures and way of surprising you.",
      },
    },
    whySection: {
      label: { fr: "Pourquoi Yolanda ?", en: "Why Yolanda?" },
      titleLine1: { fr: "Parce que choisir", en: "Because choosing" },
      titleLine2: { fr: "peut être un", en: "can be a" },
      titleEmphasis: { fr: "voyage.", en: "journey." },
      items: [
        {
          id: "why-1",
          number: "01",
          title: { fr: "Une sélection sincère", en: "A thoughtful selection" },
          text: {
            fr: "Chaque produit est choisi pour sa qualité, son origine et l'émotion qu'il crée.",
            en: "We choose each product for its quality, where it comes from and how it makes you feel.",
          },
        },
        {
          id: "why-2",
          number: "02",
          title: { fr: "Le local en mouvement", en: "Local talent, fresh ideas" },
          text: {
            fr: "Nous valorisons les producteurs et savoir-faire camerounais avec un regard contemporain.",
            en: "We champion Cameroonian producers and craftsmanship with a contemporary eye.",
          },
        },
        {
          id: "why-3",
          number: "03",
          title: { fr: "À votre mesure", en: "Made for you" },
          text: {
            fr: "Du cadeau singulier à la commande professionnelle, nous composons selon vos envies.",
            en: "From one-of-a-kind gifts to business orders, we tailor our selection to you.",
          },
        },
      ],
    },
    bespokeSection: {
      monogram: "Y",
      eyebrow: { fr: "Commande personnalisée ou en gros ?", en: "Custom or bulk order?" },
      titleLine1: { fr: "Faisons quelque chose", en: "Let's make something" },
      titleEmphasis: { fr: "d'unique, ensemble.", en: "unique, together." },
      ctaLabel: { fr: "Parler de vos envies", en: "Tell us what you have in mind" },
    },
    faqSection: {
      eyebrow: "FAQ",
      title: { fr: "Vos questions", en: "Your questions" },
      description: {
        fr: "Quantités, délais, retraits et commandes sur mesure : les réponses avant de vous lancer.",
        en: "Quantities, preparation times, pickup and custom orders: what to know before you order.",
      },
      contactLink: { fr: "Nous contacter", en: "Contact us" },
      items: [
        {
          id: "faq-1",
          question: { fr: "Comment passer commande ?", en: "How do I place an order?" },
          answer: {
            fr: "Choisissez votre univers, puis ouvrez une fiche produit ou contactez-nous sur WhatsApp. Nous confirmons la disponibilité et le tarif avant de valider la commande.",
            en: "Choose a collection, then open a product page or get in touch on WhatsApp. We confirm availability and price before you finalize your order.",
          },
        },
        {
          id: "faq-2",
          question: { fr: "Quelles sont les quantités minimales ?", en: "What are the minimum quantities?" },
          answer: {
            fr: "Chez Market, vous pouvez commander à partir de 500 g par produit. Chez Juice, la commande minimale est d’un litre.",
            en: "At Market, you can order from 500 g per product. At Juice, the minimum order is one liter.",
          },
        },
        {
          id: "faq-3",
          question: { fr: "Quel est le délai pour une commande Smoke ?", en: "How long does a Smoke order take?" },
          answer: {
            fr: "Comptez 24 à 48 heures de préparation pour les viandes et poissons fumés sur commande.",
            en: "Allow 24 to 48 hours to prepare meat and fish smoked to order.",
          },
        },
        {
          id: "faq-4",
          question: {
            fr: "Puis-je demander un coffret ou une commande en gros ?",
            en: "Can I request a gift set or a bulk order?",
          },
          answer: {
            fr: "Oui, écrivez-nous sur WhatsApp pour préciser vos envies, les quantités et l’occasion. Nous pourrons vous proposer une sélection adaptée.",
            en: "Yes. Tell us about the occasion, your preferences and quantities on WhatsApp, and we can suggest a suitable selection.",
          },
        },
        {
          id: "faq-5",
          question: { fr: "Puis-je retirer ma commande à Douala ?", en: "Can I pick up my order in Douala?" },
          answer: {
            fr: "Pour Market, vous pouvez choisir entre la livraison et le retrait à Douala. Confirmez les modalités et le créneau avec nous sur WhatsApp.",
            en: "Market orders can be delivered or picked up in Douala. Confirm the arrangements and time with us on WhatsApp.",
          },
        },
        {
          id: "faq-6",
          question: {
            fr: "Les produits Market sont-ils disponibles toute l’année ?",
            en: "Are Market products available year-round?",
          },
          answer: {
            fr: "La sélection évolue selon les saisons et les arrivages. Écrivez-nous avant de commander pour vérifier les produits disponibles.",
            en: "The selection changes with the seasons and deliveries. Message us before ordering to check availability.",
          },
        },
        {
          id: "faq-7",
          question: { fr: "Puis-je créer mon propre mélange de jus ?", en: "Can I create my own juice blend?" },
          answer: {
            fr: "Oui. Indiquez-nous les saveurs que vous souhaitez associer et la quantité. Nous vous confirmerons les ingrédients disponibles.",
            en: "Yes. Tell us which flavors you would like to combine and how much you need. We will confirm which ingredients are available.",
          },
        },
        {
          id: "faq-8",
          question: {
            fr: "Comment connaître le prix d’une commande Smoke ?",
            en: "How is the price of a Smoke order calculated?",
          },
          answer: {
            fr: "Le tarif dépend de la viande ou du poisson et du poids souhaité. Indiquez-nous ces deux éléments sur WhatsApp pour recevoir le montant avant de valider.",
            en: "It depends on the meat or fish and the weight you want. Send us both details on WhatsApp for a price before confirming.",
          },
        },
      ],
    },
    testimonialsSection: {
      disclaimer: {
        fr: "Témoignages et noms fictifs, en attendant les avis de nos clients.",
        en: "Sample testimonials and fictional names, pending reviews from our customers.",
      },
      items: [
        {
          id: "test-1",
          author: "Aline M.",
          universeId: "cosmetic",
          quote: {
            fr: "Le baume au karité s’est glissé dans ma routine du soir. J’aime sa texture généreuse.",
            en: "The shea balm has become part of my evening routine. I love how rich it feels.",
          },
        },
        {
          id: "test-2",
          author: "Patrick N.",
          universeId: "market",
          quote: {
            fr: "J’ai pu choisir mon ndolé et mon okok au poids, juste ce qu’il fallait pour le repas.",
            en: "I could order ndolé and okok by weight, just enough for the meal.",
          },
        },
        {
          id: "test-3",
          author: "Clarisse B.",
          universeId: "cellar",
          quote: {
            fr: "Le coffret de dégustation était exactement ce que je cherchais pour offrir.",
            en: "The tasting set was exactly what I was looking for as a gift.",
          },
        },
        {
          id: "test-4",
          author: "Samuel T.",
          universeId: "smoke",
          quote: {
            fr: "Le maquereau fumé avait le goût du bois, sans masquer celui du poisson.",
            en: "The mackerel had a lovely wood-smoked flavor without overpowering the fish.",
          },
        },
        {
          id: "test-5",
          author: "Nadège E.",
          universeId: "style",
          quote: {
            fr: "L’étole donne du caractère à une tenue toute simple.",
            en: "The stole adds character to even the simplest outfit.",
          },
        },
        {
          id: "test-6",
          author: "Joël F.",
          universeId: "juice",
          quote: {
            fr: "Le jus gingembre-ananas est frais et bien relevé. C’est mon mélange préféré.",
            en: "The ginger-pineapple juice is fresh and has a real kick. It’s my favorite blend.",
          },
        },
        {
          id: "test-7",
          author: "Mireille K.",
          universeId: "store",
          quote: {
            fr: "J’ai trouvé un cadeau utile et soigné avec le duo de tasses.",
            en: "The pair of cups made a thoughtful, useful gift.",
          },
        },
        {
          id: "test-8",
          author: "Éric D.",
          universeId: "spices",
          quote: {
            fr: "Une pincée de poivre de Penja suffit pour relever ma sauce.",
            en: "A pinch of Penja pepper is all it takes to bring my sauce to life.",
          },
        },
      ],
    },
  },
  universePage: {
    backLabel: { fr: "← Tous les univers", en: "← All collections" },
    scrollLabel: { fr: "Explorez", en: "Explore" },
    experiencePrefix: { fr: "L'expérience", en: "The experience" },
    selectionLabel: { fr: "La sélection", en: "The selection" },
    selectionTitle: { fr: "Choisis pour vous.", en: "Chosen for you." },
    selectionSubtitle: {
      fr: "Disponibilités et commandes confirmées via WhatsApp.",
      en: "Availability and orders are confirmed on WhatsApp.",
    },
    ctaEyebrow: { fr: "Une envie particulière ?", en: "Looking for something specific?" },
    ctaTitleLine1: { fr: "Créons votre commande", en: "Let's create an order" },
    ctaTitleEmphasis: { fr: "sur mesure.", en: "tailored to you." },
    ctaButton: { fr: "Écrire sur WhatsApp", en: "Message us on WhatsApp" },
    modalSelectionLabel: { fr: "Sélection", en: "Selection" },
    modalDefaultDescription: {
      fr: "Une pièce choisie pour sa qualité et son caractère. Contactez-nous pour confirmer la disponibilité, personnaliser la quantité ou composer un coffret.",
      en: "Chosen for its quality and character. Contact us to confirm availability, customize the quantity or put together a gift set.",
    },
    modalOrderButton: { fr: "Commander sur WhatsApp", en: "Order on WhatsApp" },
  },
  partnerPage: {
    eyebrow: { fr: "Espace partenaire", en: "Partner hub" },
    title: { fr: "Collaborons avec Yolanda.", en: "Partner with Yolanda." },
    description: {
      fr: "Vous êtes producteur, artisan, créateur ou marque ? Choisissez l’univers qui vous ressemble et dites-nous ce que nous pourrions créer ensemble.",
      en: "Are you a producer, artisan, designer or brand? Choose the collection that fits your work and tell us what we could create together.",
    },
    benefitsTitle: { fr: "Les avantages du partenariat", en: "Why partner with us?" },
    benefits: [
      {
        id: "ben-1",
        title: { fr: "Faites découvrir votre savoir-faire", en: "Showcase your craft" },
        text: {
          fr: "Présentez votre activité dans l’univers Yolanda qui lui correspond.",
          en: "Introduce your work in the Yolanda collection that fits it best.",
        },
      },
      {
        id: "ben-2",
        title: { fr: "Touchez un nouveau public", en: "Reach a new audience" },
        text: {
          fr: "Faites connaître vos produits à un public curieux des créations et des savoir-faire locaux.",
          en: "Introduce your products to people interested in local creations and craftsmanship.",
        },
      },
      {
        id: "ben-3",
        title: { fr: "Imaginez des offres ensemble", en: "Create offers together" },
        text: {
          fr: "Proposez une sélection, un coffret ou un projet commun adapté à votre activité.",
          en: "Pitch a curated selection, a gift set or a joint project that suits your business.",
        },
      },
    ],
    formTitle: { fr: "Votre proposition", en: "Your proposal" },
    formRequiredNote: {
      fr: "Les champs signalés par * sont obligatoires.",
      en: "Fields marked with * are required.",
    },
    formWhatsappNote: {
      fr: "Le site n’enregistre pas vos réponses. WhatsApp s’ouvre avec votre message prérempli : relisez-le, puis envoyez-le depuis WhatsApp.",
      en: "The site does not store your answers. WhatsApp opens with a prefilled message for you to review and send.",
    },
    formSubmitLabel: { fr: "Continuer sur WhatsApp", en: "Continue on WhatsApp" },
  },
  contactPage: {
    label: "Contact",
    titleLine1: { fr: "Parlons de vos", en: "Let's talk" },
    titleEmphasis: { fr: "envies.", en: "ideas." },
    description: {
      fr: "Une commande, une collaboration ou simplement une question ? Notre équipe vous répond avec plaisir.",
      en: "An order, a partnership or just a question? Our team will be happy to hear from you.",
    },
  },
  universes: [
    {
      id: "cosmetic",
      name: "Cosmetic",
      number: "01",
      eyebrow: { fr: "Rituels de beauté", en: "Beauty rituals" },
      title: { fr: "La beauté, puisée à la source.", en: "Beauty, straight from the source." },
      description: {
        fr: "Des soins inspirés par les rituels africains, formulés autour d'ingrédients bruts, généreux et sensoriels.",
        en: "Skincare inspired by African beauty rituals, made with raw, rich ingredients that delight the senses.",
      },
      note: {
        fr: "Soins sur mesure et coffrets disponibles sur commande.",
        en: "Personalized skincare and gift sets are available to order.",
      },
      cta: { fr: "Découvrir les rituels", en: "Discover the rituals" },
      palette: "rose",
      visual: "C",
      image: "/assets/cosmetic.webp",
      slideCaption: {
        fr: ["Du karité aux huiles botaniques,", "des soins inspirés des rituels africains."],
        en: ["From shea butter to botanical oils,", "skincare rooted in African rituals."],
      },
      categories: [
        { id: "cos-cat-1", name: { fr: "Soins", en: "Skincare" }, productIds: ["cos-1", "cos-2", "cos-4", "cos-5", "cos-6"] },
        { id: "cos-cat-2", name: { fr: "Coffrets", en: "Gift sets" }, productIds: ["cos-3"] },
      ],
      products: [
        { id: "cos-1", name: { fr: "Baume de Karité", en: "Shea Balm" }, meta: { fr: "Nutrition intense · 150 ml", en: "Deep nourishment · 150 ml" }, price: { fr: "Sur demande", en: "On request" } },
        { id: "cos-2", name: { fr: "Huile Précieuse", en: "Precious Oil" }, meta: { fr: "Corps & cheveux · 100 ml", en: "Body & hair · 100 ml" }, price: { fr: "18 500 FCFA", en: "18 500 XAF" } },
        { id: "cos-3", name: { fr: "Rituel Éclat", en: "Radiance Ritual" }, meta: { fr: "Coffret de 3 soins", en: "Three-piece skincare set" }, price: { fr: "32 000 FCFA", en: "32 000 XAF" } },
        { id: "cos-4", name: { fr: "Savon Noir", en: "Black Soap" }, meta: { fr: "Purifiant · 200 g", en: "Purifying · 200 g" }, price: { fr: "8 500 FCFA", en: "8 500 XAF" } },
        { id: "cos-5", name: { fr: "Gommage Café", en: "Coffee Scrub" }, meta: { fr: "Corps · 250 g", en: "Body · 250 g" }, price: { fr: "12 000 FCFA", en: "12 000 XAF" } },
        { id: "cos-6", name: { fr: "Brume Botanique", en: "Botanical Mist" }, meta: { fr: "Visage · 100 ml", en: "Face · 100 ml" }, price: { fr: "10 500 FCFA", en: "10 500 XAF" } },
      ],
      orderProcess: {
        enabled: false,
        label: { fr: "Comment commander", en: "How to order" },
        title: { fr: "Commande simple.", en: "Simple ordering." },
        description: { fr: "", en: "" },
        ctaLabel: { fr: "Commander maintenant", en: "Order now" },
        steps: [],
      },
    },
    {
      id: "market",
      name: "Market",
      number: "02",
      eyebrow: { fr: "Du champ à votre table", en: "From farm to table" },
      title: { fr: "La fraîcheur du marché.", en: "Market-fresh produce." },
      description: {
        fr: "Ndolé, gombo, piment, plantain, macabo — les essentiels de la cuisine africaine, sélectionnés directement auprès de producteurs locaux.",
        en: "Ndolé, okra, chili, plantain and macabo: essentials of African cooking, selected directly from local growers.",
      },
      note: {
        fr: "Produits 100% naturels · Commandes à partir de 500 g · Disponibilité selon la saison.",
        en: "100% natural produce · Orders from 500 g · Seasonal availability.",
      },
      cta: { fr: "Voir l'étal du jour", en: "See what's in season" },
      palette: "green",
      visual: "M",
      image: "/assets/market.webp",
      slideCaption: {
        fr: ["Ndolé, gombo et légumes de saison,", "choisis auprès de producteurs locaux."],
        en: ["Ndolé, okra and seasonal greens,", "handpicked from local growers."],
      },
      categories: [
        { id: "mar-cat-1", name: { fr: "Feuilles & aromates", en: "Leaves & herbs" }, productIds: ["mar-1", "mar-4", "mar-5", "mar-9"] },
        { id: "mar-cat-2", name: { fr: "Légumes & plantains", en: "Vegetables & plantains" }, productIds: ["mar-2", "mar-6", "mar-7", "mar-8"] },
        { id: "mar-cat-3", name: { fr: "Paniers", en: "Baskets" }, productIds: ["mar-3"] },
      ],
      products: [
        { id: "mar-1", name: { fr: "Feuilles de Ndolé", en: "Ndolé Leaves" }, meta: { fr: "Fraîches · dès 500 g", en: "Fresh · from 500 g" }, price: { fr: "Dès 1 250 FCFA", en: "From 1 250 XAF" } },
        { id: "mar-2", name: { fr: "Plantain", en: "Plantain" }, meta: { fr: "Régime sélectionné · le kilo", en: "Selected bunches · per kg" }, price: { fr: "1 200 FCFA", en: "1 200 XAF" } },
        { id: "mar-3", name: { fr: "Panier du Marché", en: "Market Basket" }, meta: { fr: "Assortiment de saison", en: "Seasonal assortment" }, price: { fr: "15 000 FCFA", en: "15 000 XAF" } },
        { id: "mar-4", name: { fr: "Feuilles de Cissan", en: "Cissan Leaves" }, meta: { fr: "Fraîches · dès 500 g", en: "Fresh · from 500 g" }, price: { fr: "Sur demande", en: "On request" } },
        { id: "mar-5", name: { fr: "Feuilles d'Okok", en: "Okok Leaves" }, meta: { fr: "Fines et fraîches · dès 500 g", en: "Tender and fresh · from 500 g" }, price: { fr: "Sur demande", en: "On request" } },
        { id: "mar-6", name: { fr: "Gombo Frais", en: "Fresh Okra" }, meta: { fr: "Calibré · dès 500 g", en: "Sorted by size · from 500 g" }, price: { fr: "Dès 1 000 FCFA", en: "From 1 000 XAF" } },
        { id: "mar-7", name: { fr: "Macabo", en: "Macabo" }, meta: { fr: "Sélection locale · dès 500 g", en: "Locally sourced · from 500 g" }, price: { fr: "Selon saison", en: "Seasonal price" } },
        { id: "mar-8", name: { fr: "Piment Frais", en: "Fresh Chili" }, meta: { fr: "Rouge ou jaune · dès 500 g", en: "Red or yellow · from 500 g" }, price: { fr: "Selon saison", en: "Seasonal price" } },
        { id: "mar-9", name: { fr: "Aromates du Pays", en: "Local Herbs" }, meta: { fr: "Bouquet assorti", en: "Mixed bunch" }, price: { fr: "2 500 FCFA", en: "2 500 XAF" } },
      ],
      orderProcess: {
        enabled: true,
        label: { fr: "Comment commander", en: "How to order" },
        title: { fr: "Du marché à votre panier.", en: "From market to basket." },
        description: {
          fr: "Composez librement votre panier de légumes frais, à partir de 500 g par référence.",
          en: "Build your basket of fresh produce, from 500 g per product.",
        },
        ctaLabel: { fr: "Commander maintenant", en: "Order now" },
        steps: [
          { number: "01", title: { fr: "Choisissez", en: "Choose" }, text: { fr: "Vos légumes et produits du terroir.", en: "Pick your vegetables and local produce." } },
          { number: "02", title: { fr: "Indiquez le poids", en: "Specify the weight" }, text: { fr: "À partir de 500 g pour chaque produit.", en: "From 500 g per product." } },
          { number: "03", title: { fr: "Recevez le tarif", en: "Get a price" }, text: { fr: "Nous confirmons la disponibilité, le poids et le montant total.", en: "We confirm availability, weight and the total price." } },
          { number: "04", title: { fr: "Validez", en: "Confirm" }, text: { fr: "Votre panier est préparé et livré ou retiré à Douala.", en: "We prepare your basket for delivery or pickup in Douala." } },
        ],
      },
    },
    {
      id: "cellar",
      name: "Cellar",
      number: "03",
      eyebrow: { fr: "Sélection de spiritueux", en: "A selection of spirits" },
      title: { fr: "L'art des grandes bouteilles.", en: "The art of a great bottle." },
      description: {
        fr: "Whiskeys d'Écosse et d'Amérique, cognacs français, liqueurs crémeuses et apéritifs raffinés — une cave constituée pour les grandes soirées.",
        en: "Scotch and American whiskies, French cognacs, cream liqueurs and refined aperitifs: a carefully assembled cellar for special evenings.",
      },
      note: {
        fr: "À l'unité ou en coffret cadeau. Nos bouteilles sont conservées dans des conditions optimales.",
        en: "Available individually or in gift sets. Our bottles are stored in optimal conditions.",
      },
      cta: { fr: "Entrer dans la cave", en: "Explore the cellar" },
      palette: "amber",
      visual: "C",
      image: "/assets/cellar.webp",
      slideCaption: {
        fr: ["Whiskies, cognacs et liqueurs,", "à partager ou à offrir en coffret."],
        en: ["Whiskies, cognacs and liqueurs,", "to share or give in a gift set."],
      },
      categories: [
        { id: "cel-cat-1", name: { fr: "Whiskies & cognacs", en: "Whiskies & cognacs" }, productIds: ["cel-1", "cel-2", "cel-4"] },
        { id: "cel-cat-2", name: { fr: "Liqueurs & apéritifs", en: "Liqueurs & aperitifs" }, productIds: ["cel-5", "cel-6"] },
        { id: "cel-cat-3", name: { fr: "Coffrets", en: "Gift sets" }, productIds: ["cel-3"] },
      ],
      products: [
        { id: "cel-1", name: { fr: "Cognac Réserve", en: "Reserve Cognac" }, meta: { fr: "France · 70 cl", en: "France · 70 cl" }, price: { fr: "45 000 FCFA", en: "45 000 XAF" } },
        { id: "cel-2", name: { fr: "Whisky Single Malt", en: "Single Malt Whisky" }, meta: { fr: "Écosse · 12 ans", en: "Scotland · 12 years" }, price: { fr: "62 000 FCFA", en: "62 000 XAF" } },
        { id: "cel-3", name: { fr: "Coffret Dégustation", en: "Tasting Set" }, meta: { fr: "3 flacons · édition cadeau", en: "Three bottles · gift edition" }, price: { fr: "Sur demande", en: "On request" } },
        { id: "cel-4", name: { fr: "Bourbon Premium", en: "Premium Bourbon" }, meta: { fr: "États-Unis · 70 cl", en: "United States · 70 cl" }, price: { fr: "48 000 FCFA", en: "48 000 XAF" } },
        { id: "cel-5", name: { fr: "Liqueur Crémeuse", en: "Cream Liqueur" }, meta: { fr: "Douce et gourmande · 70 cl", en: "Sweet and smooth · 70 cl" }, price: { fr: "21 000 FCFA", en: "21 000 XAF" } },
        { id: "cel-6", name: { fr: "Apéritif Signature", en: "Signature Aperitif" }, meta: { fr: "Sélection Yolanda · 75 cl", en: "Yolanda selection · 75 cl" }, price: { fr: "26 000 FCFA", en: "26 000 XAF" } },
      ],
      orderProcess: {
        enabled: false,
        label: { fr: "Comment commander", en: "How to order" },
        title: { fr: "Commande simple.", en: "Simple ordering." },
        description: { fr: "", en: "" },
        ctaLabel: { fr: "Commander maintenant", en: "Order now" },
        steps: [],
      },
    },
    {
      id: "smoke",
      name: "Smoke",
      number: "04",
      eyebrow: { fr: "Fumage artisanal", en: "Artisan smoking" },
      title: { fr: "Le fumé comme un art.", en: "The art of smoking." },
      description: {
        fr: "Viandes et poissons préparés, marinés selon des recettes ancestrales puis fumés lentement au bois naturel pour des saveurs profondes.",
        en: "Meat and fish are prepared, marinated using traditional recipes and slowly smoked over natural wood for deep flavor.",
      },
      note: {
        fr: "Préparé uniquement sur commande pour une fraîcheur absolue. Délai de préparation : 24 à 48 heures.",
        en: "Made to order for freshness. Allow 24 to 48 hours for preparation.",
      },
      cta: { fr: "Composer ma commande", en: "Build my order" },
      palette: "smoke",
      visual: "S",
      image: "/assets/smoke.webp",
      slideCaption: {
        fr: ["Viandes marinées et poissons,", "fumés au bois naturel sur commande."],
        en: ["Marinated meats and fresh fish,", "slow-smoked over wood to order."],
      },
      categories: [
        { id: "smo-cat-1", name: { fr: "Viandes", en: "Meat" }, productIds: ["smo-1", "smo-2", "smo-6", "smo-7"] },
        { id: "smo-cat-2", name: { fr: "Poissons", en: "Fish" }, productIds: ["smo-3", "smo-5", "smo-8"] },
        { id: "smo-cat-3", name: { fr: "Assortiments", en: "Assortments" }, productIds: ["smo-4", "smo-9"] },
      ],
      products: [
        { id: "smo-1", name: { fr: "Poulet Fumé", en: "Smoked Chicken" }, meta: { fr: "Marinade signature · au kg", en: "Signature marinade · per kg" }, price: { fr: "Tarif au poids", en: "Priced by weight" } },
        { id: "smo-2", name: { fr: "Porc Fumé", en: "Smoked Pork" }, meta: { fr: "Découpe au choix · au kg", en: "Your choice of cut · per kg" }, price: { fr: "Tarif au poids", en: "Priced by weight" } },
        { id: "smo-3", name: { fr: "Maquereau Fumé", en: "Smoked Mackerel" }, meta: { fr: "Entier ou découpé · au kg", en: "Whole or cut · per kg" }, price: { fr: "Tarif au poids", en: "Priced by weight" } },
        { id: "smo-4", name: { fr: "Coffret Braise", en: "Ember Box" }, meta: { fr: "Assortiment à partager", en: "Assortment to share" }, price: { fr: "28 000 FCFA", en: "28 000 XAF" } },
        { id: "smo-5", name: { fr: "Bar Fumé", en: "Smoked Sea Bass" }, meta: { fr: "Selon arrivage · au kg", en: "Subject to availability · per kg" }, price: { fr: "Sur demande", en: "On request" } },
        { id: "smo-6", name: { fr: "Travers de Porc", en: "Pork Ribs" }, meta: { fr: "Marinés · au kg", en: "Marinated · per kg" }, price: { fr: "Tarif au poids", en: "Priced by weight" } },
        { id: "smo-7", name: { fr: "Ailes de Poulet", en: "Chicken Wings" }, meta: { fr: "Marinade douce ou épicée · au kg", en: "Mild or spicy marinade · per kg" }, price: { fr: "Tarif au poids", en: "Priced by weight" } },
        { id: "smo-8", name: { fr: "Poisson du Jour", en: "Fish of the Day" }, meta: { fr: "Selon la pêche · au kg", en: "Depends on the catch · per kg" }, price: { fr: "Selon arrivage", en: "Market price" } },
        { id: "smo-9", name: { fr: "Plateau Découverte", en: "Tasting Platter" }, meta: { fr: "Viandes & poissons", en: "Meat & fish" }, price: { fr: "Sur devis", en: "Request a quote" } },
      ],
      orderProcess: {
        enabled: true,
        label: { fr: "Comment commander", en: "How to order" },
        title: { fr: "Du choix au fumoir.", en: "From your choice to the smoker." },
        description: {
          fr: "Le tarif final est calculé selon le type de viande ou de poisson et le poids souhaité.",
          en: "Your final price depends on the type of meat or fish and the weight requested.",
        },
        ctaLabel: { fr: "Commander maintenant", en: "Order now" },
        steps: [
          { number: "01", title: { fr: "Choisissez", en: "Choose" }, text: { fr: "Votre viande ou poisson et la marinade.", en: "Pick your meat or fish and marinade." } },
          { number: "02", title: { fr: "Indiquez le poids", en: "Specify the weight" }, text: { fr: "Précisez le nombre de kilogrammes souhaité.", en: "Tell us how many kilograms you want." } },
          { number: "03", title: { fr: "Recevez le tarif", en: "Get a price" }, text: { fr: "Nous confirmons la disponibilité, le poids et le montant total.", en: "We confirm availability, weight and the total price." } },
          { number: "04", title: { fr: "Validez", en: "Confirm" }, text: { fr: "Après paiement, comptez 24 à 48 h de préparation.", en: "After payment, allow 24 to 48 hours for preparation." } },
        ],
      },
    },
    {
      id: "style",
      name: "Style",
      number: "05",
      eyebrow: { fr: "Pièces & allure", en: "Fashion & accessories" },
      title: { fr: "Porter son histoire.", en: "Wear your story." },
      description: {
        fr: "Une sélection mode expressive où les matières, les volumes et les savoir-faire racontent une Afrique contemporaine, libre et plurielle.",
        en: "An expressive fashion selection whose fabrics, shapes and craftsmanship tell the story of a contemporary, diverse Africa.",
      },
      note: {
        fr: "Collections en séries limitées et pièces choisies avec intention.",
        en: "Limited runs and thoughtfully selected pieces.",
      },
      cta: { fr: "Explorer la sélection", en: "Explore the selection" },
      palette: "ink",
      visual: "S",
      image: "/assets/style.webp",
      slideCaption: {
        fr: ["Textiles et bijoux en séries limitées,", "issus de savoir-faire africains."],
        en: ["Limited-run textiles and jewelry,", "shaped by African craftsmanship."],
      },
      categories: [
        { id: "sty-cat-1", name: { fr: "Vêtements", en: "Clothing" }, productIds: ["sty-3", "sty-4"] },
        { id: "sty-cat-2", name: { fr: "Accessoires", en: "Accessories" }, productIds: ["sty-1", "sty-2", "sty-5", "sty-6"] },
      ],
      products: [
        { id: "sty-1", name: { fr: "Étole Signature", en: "Signature Stole" }, meta: { fr: "Coton tissé · édition limitée", en: "Woven cotton · limited edition" }, price: { fr: "24 000 FCFA", en: "24 000 XAF" } },
        { id: "sty-2", name: { fr: "Sac Nomade", en: "Nomad Bag" }, meta: { fr: "Finition artisanale", en: "Artisan finish" }, price: { fr: "38 000 FCFA", en: "38 000 XAF" } },
        { id: "sty-3", name: { fr: "Silhouette 01", en: "Look 01" }, meta: { fr: "Ensemble deux pièces", en: "Two-piece outfit" }, price: { fr: "Sur demande", en: "On request" } },
        { id: "sty-4", name: { fr: "Kimono Héritage", en: "Heritage Kimono" }, meta: { fr: "Coupe ample · série limitée", en: "Loose cut · limited run" }, price: { fr: "45 000 FCFA", en: "45 000 XAF" } },
        { id: "sty-5", name: { fr: "Bijou Sculptural", en: "Sculptural Jewelry" }, meta: { fr: "Métal doré · pièce forte", en: "Gold-tone metal · statement piece" }, price: { fr: "19 500 FCFA", en: "19 500 XAF" } },
        { id: "sty-6", name: { fr: "Pochette Soirée", en: "Evening Clutch" }, meta: { fr: "Finition artisanale", en: "Artisan finish" }, price: { fr: "26 000 FCFA", en: "26 000 XAF" } },
      ],
      orderProcess: {
        enabled: false,
        label: { fr: "Comment commander", en: "How to order" },
        title: { fr: "Commande simple.", en: "Simple ordering." },
        description: { fr: "", en: "" },
        ctaLabel: { fr: "Commander maintenant", en: "Order now" },
        steps: [],
      },
    },
    {
      id: "juice",
      name: "Juice",
      number: "06",
      eyebrow: { fr: "Pressé à la commande", en: "Pressed to order" },
      title: { fr: "La pureté de la nature.", en: "Nature, pure and simple." },
      description: {
        fr: "Gingembre piquant, bissap floral, baobab velouté ou tamarin acidulé : la biodiversité fruitière africaine dans chaque gorgée.",
        en: "Fiery ginger, floral hibiscus, silky baobab and tangy tamarind: Africa's fruit diversity in every sip.",
      },
      note: {
        fr: "Sans sucre ajouté ni conservateurs · Ingrédients frais · Commande minimale : 1 litre.",
        en: "No added sugar or preservatives · Fresh ingredients · Minimum order: 1 liter.",
      },
      cta: { fr: "Choisir mes saveurs", en: "Choose my flavors" },
      palette: "juice",
      visual: "J",
      image: "/assets/juice.webp",
      slideCaption: {
        fr: ["Ananas, gingembre, bissap ou baobab,", "pressés à la demande, sans sucre ajouté."],
        en: ["Pineapple, ginger, hibiscus or baobab,", "pressed to order with no added sugar."],
      },
      categories: [
        { id: "jui-cat-1", name: { fr: "Jus simples", en: "Single flavors" }, productIds: ["jui-2", "jui-3", "jui-4", "jui-5", "jui-6"] },
        { id: "jui-cat-2", name: { fr: "Mélanges", en: "Blends" }, productIds: ["jui-1"] },
      ],
      products: [
        { id: "jui-1", name: { fr: "Gingembre & Ananas", en: "Ginger & Pineapple" }, meta: { fr: "Vif et tropical · 1 L", en: "Bright and tropical · 1 L" }, price: { fr: "4 500 FCFA", en: "4 500 XAF" } },
        { id: "jui-2", name: { fr: "Bissap", en: "Hibiscus (Bissap)" }, meta: { fr: "Floral et frais · 1 L", en: "Floral and fresh · 1 L" }, price: { fr: "3 500 FCFA", en: "3 500 XAF" } },
        { id: "jui-3", name: { fr: "Baobab", en: "Baobab" }, meta: { fr: "Onctueux et acidulé · 1 L", en: "Creamy and tangy · 1 L" }, price: { fr: "4 000 FCFA", en: "4 000 XAF" } },
        { id: "jui-4", name: { fr: "Ananas Pur", en: "Pure Pineapple" }, meta: { fr: "Doux et solaire · 1 L", en: "Sweet and sunny · 1 L" }, price: { fr: "4 000 FCFA", en: "4 000 XAF" } },
        { id: "jui-5", name: { fr: "Citron", en: "Lemon" }, meta: { fr: "Frais et tonique · 1 L", en: "Fresh and zesty · 1 L" }, price: { fr: "3 500 FCFA", en: "3 500 XAF" } },
        { id: "jui-6", name: { fr: "Gingembre Pur", en: "Pure Ginger" }, meta: { fr: "Intense et vivifiant · 1 L", en: "Bold and invigorating · 1 L" }, price: { fr: "4 000 FCFA", en: "4 000 XAF" } },
      ],
      orderProcess: {
        enabled: false,
        label: { fr: "Comment commander", en: "How to order" },
        title: { fr: "Commande simple.", en: "Simple ordering." },
        description: { fr: "", en: "" },
        ctaLabel: { fr: "Commander maintenant", en: "Order now" },
        steps: [],
      },
    },
    {
      id: "store",
      name: "Store",
      number: "07",
      eyebrow: { fr: "Objets du quotidien", en: "Everyday objects" },
      title: { fr: "Le beau, à vivre.", en: "Beauty for everyday living." },
      description: {
        fr: "Des objets utiles et désirables, des cadeaux choisis et de petites attentions qui font du quotidien un espace d'expression.",
        en: "Useful objects, thoughtful gifts and little details that bring personality to everyday life.",
      },
      note: {
        fr: "Nouveautés régulières, coffrets composés et idées cadeaux pour chaque occasion.",
        en: "New finds, curated sets and gift ideas for every occasion.",
      },
      cta: { fr: "Visiter le store", en: "Visit the store" },
      palette: "blue",
      visual: "Y",
      image: "/assets/store.webp",
      slideCaption: {
        fr: ["Céramiques et bougies artisanales,", "des objets à garder ou à offrir."],
        en: ["Handmade ceramics and candles,", "thoughtful objects to keep or give."],
      },
      categories: [
        { id: "sto-cat-1", name: { fr: "Maison", en: "Home" }, productIds: ["sto-1", "sto-2", "sto-4", "sto-6"] },
        { id: "sto-cat-2", name: { fr: "Papeterie", en: "Stationery" }, productIds: ["sto-5"] },
        { id: "sto-cat-3", name: { fr: "Coffrets", en: "Gift sets" }, productIds: ["sto-3"] },
      ],
      products: [
        { id: "sto-1", name: { fr: "Bougie Voyage", en: "Voyage Candle" }, meta: { fr: "Cire végétale · 220 g", en: "Plant wax · 220 g" }, price: { fr: "16 000 FCFA", en: "16 000 XAF" } },
        { id: "sto-2", name: { fr: "Plateau Sculpté", en: "Carved Tray" }, meta: { fr: "Bois local · pièce unique", en: "Local wood · one of a kind" }, price: { fr: "27 000 FCFA", en: "27 000 XAF" } },
        { id: "sto-3", name: { fr: "Coffret Attention", en: "Thoughtful Gift Set" }, meta: { fr: "Composition personnalisable", en: "Customizable selection" }, price: { fr: "Sur demande", en: "On request" } },
        { id: "sto-4", name: { fr: "Vase Organique", en: "Organic Vase" }, meta: { fr: "Céramique artisanale", en: "Handcrafted ceramic" }, price: { fr: "22 000 FCFA", en: "22 000 XAF" } },
        { id: "sto-5", name: { fr: "Carnet Nomade", en: "Nomad Notebook" }, meta: { fr: "Papier texturé", en: "Textured paper" }, price: { fr: "9 500 FCFA", en: "9 500 XAF" } },
        { id: "sto-6", name: { fr: "Duo de Tasses", en: "Cup Duo" }, meta: { fr: "Céramique émaillée", en: "Glazed ceramic" }, price: { fr: "18 000 FCFA", en: "18 000 XAF" } },
      ],
      orderProcess: {
        enabled: false,
        label: { fr: "Comment commander", en: "How to order" },
        title: { fr: "Commande simple.", en: "Simple ordering." },
        description: { fr: "", en: "" },
        ctaLabel: { fr: "Commander maintenant", en: "Order now" },
        steps: [],
      },
    },
    {
      id: "spices",
      name: "Spices",
      number: "08",
      eyebrow: { fr: "Le goût du terroir", en: "A taste of the land" },
      title: { fr: "L'âme de la cuisine africaine.", en: "The soul of African cooking." },
      description: {
        fr: "Du légendaire Poivre de Penja aux mélanges secrets de nos grands-mères, chaque épice raconte une histoire de terroir et de tradition.",
        en: "From legendary Penja pepper to our grandmothers’ secret blends, every spice tells a story of place and tradition.",
      },
      note: {
        fr: "Conditionnées avec soin. Tarifs spéciaux pour les professionnels et les commandes en gros.",
        en: "Carefully packed. Special pricing for businesses and bulk orders.",
      },
      cta: { fr: "Sentir les arômes", en: "Explore the aromas" },
      palette: "spice",
      visual: "E",
      image: "/assets/spices.webp",
      slideCaption: {
        fr: ["Poivre de Penja, curcuma et djansang :", "les arômes du terroir camerounais."],
        en: ["Penja pepper, turmeric and djansang:", "the aromas of Cameroon’s terroir."],
      },
      categories: [
        { id: "spi-cat-1", name: { fr: "Épices simples", en: "Single spices" }, productIds: ["spi-1", "spi-2", "spi-4", "spi-5", "spi-6"] },
        { id: "spi-cat-2", name: { fr: "Mélanges & coffrets", en: "Blends & sets" }, productIds: ["spi-3", "spi-7", "spi-8", "spi-9"] },
      ],
      products: [
        { id: "spi-1", name: { fr: "Poivre de Penja Blanc", en: "White Penja Pepper" }, meta: { fr: "AOP · 100 g", en: "PDO · 100 g" }, price: { fr: "6 500 FCFA", en: "6 500 XAF" } },
        { id: "spi-2", name: { fr: "Poivre de Penja Noir", en: "Black Penja Pepper" }, meta: { fr: "AOP · 100 g", en: "PDO · 100 g" }, price: { fr: "5 500 FCFA", en: "5 500 XAF" } },
        { id: "spi-3", name: { fr: "Curcuma & Djansang", en: "Turmeric & Djansang" }, meta: { fr: "Duo du terroir", en: "Two local specialties" }, price: { fr: "8 000 FCFA", en: "8 000 XAF" } },
        { id: "spi-4", name: { fr: "Djansang", en: "Djansang" }, meta: { fr: "Graines ou poudre · 100 g", en: "Seeds or ground · 100 g" }, price: { fr: "4 500 FCFA", en: "4 500 XAF" } },
        { id: "spi-5", name: { fr: "Rondelles", en: "Rondelles" }, meta: { fr: "Épice traditionnelle · 100 g", en: "Traditional spice · 100 g" }, price: { fr: "4 000 FCFA", en: "4 000 XAF" } },
        { id: "spi-6", name: { fr: "Pèbè", en: "Pèbè" }, meta: { fr: "Noix aromatique · 100 g", en: "Aromatic nut · 100 g" }, price: { fr: "4 500 FCFA", en: "4 500 XAF" } },
        { id: "spi-7", name: { fr: "Mélange Poisson", en: "Fish Spice Blend" }, meta: { fr: "Recette maison · 150 g", en: "House recipe · 150 g" }, price: { fr: "6 000 FCFA", en: "6 000 XAF" } },
        { id: "spi-8", name: { fr: "Mélange Viande", en: "Meat Spice Blend" }, meta: { fr: "Recette maison · 150 g", en: "House recipe · 150 g" }, price: { fr: "6 000 FCFA", en: "6 000 XAF" } },
        { id: "spi-9", name: { fr: "Coffret du Terroir", en: "Local Spice Set" }, meta: { fr: "6 épices essentielles", en: "Six essential spices" }, price: { fr: "25 000 FCFA", en: "25 000 XAF" } },
      ],
      orderProcess: {
        enabled: false,
        label: { fr: "Comment commander", en: "How to order" },
        title: { fr: "Commande simple.", en: "Simple ordering." },
        description: { fr: "", en: "" },
        ctaLabel: { fr: "Commander maintenant", en: "Order now" },
        steps: [],
      },
    },
  ],
};
