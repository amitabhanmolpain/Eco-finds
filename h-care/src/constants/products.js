const px = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=900&h=750&fit=crop`;

const products = [
  // Furniture (10)
  { id: 'f1', title: 'Study Desk - Compact', category: 'furniture', price: 1200, condition: 'Like New', image: '/images/hero-studio.jpg', trending: true },
  { id: 'f2', title: 'Wooden Bookshelf', category: 'furniture', price: 1800, condition: 'Used', image: px('1090638') },
  { id: 'f3', title: 'Single Bed Frame', category: 'furniture', price: 2500, condition: 'Used', image: px('1743229'), discounted: true },
  { id: 'f4', title: 'Study Chair - Ergonomic', category: 'furniture', price: 900, condition: 'Like New', image: '/images/cat-furniture.jpg' },
  { id: 'f5', title: 'Dining Table (4 seater)', category: 'furniture', price: 3200, condition: 'Used', image: px('1080721') },
  { id: 'f6', title: 'Side Table', category: 'furniture', price: 450, condition: 'Used', image: px('1571460') },
  { id: 'f7', title: 'Wardrobe - 2 door', category: 'furniture', price: 4000, condition: 'Used', image: px('1571453') },
  { id: 'f8', title: 'Shoe Rack', category: 'furniture', price: 300, condition: 'Used', image: px('1571468') },
  { id: 'f9', title: 'Coffee Table', category: 'furniture', price: 700, condition: 'Used', image: px('1571463') },
  { id: 'f10', title: 'TV Stand', category: 'furniture', price: 850, condition: 'Used', image: px('1571467') },

  // Shirts (10)
  { id: 's1', title: 'Cotton Shirt - Blue', category: 'clothes', price: 399, condition: 'Like New', image: px('769733') },
  { id: 's2', title: 'Formal Shirt - White', category: 'clothes', price: 499, condition: 'Like New', image: '/images/cat-clothes.jpg', trending: true },
  { id: 's3', title: 'Checked Shirt', category: 'clothes', price: 299, condition: 'Used', image: px('996329') },
  { id: 's4', title: 'Denim Shirt', category: 'clothes', price: 599, condition: 'Like New', image: px('1336873') },
  { id: 's5', title: 'Polo Tee', category: 'clothes', price: 249, condition: 'Used', image: px('298863') },
  { id: 's6', title: 'Hooded Shirt', category: 'clothes', price: 699, condition: 'Like New', image: px('1656684'), discounted: true },
  { id: 's7', title: 'Graphic Tee', category: 'clothes', price: 199, condition: 'Used', image: px('8148577') },
  { id: 's8', title: 'Linen Shirt', category: 'clothes', price: 599, condition: 'Like New', image: px('2050994') },
  { id: 's9', title: 'Striped Shirt', category: 'clothes', price: 349, condition: 'Used', image: px('2220316') },
  { id: 's10', title: 'Flannel Shirt', category: 'clothes', price: 279, condition: 'Used', image: px('934070') },

  // Pants (10)
  { id: 'p1', title: 'Denim Jeans - Slim', category: 'clothes', price: 799, condition: 'Like New', image: px('1598507'), trending: true },
  { id: 'p2', title: 'Chinos - Khaki', category: 'clothes', price: 699, condition: 'Used', image: px('1598505') },
  { id: 'p3', title: 'Track Pants', category: 'clothes', price: 349, condition: 'Like New', image: px('2827400') },
  { id: 'p4', title: 'Formal Trousers', category: 'clothes', price: 599, condition: 'Used', image: px('1027130') },
  { id: 'p5', title: 'Cargo Pants', category: 'clothes', price: 499, condition: 'Used', image: px('2766408') },
  { id: 'p6', title: 'Shorts', category: 'clothes', price: 199, condition: 'Used', image: px('1598508') },
  { id: 'p7', title: 'Joggers', category: 'clothes', price: 299, condition: 'Like New', image: px('2681751') },
  { id: 'p8', title: 'Formal Pants - Black', category: 'clothes', price: 649, condition: 'Used', image: px('1306246') },
  { id: 'p9', title: 'Linen Pants', category: 'clothes', price: 549, condition: 'Like New', image: px('1127000') },
  { id: 'p10', title: 'Stretch Pants', category: 'clothes', price: 429, condition: 'Used', image: px('4210866') },

  // Jackets (10)
  { id: 'j1', title: 'Winter Jacket - Puffer', category: 'clothes', price: 1299, condition: 'Like New', image: '/images/banner-jackets.jpg', discounted: true },
  { id: 'j2', title: 'Leather Jacket', category: 'clothes', price: 2200, condition: 'Used', image: px('1124468') },
  { id: 'j3', title: 'Denim Jacket', category: 'clothes', price: 999, condition: 'Used', image: px('1619697') },
  { id: 'j4', title: 'Blazer', category: 'clothes', price: 1499, condition: 'Like New', image: px('2787341') },
  { id: 'j5', title: 'Rain Jacket', category: 'clothes', price: 799, condition: 'Used', image: px('1103828') },
  { id: 'j6', title: 'Bomber Jacket', category: 'clothes', price: 899, condition: 'Used', image: px('842979') },
  { id: 'j7', title: 'Hooded Jacket', category: 'clothes', price: 699, condition: 'Used', image: px('1183266') },
  { id: 'j8', title: 'Fleece Jacket', category: 'clothes', price: 499, condition: 'Used', image: px('325876') },
  { id: 'j9', title: 'Windcheater', category: 'clothes', price: 399, condition: 'Used', image: px('1036856') },
  { id: 'j10', title: 'Softshell Jacket', category: 'clothes', price: 1099, condition: 'Like New', image: px('1040945') },

  // Kitchen Appliances (10)
  { id: 'k1', title: 'Microwave (20L)', category: 'kitchen_appliances', price: 2200, condition: 'Used', image: px('4686822'), trending: true },
  { id: 'k2', title: 'Electric Kettle', category: 'kitchen_appliances', price: 450, condition: 'Like New', image: '/images/cat-kitchen.jpg' },
  { id: 'k3', title: 'Mixer Grinder', category: 'kitchen_appliances', price: 1200, condition: 'Used', image: px('5591664') },
  { id: 'k4', title: 'Toaster', category: 'kitchen_appliances', price: 350, condition: 'Used', image: px('7936946') },
  { id: 'k5', title: 'Rice Cooker', category: 'kitchen_appliances', price: 900, condition: 'Used', image: px('4226893') },
  { id: 'k6', title: 'Blender', category: 'kitchen_appliances', price: 650, condition: 'Like New', image: px('5591663') },
  { id: 'k7', title: 'Hand Mixer', category: 'kitchen_appliances', price: 299, condition: 'Used', image: px('7937017') },
  { id: 'k8', title: 'Sandwich Maker', category: 'kitchen_appliances', price: 399, condition: 'Used', image: px('4686961') },
  { id: 'k9', title: 'Induction Cooktop', category: 'kitchen_appliances', price: 1499, condition: 'Like New', image: px('4226880') },
  { id: 'k10', title: 'Portable Gas Stove', category: 'kitchen_appliances', price: 799, condition: 'Used', image: px('4226860') },

  // Study Material (10)
  { id: 'b1', title: 'Calculus Textbook', category: 'study_material', price: 250, condition: 'Used', image: '/images/cat-study.jpg' },
  { id: 'b2', title: 'Physics Notes Bundle', category: 'study_material', price: 199, condition: 'Used', image: px('256520'), discounted: true },
  { id: 'b3', title: 'Chemistry Lab Manual', category: 'study_material', price: 150, condition: 'Used', image: '/images/banner-study.jpg' },
  { id: 'b4', title: 'Programming Textbook', category: 'study_material', price: 399, condition: 'Used', image: px('1181671') },
  { id: 'b5', title: 'Reference Guide - English', category: 'study_material', price: 120, condition: 'Used', image: px('5676744') },
  { id: 'b6', title: 'Exam Question Papers - Bundle', category: 'study_material', price: 99, condition: 'Used', image: px('4855373') },
  { id: 'b7', title: 'Notebooks Pack (10)', category: 'study_material', price: 250, condition: 'New', image: px('3807755') },
  { id: 'b8', title: 'Sketchbook', category: 'study_material', price: 180, condition: 'Used', image: px('3807657') },
  { id: 'b9', title: 'Lab Coat', category: 'study_material', price: 350, condition: 'Used', image: px('4033148') },
  { id: 'b10', title: 'Drawing Kit', category: 'study_material', price: 299, condition: 'Used', image: px('1047540') },

  // Beddings (10)
  { id: 'bd1', title: 'Single Bed Sheet', category: 'beddings', price: 399, condition: 'New', image: '/images/cat-beddings.jpg' },
  { id: 'bd2', title: 'Pillow Set', category: 'beddings', price: 299, condition: 'New', image: px('1034584') },
  { id: 'bd3', title: 'Comforter', category: 'beddings', price: 899, condition: 'Used', image: px('1545590') },
  { id: 'bd4', title: 'Blanket', category: 'beddings', price: 499, condition: 'Used', image: px('212269') },
  { id: 'bd5', title: 'Mattress Topper', category: 'beddings', price: 1299, condition: 'Like New', image: px('27671434') },
  { id: 'bd6', title: 'Bed Runner', category: 'beddings', price: 199, condition: 'New', image: px('6969868') },
  { id: 'bd7', title: 'Duvet Cover', category: 'beddings', price: 599, condition: 'Used', image: px('1909791') },
  { id: 'bd8', title: 'Bedsheet Set (2)', category: 'beddings', price: 799, condition: 'New', image: px('3757055') },
  { id: 'bd9', title: 'Bolster Cover', category: 'beddings', price: 149, condition: 'New', image: px('6969880') },
  { id: 'bd10', title: 'Mattress Protector', category: 'beddings', price: 399, condition: 'New', image: px('4846514') },
];

export const categories = [
  { id: 'c1', name: 'furniture', image: '/images/cat-furniture.jpg' },
  { id: 'c2', name: 'clothes', image: '/images/cat-clothes.jpg' },
  { id: 'c3', name: 'electronics', image: '/images/cat-electronics.jpg' },
  { id: 'c4', name: 'kitchen_appliances', image: '/images/cat-kitchen.jpg' },
  { id: 'c5', name: 'study_material', image: '/images/cat-study.jpg' },
  { id: 'c6', name: 'beddings', image: '/images/cat-beddings.jpg' },
  { id: 'c7', name: 'wearables', image: '/images/cat-wearables.jpg' },
  { id: 'c8', name: 'home_decor', image: '/images/cat-home-decor.jpg' },
];

export default products;
