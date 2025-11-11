export interface StreetFood {
  id: string;
  name: string;
  region: 'Asia' | 'Europe' | 'Latin America' | 'Middle East' | 'Africa';
  country: string;
  description: string;
  ingredients: string[];
  price: number;
  spicyLevel: number;
  popular: boolean;
  vegetarian: boolean;
  imageGradient: string;
}

export interface Sauce {
  id: string;
  name: string;
  origin: string;
  description: string;
  ingredients: string[];
  spicyLevel: number;
  pairsWith: string[];
  imageGradient: string;
}

export interface Complement {
  id: string;
  name: string;
  region: string;
  description: string;
  price: number;
  pairsWith: string[];
  imageGradient: string;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  type: 'food' | 'complement';
}
