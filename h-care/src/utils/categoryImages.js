// Category images mapping
export const CATEGORY_IMAGES = {
  Furniture: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=500&h=400&dpr=1',
  Clothes: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=500&h=400&dpr=1',
  Electronics: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=500&h=400&dpr=1',
  Beddings: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=500&h=400&dpr=1',
  Wearables: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=500&h=400&dpr=1',
  'Home Decor': 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=500&h=400&dpr=1',
  'Study Material': 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=500&h=400&dpr=1',
  'Kitchen Appliances': 'https://images.pexels.com/photos/4686822/pexels-photo-4686822.jpeg?auto=compress&cs=tinysrgb&w=500&h=400&dpr=1',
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
  return CATEGORY_IMAGES[key] || 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=500&h=400&dpr=1';
};
