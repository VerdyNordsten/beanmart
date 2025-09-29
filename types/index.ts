// User types
export type UserRole = 'customer' | 'admin';

export interface UserProfile {
  user_id: string;
  full_name?: string;
  role: UserRole;
  created_at: string;
}

// Product types
export interface Product {
  id: string;
  name: string;
  slug: string;
  description?: any; // JSONB type
  category_id?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProductVariant {
  id: string;
  product_id: string;
  name: string;
  price: number;
  sku?: string;
  stock_quantity: number;
  created_at: string;
}

export interface ProductImage {
  id: string;
  product_id: string;
  image_url: string;
  alt_text?: string;
  display_order: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  created_at: string;
}

// Address types
export interface Address {
  id: string;
  user_id: string;
  street_address: string;
  city: string;
  state_province?: string;
  postal_code: string;
  country: string;
  is_default_shipping?: boolean;
  created_at: string;
}

// Order types
export type OrderStatus = 'pending_payment' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  user_id?: string; // Optional for guest checkout
  status: OrderStatus;
  total_amount: number;
  shipping_address: any; // JSONB type
  customer_email: string;
  tracking_number?: string;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  variant_id: string;
  quantity: number;
  price_at_purchase: number;
}

// Cart types
export interface CartItem {
  variant: ProductVariant;
  quantity: number;
  product: Product;
  images: ProductImage[];
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
}