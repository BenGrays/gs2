
export type Category = 'Rice Meals' | 'Beach Yam' | 'Soups' | 'Local Favorites' | 'Sides & Add-ons' | 'Drinks';

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  popular?: boolean;
}

export interface CartItem extends FoodItem {
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'admin';
}

export interface Booking {
  id: string;
  name: string;
  date: string;
  time: string;
  guests: number;
  status: 'pending' | 'confirmed';
}
