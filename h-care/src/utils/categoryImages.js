// Curated local studio category images (served from /public/images — instant load, cohesive palette)
export const CATEGORY_IMAGES = {
  Furniture: '/images/cat-furniture.jpg',
  Clothes: '/images/cat-clothes.jpg',
  Electronics: '/images/cat-electronics.jpg',
  Beddings: '/images/cat-beddings.jpg',
  Wearables: '/images/cat-wearables.jpg',
  'Home Decor': '/images/cat-home-decor.jpg',
  'Study Material': '/images/cat-study.jpg',
  'Kitchen Appliances': '/images/cat-kitchen.jpg',
};

export const getCategoryImage = (category) => {
  const normalized = String(category || '').trim().toLowerCase().replace(/_/g, ' ');

  const keyByNormalizedName = {
    furniture: 'Furniture',
    clothes: 'Clothes',
    electronics: 'Electronics',
    beddings: 'Beddings',
    wearables: 'Wearables',
    'home decor': 'Home Decor',
    'study material': 'Study Material',
    'kitchen appliances': 'Kitchen Appliances',
  };

  const key = CATEGORY_IMAGES[category] ? category : keyByNormalizedName[normalized];
  return CATEGORY_IMAGES[key] || '/images/cat-electronics.jpg';
};
