// Données mockées pour la démonstration de l'application d'analyse de peau

export interface SkinAnalysisResult {
  id: number;
  type: string;
  hydration: number;
  sebum: number;
  elasticity: number;
  pigmentation: number;
  texture: number;
  sensitivity: number;
  overall: number;
  timestamp: string;
}

export interface RecommendedProduct {
  id: number;
  name: string;
  brand: string;
  category: string;
  description: string;
  benefits: string[];
  image: string;
  price: number;
}

export interface SkinTip {
  id: number;
  title: string;
  content: string;
  category: string;
  icon: string;
}

export const userSkinAnalysis: SkinAnalysisResult = {
  id: 1,
  type: "Mixte",
  hydration: 65,
  sebum: 70,
  elasticity: 78,
  pigmentation: 62,
  texture: 75,
  sensitivity: 40,
  overall: 72,
  timestamp: "2025-08-27T09:30:00"
};

export const skinHistory: SkinAnalysisResult[] = [
  {
    id: 1,
    type: "Mixte",
    hydration: 65,
    sebum: 70,
    elasticity: 78,
    pigmentation: 62,
    texture: 75,
    sensitivity: 40,
    overall: 72,
    timestamp: "2025-08-27T09:30:00"
  },
  {
    id: 2,
    type: "Mixte",
    hydration: 60,
    sebum: 75,
    elasticity: 73,
    pigmentation: 60,
    texture: 72,
    sensitivity: 45,
    overall: 68,
    timestamp: "2025-08-20T10:15:00"
  },
  {
    id: 3,
    type: "Mixte",
    hydration: 55,
    sebum: 78,
    elasticity: 70,
    pigmentation: 58,
    texture: 68,
    sensitivity: 50,
    overall: 65,
    timestamp: "2025-08-13T11:00:00"
  }
];

export const recommendedProducts: RecommendedProduct[] = [
  {
    id: 1,
    name: "Sérum Hydratant Intensif",
    brand: "DermaSkin",
    category: "Sérum",
    description: "Sérum ultra-hydratant enrichi en acide hyaluronique et vitamines pour une peau repulpée et éclatante.",
    benefits: ["Hydratation profonde", "Anti-âge", "Éclat"],
    image: "https://images.pexels.com/photos/3785147/pexels-photo-3785147.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    price: 45.99
  },
  {
    id: 2,
    name: "Nettoyant Équilibrant",
    brand: "PureSkin",
    category: "Nettoyant",
    description: "Nettoyant doux qui élimine les impuretés tout en préservant l'équilibre naturel de la peau.",
    benefits: ["Nettoyage en profondeur", "Contrôle du sébum", "Apaise"],
    image: "https://images.pexels.com/photos/3737594/pexels-photo-3737594.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    price: 28.50
  },
  {
    id: 3,
    name: "Crème Texture Perfectrice",
    brand: "SkinElite",
    category: "Crème",
    description: "Crème légère qui affine la texture de la peau et réduit l'apparence des pores dilatés.",
    benefits: ["Affine le grain de peau", "Matifie", "Unifie le teint"],
    image: "https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    price: 38.75
  },
  {
    id: 4,
    name: "Masque Revitalisant",
    brand: "DermaSkin",
    category: "Masque",
    description: "Masque revitalisant qui stimule le renouvellement cellulaire pour une peau plus ferme et éclatante.",
    benefits: ["Régénération cellulaire", "Éclat", "Fermeté"],
    image: "https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    price: 32.99
  }
];

export const skinTips: SkinTip[] = [
  {
    id: 1,
    title: "Hydratation Optimale",
    content: "Buvez au moins 2L d'eau par jour pour maintenir une bonne hydratation cutanée. Complétez avec des aliments riches en eau comme le concombre.",
    category: "Hydratation",
    icon: "hydration"
  },
  {
    id: 2,
    title: "Protection Solaire",
    content: "Appliquez quotidiennement une protection solaire SPF30 minimum, même les jours nuageux, pour prévenir les taches pigmentaires.",
    category: "Protection",
    icon: "sun"
  },
  {
    id: 3,
    title: "Routine du Soir",
    content: "Démaquillez et nettoyez votre visage chaque soir pour éliminer les impuretés accumulées durant la journée et permettre à votre peau de se régénérer.",
    category: "Nettoyage",
    icon: "clean"
  },
  {
    id: 4,
    title: "Alimentation Anti-inflammatoire",
    content: "Privilégiez les aliments riches en antioxydants et oméga-3 comme les fruits rouges, les légumes verts et les poissons gras pour réduire l'inflammation cutanée.",
    category: "Nutrition",
    icon: "food"
  }
];
