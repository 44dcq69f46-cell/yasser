import { Complement } from '@/types';

export const complements: Complement[] = [
  {
    id: 'spring-rolls',
    name: 'Spring Rolls',
    region: 'Asia',
    description: 'Crispy fried rolls filled with vegetables and sometimes meat. Perfect appetizer or side dish for Asian street food.',
    price: 5.99,
    pairsWith: ['Pad Thai', 'Bánh Mì', 'Satay', 'Takoyaki'],
    imageGradient: 'from-yellow-300 via-amber-400 to-orange-500'
  },
  {
    id: 'edamame',
    name: 'Edamame',
    region: 'Asia',
    description: 'Steamed young soybeans in the pod, lightly salted. A healthy and delicious Japanese snack.',
    price: 4.50,
    pairsWith: ['Takoyaki', 'Satay', 'Pad Thai', 'Samosa'],
    imageGradient: 'from-green-300 via-green-400 to-emerald-500'
  },
  {
    id: 'plantain-chips',
    name: 'Plantain Chips',
    region: 'Latin America',
    description: 'Thinly sliced and fried plantains, seasoned with salt. Crispy and addictive Caribbean snack.',
    price: 4.99,
    pairsWith: ['Tacos al Pastor', 'Empanadas', 'Arepas', 'Ceviche'],
    imageGradient: 'from-yellow-400 via-amber-500 to-orange-600'
  },
  {
    id: 'yuca-fries',
    name: 'Yuca Fries',
    region: 'Latin America',
    description: 'Crispy fried cassava root, similar to french fries but with a unique texture. Popular throughout Latin America.',
    price: 5.50,
    pairsWith: ['Empanadas', 'Arepas', 'Ceviche', 'Tacos al Pastor'],
    imageGradient: 'from-yellow-200 via-amber-300 to-yellow-400'
  },
  {
    id: 'hummus',
    name: 'Hummus with Pita',
    region: 'Middle East',
    description: 'Creamy chickpea dip blended with tahini, lemon, and garlic, served with warm pita bread.',
    price: 6.99,
    pairsWith: ['Falafel', 'Shawarma', 'Döner Kebab', 'Manakish'],
    imageGradient: 'from-amber-200 via-yellow-300 to-amber-400'
  },
  {
    id: 'tabbouleh',
    name: 'Tabbouleh',
    region: 'Middle East',
    description: 'Fresh parsley salad with bulgur wheat, tomatoes, mint, and lemon dressing. Light and refreshing.',
    price: 5.99,
    pairsWith: ['Falafel', 'Shawarma', 'Döner Kebab', 'Brik'],
    imageGradient: 'from-green-300 via-lime-400 to-green-500'
  },
  {
    id: 'coleslaw',
    name: 'Coleslaw',
    region: 'Europe',
    description: 'Shredded cabbage salad with creamy dressing. Classic side for fried foods and sandwiches.',
    price: 3.99,
    pairsWith: ['Fish and Chips', 'Currywurst', 'Döner Kebab', 'Bunny Chow'],
    imageGradient: 'from-green-200 via-lime-300 to-green-400'
  },
  {
    id: 'mushy-peas',
    name: 'Mushy Peas',
    region: 'Europe',
    description: 'Traditional British side of marrowfat peas cooked until soft and mushy. Perfect with fish and chips.',
    price: 3.50,
    pairsWith: ['Fish and Chips', 'Currywurst', 'Brik', 'Samosa'],
    imageGradient: 'from-green-400 via-green-500 to-emerald-600'
  },
  {
    id: 'patatas-bravas',
    name: 'Patatas Bravas',
    region: 'Europe',
    description: 'Crispy fried potato cubes served with spicy tomato sauce and aioli. Spanish tapas favorite.',
    price: 6.50,
    pairsWith: ['Churros', 'Crêpe', 'Empanadas', 'Fish and Chips'],
    imageGradient: 'from-yellow-400 via-orange-500 to-red-600'
  },
  {
    id: 'pickle-plate',
    name: 'Pickle Plate',
    region: 'Middle East',
    description: 'Assorted pickled vegetables including cucumbers, turnips, and peppers. Essential Middle Eastern accompaniment.',
    price: 4.50,
    pairsWith: ['Shawarma', 'Falafel', 'Döner Kebab', 'Manakish'],
    imageGradient: 'from-green-400 via-lime-500 to-yellow-500'
  },
  {
    id: 'kimchi',
    name: 'Kimchi',
    region: 'Asia',
    description: 'Fermented Korean cabbage with chili, garlic, and ginger. Spicy, tangy, and probiotic-rich.',
    price: 5.50,
    pairsWith: ['Takoyaki', 'Satay', 'Bánh Mì', 'Samosa'],
    imageGradient: 'from-red-400 via-orange-500 to-red-600'
  },
  {
    id: 'guacamole',
    name: 'Guacamole & Chips',
    region: 'Latin America',
    description: 'Fresh avocado dip with lime, cilantro, and tomatoes, served with crispy tortilla chips.',
    price: 7.50,
    pairsWith: ['Tacos al Pastor', 'Empanadas', 'Arepas', 'Ceviche'],
    imageGradient: 'from-green-400 via-lime-500 to-green-600'
  },
  {
    id: 'pico-de-gallo',
    name: 'Pico de Gallo',
    region: 'Latin America',
    description: 'Fresh salsa made with diced tomatoes, onions, cilantro, jalapeños, and lime juice.',
    price: 4.50,
    pairsWith: ['Tacos al Pastor', 'Empanadas', 'Arepas', 'Ceviche'],
    imageGradient: 'from-red-400 via-orange-500 to-red-600'
  },
  {
    id: 'corn-ribs',
    name: 'Elote (Mexican Street Corn)',
    region: 'Latin America',
    description: 'Grilled corn on the cob slathered with mayo, cheese, chili powder, and lime. A Mexican street food classic.',
    price: 5.99,
    pairsWith: ['Tacos al Pastor', 'Empanadas', 'Arepas', 'Ceviche'],
    imageGradient: 'from-yellow-300 via-amber-400 to-orange-500'
  },
  {
    id: 'jollof-rice',
    name: 'Jollof Rice',
    region: 'Africa',
    description: 'West African rice dish cooked in tomato sauce with spices. Perfect side for grilled meats.',
    price: 6.99,
    pairsWith: ['Suya', 'Bunny Chow', 'Brik', 'Shawarma'],
    imageGradient: 'from-orange-500 via-red-600 to-red-700'
  },
  {
    id: 'fried-plantains',
    name: 'Fried Plantains',
    region: 'Africa',
    description: 'Sweet ripe plantains fried until caramelized. Popular throughout Africa and Latin America.',
    price: 5.50,
    pairsWith: ['Suya', 'Bunny Chow', 'Koshari', 'Arepas'],
    imageGradient: 'from-yellow-500 via-amber-600 to-orange-700'
  },
  {
    id: 'fattoush',
    name: 'Fattoush Salad',
    region: 'Middle East',
    description: 'Levantine bread salad with mixed greens, vegetables, and crispy pita chips in sumac dressing.',
    price: 6.50,
    pairsWith: ['Falafel', 'Shawarma', 'Döner Kebab', 'Manakish'],
    imageGradient: 'from-green-300 via-lime-400 to-yellow-500'
  },
  {
    id: 'sambal',
    name: 'Sambal with Crackers',
    region: 'Asia',
    description: 'Indonesian chili paste served with crispy prawn crackers. Spicy and addictive.',
    price: 4.99,
    pairsWith: ['Satay', 'Pad Thai', 'Bánh Mì', 'Takoyaki'],
    imageGradient: 'from-red-500 via-orange-600 to-red-700'
  }
];
