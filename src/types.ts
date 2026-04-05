export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  isFeatured?: boolean;
  isBestSeller?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export type Page = 'home' | 'shop' | 'cart' | 'contact' | 'wishlist';
