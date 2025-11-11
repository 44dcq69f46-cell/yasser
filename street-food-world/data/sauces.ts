import { Sauce } from '@/types';

export const sauces: Sauce[] = [
  {
    id: 'sriracha',
    name: 'Sriracha',
    origin: 'Thailand',
    description: 'Hot chili sauce made from chili peppers, distilled vinegar, garlic, sugar, and salt. Named after the coastal city of Si Racha in Thailand.',
    ingredients: ['Chili peppers', 'Vinegar', 'Garlic', 'Sugar', 'Salt'],
    spicyLevel: 3,
    pairsWith: ['Pad Thai', 'Bánh Mì', 'Tacos al Pastor', 'Falafel'],
    imageGradient: 'from-red-500 via-red-600 to-red-700'
  },
  {
    id: 'tahini',
    name: 'Tahini Sauce',
    origin: 'Middle East',
    description: 'Creamy sauce made from ground sesame seeds, lemon juice, and garlic. Essential for falafel and shawarma.',
    ingredients: ['Sesame seeds', 'Lemon juice', 'Garlic', 'Water', 'Salt'],
    spicyLevel: 0,
    pairsWith: ['Falafel', 'Shawarma', 'Döner Kebab', 'Manakish'],
    imageGradient: 'from-amber-200 via-yellow-300 to-amber-400'
  },
  {
    id: 'chimichurri',
    name: 'Chimichurri',
    origin: 'Argentina',
    description: 'Vibrant green sauce made with parsley, oregano, garlic, olive oil, and vinegar. Perfect for grilled meats.',
    ingredients: ['Parsley', 'Oregano', 'Garlic', 'Olive oil', 'Red wine vinegar', 'Red pepper flakes'],
    spicyLevel: 2,
    pairsWith: ['Empanadas', 'Tacos al Pastor', 'Suya', 'Satay'],
    imageGradient: 'from-green-400 via-green-500 to-emerald-600'
  },
  {
    id: 'peanut-sauce',
    name: 'Peanut Sauce',
    origin: 'Indonesia',
    description: 'Rich, creamy sauce made from ground peanuts, coconut milk, soy sauce, and spices. Classic accompaniment for satay.',
    ingredients: ['Peanuts', 'Coconut milk', 'Soy sauce', 'Lime juice', 'Brown sugar', 'Chili', 'Garlic'],
    spicyLevel: 2,
    pairsWith: ['Satay', 'Pad Thai', 'Bánh Mì', 'Samosa'],
    imageGradient: 'from-amber-600 via-orange-700 to-red-800'
  },
  {
    id: 'tzatziki',
    name: 'Tzatziki',
    origin: 'Greece',
    description: 'Cool and refreshing yogurt-based sauce with cucumber, garlic, and dill. Perfect for kebabs and grilled meats.',
    ingredients: ['Greek yogurt', 'Cucumber', 'Garlic', 'Dill', 'Lemon juice', 'Olive oil', 'Salt'],
    spicyLevel: 0,
    pairsWith: ['Döner Kebab', 'Shawarma', 'Falafel', 'Fish and Chips'],
    imageGradient: 'from-white via-green-100 to-green-200'
  },
  {
    id: 'harissa',
    name: 'Harissa',
    origin: 'Tunisia',
    description: 'Fiery North African chili paste made with roasted red peppers, spices, and olive oil. Adds intense heat and flavor.',
    ingredients: ['Red chili peppers', 'Garlic', 'Cumin', 'Coriander', 'Caraway', 'Olive oil', 'Lemon juice'],
    spicyLevel: 5,
    pairsWith: ['Brik', 'Shawarma', 'Falafel', 'Koshari'],
    imageGradient: 'from-red-600 via-red-700 to-orange-800'
  },
  {
    id: 'salsa-verde',
    name: 'Salsa Verde',
    origin: 'Mexico',
    description: 'Tangy green sauce made from tomatillos, green chilies, cilantro, and lime. Essential for tacos and Mexican street food.',
    ingredients: ['Tomatillos', 'Green chilies', 'Cilantro', 'Onion', 'Garlic', 'Lime juice', 'Salt'],
    spicyLevel: 2,
    pairsWith: ['Tacos al Pastor', 'Empanadas', 'Arepas', 'Ceviche'],
    imageGradient: 'from-lime-400 via-green-500 to-emerald-600'
  },
  {
    id: 'gochujang',
    name: 'Gochujang',
    origin: 'South Korea',
    description: 'Fermented Korean chili paste with a sweet, savory, and spicy flavor. Made from red chili, glutinous rice, and fermented soybeans.',
    ingredients: ['Red chili powder', 'Glutinous rice', 'Fermented soybeans', 'Salt', 'Malt syrup'],
    spicyLevel: 3,
    pairsWith: ['Takoyaki', 'Satay', 'Bánh Mì', 'Samosa'],
    imageGradient: 'from-red-700 via-red-800 to-orange-900'
  },
  {
    id: 'aioli',
    name: 'Garlic Aioli',
    origin: 'Spain',
    description: 'Creamy garlic mayonnaise from the Mediterranean. Rich and flavorful, perfect for dipping or spreading.',
    ingredients: ['Garlic', 'Egg yolks', 'Olive oil', 'Lemon juice', 'Salt', 'Dijon mustard'],
    spicyLevel: 0,
    pairsWith: ['Fish and Chips', 'Churros', 'Empanadas', 'Crêpe'],
    imageGradient: 'from-yellow-100 via-amber-200 to-yellow-300'
  },
  {
    id: 'tamarind-chutney',
    name: 'Tamarind Chutney',
    origin: 'India',
    description: 'Sweet and tangy sauce made from tamarind pulp, jaggery, and spices. Popular condiment for Indian street food.',
    ingredients: ['Tamarind', 'Jaggery', 'Cumin', 'Ginger', 'Red chili powder', 'Salt'],
    spicyLevel: 1,
    pairsWith: ['Samosa', 'Pad Thai', 'Satay', 'Bunny Chow'],
    imageGradient: 'from-amber-700 via-orange-800 to-red-900'
  },
  {
    id: 'mint-chutney',
    name: 'Mint Chutney',
    origin: 'India',
    description: 'Fresh and zesty green chutney made with mint, cilantro, green chilies, and yogurt. Cooling and flavorful.',
    ingredients: ['Mint leaves', 'Cilantro', 'Green chilies', 'Yogurt', 'Lemon juice', 'Cumin', 'Salt'],
    spicyLevel: 2,
    pairsWith: ['Samosa', 'Falafel', 'Shawarma', 'Bunny Chow'],
    imageGradient: 'from-green-300 via-green-400 to-emerald-500'
  },
  {
    id: 'curry-ketchup',
    name: 'Curry Ketchup',
    origin: 'Germany',
    description: 'Spiced ketchup with curry powder, creating the signature sauce for currywurst. Sweet, tangy, and mildly spicy.',
    ingredients: ['Ketchup', 'Curry powder', 'Paprika', 'Onion powder', 'Sugar', 'Worcestershire sauce'],
    spicyLevel: 1,
    pairsWith: ['Currywurst', 'Fish and Chips', 'Empanadas', 'Arepas'],
    imageGradient: 'from-orange-500 via-red-600 to-amber-700'
  },
  {
    id: 'aji-amarillo',
    name: 'Aji Amarillo Sauce',
    origin: 'Peru',
    description: 'Bright yellow Peruvian chili sauce with a fruity, medium heat. Essential for ceviche and Peruvian cuisine.',
    ingredients: ['Aji amarillo peppers', 'Garlic', 'Lime juice', 'Mayonnaise', 'Salt', 'Olive oil'],
    spicyLevel: 3,
    pairsWith: ['Ceviche', 'Empanadas', 'Arepas', 'Tacos al Pastor'],
    imageGradient: 'from-yellow-400 via-orange-500 to-amber-600'
  },
  {
    id: 'tonkatsu',
    name: 'Tonkatsu Sauce',
    origin: 'Japan',
    description: 'Sweet and savory Japanese sauce similar to Worcestershire. Perfect for fried foods and takoyaki.',
    ingredients: ['Worcestershire sauce', 'Ketchup', 'Soy sauce', 'Sugar', 'Mirin', 'Garlic'],
    spicyLevel: 0,
    pairsWith: ['Takoyaki', 'Satay', 'Fish and Chips', 'Samosa'],
    imageGradient: 'from-amber-800 via-orange-900 to-red-950'
  },
  {
    id: 'peri-peri',
    name: 'Peri-Peri Sauce',
    origin: 'Mozambique',
    description: 'Fiery African chili sauce made with bird\'s eye chilies, garlic, and lemon. Brings intense heat and flavor.',
    ingredients: ['Bird\'s eye chilies', 'Garlic', 'Lemon juice', 'Paprika', 'Oregano', 'Olive oil', 'Vinegar'],
    spicyLevel: 5,
    pairsWith: ['Suya', 'Bunny Chow', 'Shawarma', 'Satay'],
    imageGradient: 'from-red-600 via-orange-700 to-red-800'
  }
];
