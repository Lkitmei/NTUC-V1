export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  badge?: string;
  badgeType?: 'red' | 'blue' | 'orange' | 'green' | 'gray';
  rating?: number;
  reviewsCount?: number;
  imageUrl: string;
  category: 'Flash Deals' | 'Recommended for you' | 'What\'s hot now';
  subCategory: string; // e.g. "Groceries", "Pharmacy", "Wholesale", etc.
  description: string;
  weight?: string;
  brand?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface PromoCode {
  code: string;
  discountType: 'percentage' | 'fixed';
  value: number;
  minSpend?: number;
  description: string;
}

export interface OrderDetails {
  id: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  paymentMethod: string;
  address: string;
  postalCode: string;
  timestamp: string;
}
