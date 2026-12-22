export type Language = "fr" | "en";

export type BilingualText = {
  fr: string;
  en: string;
};

export type UniversePalette =
  | "rose"
  | "green"
  | "amber"
  | "smoke"
  | "ink"
  | "juice"
  | "blue"
  | "spice";

export interface ProductItem {
  id: string;
  name: BilingualText;
  meta: BilingualText;
  price: BilingualText;
  description?: BilingualText;
  image?: string;
}

export interface UniverseCategory {
  id: string;
  name: BilingualText;
  productIds: string[];
}

export interface OrderProcessStep {
  number: string;
  title: BilingualText;
  text: BilingualText;
}

export interface UniverseOrderProcess {
  enabled: boolean;
  label: BilingualText;
  title: BilingualText;
  description: BilingualText;
  ctaLabel: BilingualText;
  steps: OrderProcessStep[];
}

export interface UniverseItem {
  id: string;
  name: string;
  number: string;
  eyebrow: BilingualText;
  title: BilingualText;
  description: BilingualText;
  note: BilingualText;
  cta: BilingualText;
  palette: UniversePalette;
  visual: string;
  image: string;
  slideCaption: {
    fr: [string, string];
    en: [string, string];
  };
  categories: UniverseCategory[];
  products: ProductItem[];
  orderProcess: UniverseOrderProcess;
}

export interface WhyItem {
  id: string;
  number: string;
  title: BilingualText;
  text: BilingualText;
}

export interface FaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export interface TestimonialItem {
  id: string;
  author: string;
  universeId: string;
  quote: BilingualText;
}

export interface SocialLink {
  id: string;
  label: string;
  url: string;
}

export interface PartnerBenefit {
  id: string;
  title: BilingualText;
  text: BilingualText;
}

export interface SiteContent {
  brand: {
    name: string;
    headerName: string;
    slogan: BilingualText;
    headerLogo: string;
    footerLogo: string;
    contactLogoFr: string;
    contactLogoEn: string;
    copyright: string;
    locationShort: BilingualText;
    siteTitle: BilingualText;
  };
  contact: {
    phone: string;
    email: string;
    whatsappNumber: string;
    whatsappUrl: string;
    address: BilingualText;
    socialHandle: string;
    socials: SocialLink[];
    floatingWhatsappEnabled: boolean;
    floatingWhatsappLabel: BilingualText;
  };
  navigation: {
    home: BilingualText;
    collections: BilingualText;
    partner: BilingualText;
    contact: BilingualText;
    orderButton: BilingualText;
    megaMenuTitle: BilingualText;
  };
  home: {
    hero: {
      kicker: BilingualText;
      eyebrow: BilingualText;
      title: string;
      indexLabel: BilingualText;
      scrollLabel: BilingualText;
      slideIntervalMs: number;
    };
    intro: {
      label: BilingualText;
      eyebrow: BilingualText;
      titleStart: BilingualText;
      titleEmphasis: BilingualText;
      titleEnd: BilingualText;
      monogram: string;
      asideText: BilingualText;
    };
    valuesSection: {
      label: BilingualText;
      titleLine1: BilingualText;
      titleLine2: BilingualText;
      description: BilingualText;
      items: BilingualText[];
    };
    universesSection: {
      label: BilingualText;
      titleLine1: BilingualText;
      titleEmphasis: BilingualText;
      description: BilingualText;
    };
    whySection: {
      label: BilingualText;
      titleLine1: BilingualText;
      titleLine2: BilingualText;
      titleEmphasis: BilingualText;
      items: WhyItem[];
    };
    bespokeSection: {
      monogram: string;
      eyebrow: BilingualText;
      titleLine1: BilingualText;
      titleEmphasis: BilingualText;
      ctaLabel: BilingualText;
    };
    faqSection: {
      eyebrow: string;
      title: BilingualText;
      description: BilingualText;
      contactLink: BilingualText;
      items: FaqItem[];
    };
    testimonialsSection: {
      disclaimer: BilingualText;
      items: TestimonialItem[];
    };
  };
  universePage: {
    backLabel: BilingualText;
    scrollLabel: BilingualText;
    experiencePrefix: BilingualText;
    selectionLabel: BilingualText;
    selectionTitle: BilingualText;
    selectionSubtitle: BilingualText;
    ctaEyebrow: BilingualText;
    ctaTitleLine1: BilingualText;
    ctaTitleEmphasis: BilingualText;
    ctaButton: BilingualText;
    modalSelectionLabel: BilingualText;
    modalDefaultDescription: BilingualText;
    modalOrderButton: BilingualText;
  };
  partnerPage: {
    eyebrow: BilingualText;
    title: BilingualText;
    description: BilingualText;
    benefitsTitle: BilingualText;
    benefits: PartnerBenefit[];
    formTitle: BilingualText;
    formRequiredNote: BilingualText;
    formWhatsappNote: BilingualText;
    formSubmitLabel: BilingualText;
  };
  contactPage: {
    label: string;
    titleLine1: BilingualText;
    titleEmphasis: BilingualText;
    description: BilingualText;
  };
  universes: UniverseItem[];
}

export interface AdminCredentials {
  email: string;
  password: string;
}
