export type Category = 'top' | 'bottom' | 'shoes' | 'outerwear' | 'accessory';
export type Product = {
  id: string;
  name: string;
  category: Category;
  colors: string[];
  seasonTags: string[];
  occasionTags: string[];
  fitTags: string[];
  patternTags: string[];
  priceINR: number;
  imageUrl: string;
  shortDescription: string;
};

export type Outfit = {
  id: string;
  title: string;
  topId: string;
  bottomId: string;
  shoesId: string;
  accessoryId?: string;
  outerwearId?: string;
  whyTemplate: string;
};

export const PRODUCTS: Product[] = [
  { id: 'p1',  name: 'Classic White Tee',       category: 'top',       colors: ['White'],          seasonTags: ['Summer', 'AC-heavy indoor'],                     occasionTags: ['Casual', 'Streetwear', 'Date night'],                        fitTags: ['Slim', 'Regular'],            patternTags: ['Solid'],          priceINR: 899,  imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop', shortDescription: 'Essential cotton crew neck tee from Drippr' },
  { id: 'p2',  name: 'Black Slim Chinos',       category: 'bottom',    colors: ['Black'],          seasonTags: ['Winter', 'Monsoon', 'AC-heavy indoor'],          occasionTags: ['Semi-formal', 'Office', 'Date night', 'Formal'],             fitTags: ['Slim'],                       patternTags: ['Solid'],          priceINR: 1899, imageUrl: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&h=500&fit=crop', shortDescription: 'Tailored stretch chinos from Drippr' },
  { id: 'p3',  name: 'Navy Oxford Shirt',       category: 'top',       colors: ['Navy'],           seasonTags: ['Winter', 'AC-heavy indoor', 'Monsoon'],          occasionTags: ['Office', 'Semi-formal', 'Formal', 'Date night'],             fitTags: ['Regular', 'Slim'],            patternTags: ['Solid'],          priceINR: 2499, imageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop', shortDescription: 'Premium button-down oxford from Drippr' },
  { id: 'p4',  name: 'Olive Cargo Pants',       category: 'bottom',    colors: ['Olive'],          seasonTags: ['Winter', 'Monsoon'],                             occasionTags: ['Casual', 'Streetwear', 'Vacation'],                          fitTags: ['Regular', 'Oversized'],       patternTags: ['Solid'],          priceINR: 2199, imageUrl: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?w=400&h=500&fit=crop', shortDescription: 'Utility cargo with tapered leg from Drippr' },
  { id: 'p5',  name: 'White Leather Sneakers',  category: 'shoes',     colors: ['White'],          seasonTags: ['Summer', 'AC-heavy indoor'],                     occasionTags: ['Casual', 'Date night', 'Streetwear', 'Office'],              fitTags: ['Regular'],                    patternTags: ['Solid'],          priceINR: 3499, imageUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop', shortDescription: 'Minimalist court sneakers from Drippr' },
  { id: 'p6',  name: 'Brown Chelsea Boots',     category: 'shoes',     colors: ['Brown'],          seasonTags: ['Winter', 'Monsoon'],                             occasionTags: ['Semi-formal', 'Formal', 'Date night', 'Office'],             fitTags: ['Regular', 'Slim'],            patternTags: ['Solid'],          priceINR: 4999, imageUrl: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=400&h=500&fit=crop', shortDescription: 'Suede chelsea boots from Drippr' },
  { id: 'p7',  name: 'Black Bomber Jacket',     category: 'outerwear', colors: ['Black'],          seasonTags: ['Winter', 'AC-heavy indoor'],                     occasionTags: ['Casual', 'Streetwear', 'Party', 'Date night'],               fitTags: ['Regular', 'Oversized'],       patternTags: ['Solid'],          priceINR: 3999, imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop', shortDescription: 'Satin-finish bomber from Drippr' },
  { id: 'p8',  name: 'Beige Trench Coat',       category: 'outerwear', colors: ['Beige'],          seasonTags: ['Winter', 'Monsoon'],                             occasionTags: ['Formal', 'Semi-formal', 'Office', 'Date night'],             fitTags: ['Regular'],                    patternTags: ['Solid'],          priceINR: 5999, imageUrl: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&h=500&fit=crop', shortDescription: 'Classic belted trench from Drippr' },
  { id: 'p9',  name: 'Silver Minimal Watch',    category: 'accessory', colors: ['Silver'],         seasonTags: ['Summer', 'Winter', 'Monsoon', 'AC-heavy indoor'],occasionTags: ['Formal', 'Semi-formal', 'Office', 'Date night', 'Wedding guest'], fitTags: ['Regular'],                patternTags: ['Solid'],          priceINR: 2999, imageUrl: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=500&fit=crop', shortDescription: 'Stainless steel analog watch from Drippr' },
  { id: 'p10', name: 'Black Crossbody Bag',     category: 'accessory', colors: ['Black'],          seasonTags: ['Summer', 'Winter', 'Monsoon', 'AC-heavy indoor'],occasionTags: ['Casual', 'Streetwear', 'Party', 'Vacation'],                 fitTags: ['Regular'],                    patternTags: ['Solid'],          priceINR: 1999, imageUrl: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=500&fit=crop', shortDescription: 'Compact nylon crossbody from Drippr' },
  { id: 'p11', name: 'Striped Polo Shirt',      category: 'top',       colors: ['Navy', 'White'],  seasonTags: ['Summer', 'AC-heavy indoor'],                     occasionTags: ['Casual', 'Office', 'Vacation', 'Date night'],                fitTags: ['Regular', 'Slim'],            patternTags: ['Minimal prints'], priceINR: 1499, imageUrl: 'https://images.unsplash.com/photo-1625910513413-5fc421e352b0?w=400&h=500&fit=crop', shortDescription: 'Cotton piqué polo with tonal stripes from Drippr' },
  { id: 'p12', name: 'Dark Wash Jeans',         category: 'bottom',    colors: ['Blue'],           seasonTags: ['Winter', 'AC-heavy indoor', 'Monsoon'],          occasionTags: ['Casual', 'Streetwear', 'Date night', 'Party'],               fitTags: ['Slim', 'Regular'],            patternTags: ['Solid'],          priceINR: 2799, imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop', shortDescription: 'Selvedge denim with vintage wash from Drippr' },
  { id: 'p13', name: 'Canvas Slip-ons',         category: 'shoes',     colors: ['Beige'],          seasonTags: ['Summer', 'Monsoon'],                             occasionTags: ['Casual', 'Vacation'],                                        fitTags: ['Regular'],                    patternTags: ['Solid'],          priceINR: 1299, imageUrl: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&h=500&fit=crop', shortDescription: 'Breathable canvas espadrilles from Drippr' },
  { id: 'p14', name: 'Denim Jacket',            category: 'outerwear', colors: ['Blue'],           seasonTags: ['Winter', 'AC-heavy indoor'],                     occasionTags: ['Casual', 'Streetwear', 'Vacation'],                          fitTags: ['Regular', 'Oversized'],       patternTags: ['Solid'],          priceINR: 3299, imageUrl: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400&h=500&fit=crop', shortDescription: 'Washed denim trucker jacket from Drippr' },
  { id: 'p15', name: 'Printed Camp Shirt',      category: 'top',       colors: ['Brown', 'Beige'], seasonTags: ['Summer', 'Vacation'],                            occasionTags: ['Casual', 'Vacation', 'Party', 'Date night'],                 fitTags: ['Regular', 'Oversized'],       patternTags: ['Bold prints'],    priceINR: 1799, imageUrl: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=500&fit=crop', shortDescription: 'Relaxed resort-style camp shirt from Drippr' },
  { id: 'p16', name: 'Jogger Pants',            category: 'bottom',    colors: ['Black', 'Olive'], seasonTags: ['Summer', 'Winter', 'AC-heavy indoor'],           occasionTags: ['Casual', 'Streetwear', 'Gym'],                               fitTags: ['Regular', 'Oversized'],       patternTags: ['Solid'],          priceINR: 1599, imageUrl: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=400&h=500&fit=crop', shortDescription: 'Tech-fleece joggers with zip pockets from Drippr' },
  { id: 'p17', name: 'Grey Hoodie',             category: 'top',       colors: ['Grey'],           seasonTags: ['Winter', 'AC-heavy indoor'],                     occasionTags: ['Casual', 'Streetwear'],                                      fitTags: ['Oversized', 'Regular'],       patternTags: ['Solid'],          priceINR: 1999, imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop', shortDescription: 'Heavyweight cotton hoodie from Drippr' },
  { id: 'p18', name: 'Linen Shirt',             category: 'top',       colors: ['White', 'Beige'], seasonTags: ['Summer'],                                        occasionTags: ['Casual', 'Vacation', 'Date night'],                          fitTags: ['Regular'],                    patternTags: ['Solid'],          priceINR: 2299, imageUrl: 'https://images.unsplash.com/photo-1604695573706-53170668f6a6?w=400&h=500&fit=crop', shortDescription: 'Breathable linen button-up from Drippr' },
  { id: 'p19', name: 'Running Sneakers',        category: 'shoes',     colors: ['Black', 'White'], seasonTags: ['Summer', 'Winter'],                               occasionTags: ['Gym', 'Casual', 'Streetwear'],                               fitTags: ['Regular'],                    patternTags: ['Solid'],          priceINR: 4499, imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop', shortDescription: 'Performance running shoes from Drippr' },
  { id: 'p20', name: 'Baseball Cap',            category: 'accessory', colors: ['Black', 'Navy'],  seasonTags: ['Summer', 'Winter'],                               occasionTags: ['Casual', 'Streetwear', 'Gym'],                               fitTags: ['Regular'],                    patternTags: ['Solid'],          priceINR: 799,  imageUrl: 'https://images.unsplash.com/photo-1588850561407-ed78c334e67a?w=400&h=500&fit=crop', shortDescription: 'Cotton twill baseball cap from Drippr' },
];

export const OUTFITS: Outfit[] = [
  { id: 'o1', title: 'Effortless Weekender',  topId: 'p1',  bottomId: 'p12', shoesId: 'p5',  accessoryId: 'p10', whyTemplate: 'A crisp white tee with dark denim and clean sneakers — effortlessly cool for any casual outing.' },
  { id: 'o2', title: 'Office Sharp',          topId: 'p3',  bottomId: 'p2',  shoesId: 'p6',  accessoryId: 'p9',  whyTemplate: 'Navy oxford meets tailored chinos and chelsea boots — polished without trying too hard.' },
  { id: 'o3', title: 'Street Luxe',           topId: 'p17', bottomId: 'p4',  shoesId: 'p19', outerwearId: 'p7',  whyTemplate: 'Bomber jacket layered over a hoodie with cargos — street-ready with a luxe edge.' },
  { id: 'o4', title: 'Vacation Mode',         topId: 'p15', bottomId: 'p16', shoesId: 'p13', accessoryId: 'p20', whyTemplate: 'Camp collar print with relaxed joggers and slip-ons — vacation vibes on demand.' },
  { id: 'o5', title: 'Date Night Edit',       topId: 'p18', bottomId: 'p2',  shoesId: 'p6',  outerwearId: 'p8',  whyTemplate: 'Linen shirt under a trench with slim chinos — refined yet approachable for evening plans.' },
  { id: 'o6', title: 'Weekend Explorer',      topId: 'p11', bottomId: 'p12', shoesId: 'p5',  accessoryId: 'p10', whyTemplate: 'Polo with dark jeans and white sneakers — the perfect weekend uniform.' },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find(p => p.id === id);
}

export function getOutfitProducts(outfit: Outfit): Product[] {
  const ids = [outfit.topId, outfit.bottomId, outfit.shoesId, outfit.accessoryId, outfit.outerwearId].filter(Boolean) as string[];
  return ids.map(id => getProductById(id)).filter(Boolean) as Product[];
}

export function getOutfitPrice(outfit: Outfit): number {
  return getOutfitProducts(outfit).reduce((sum, p) => sum + p.priceINR, 0);
}

export function selectOutfits(): Outfit[] {
  return OUTFITS.slice(0, 5);
}
