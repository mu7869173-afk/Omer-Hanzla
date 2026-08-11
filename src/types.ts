export type CategoryType = 'all' | 'men' | 'women' | 'luxury' | 'chronograph' | 'classic' | 'couple';

export type GenderType = 'Men' | 'Women' | 'Unisex' | 'Couple';

export interface Watch {
  id: string;
  name: string;
  subtitle: string;
  pricePKR: number;
  originalPricePKR?: number;
  category: CategoryType;
  gender: GenderType;
  rating: number;
  reviewsCount: number;
  image: string;
  fallbackImage: string;
  additionalImages?: string[];
  description: string;
  badge?: string;
  isHeroFeatured?: boolean;
  heroBgColor?: string;
  heroPanelColor?: string;
  specifications: {
    caseDiameter: string;
    movement: string;
    waterResistance: string;
    strapMaterial: string;
    dialColor: string;
    warranty: string;
  };
}

export interface CartItem {
  watch: Watch;
  quantity: number;
  selectedColor?: string;
}

export interface Owner {
  name: string;
  role: string;
  bio: string;
  whatsapp: string;
  avatar: string;
}
