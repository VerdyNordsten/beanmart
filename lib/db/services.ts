import { supabase } from './client';
import { Product, ProductVariant, ProductImage, Category, Order, OrderItem, Address, UserProfile } from '@/types';

// Product services
export async function getProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select(`
      id, 
      name, 
      slug, 
      description, 
      category_id, 
      is_active, 
      created_at, 
      updated_at
    `)
    .eq('is_active', true);

  if (error) throw new Error(error.message);
  return data || [];
}

export async function getProductById(id: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from('products')
    .select(`
      id, 
      name, 
      slug, 
      description, 
      category_id, 
      is_active, 
      created_at, 
      updated_at
    `)
    .eq('id', id)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null; // No rows found
    throw new Error(error.message);
  }
  return data;
}

export async function getProductVariants(productId: string): Promise<ProductVariant[]> {
  const { data, error } = await supabase
    .from('product_variants')
    .select('id, product_id, name, price, sku, stock_quantity, created_at')
    .eq('product_id', productId)
    .order('price', { ascending: true });

  if (error) throw new Error(error.message);
  return data || [];
}

export async function getProductImages(productId: string): Promise<ProductImage[]> {
  const { data, error } = await supabase
    .from('product_images')
    .select('id, product_id, image_url, alt_text, display_order')
    .eq('product_id', productId)
    .order('display_order', { ascending: true });

  if (error) throw new Error(error.message);
  return data || [];
}

// Category services
export async function getCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from('categories')
    .select('id, name, slug, description, created_at')
    .order('name');

  if (error) throw new Error(error.message);
  return data || [];
}

// Order services
export async function createOrder(orderData: {
  user_id?: string;
  total_amount: number;
  shipping_address: any;
  customer_email: string;
}): Promise<Order> {
  const { data, error } = await supabase
    .from('orders')
    .insert([orderData])
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function getOrderById(id: string): Promise<Order | null> {
  const { data, error } = await supabase
    .from('orders')
    .select(`
      id, 
      user_id, 
      status, 
      total_amount, 
      shipping_address, 
      customer_email, 
      tracking_number, 
      created_at, 
      updated_at
    `)
    .eq('id', id)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null; // No rows found
    throw new Error(error.message);
  }
  return data;
}

export async function getOrdersByUserId(userId: string): Promise<Order[]> {
  const { data, error } = await supabase
    .from('orders')
    .select(`
      id, 
      user_id, 
      status, 
      total_amount, 
      shipping_address, 
      customer_email, 
      tracking_number, 
      created_at, 
      updated_at
    `)
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return data || [];
}

// Address services
export async function getAddressesByUserId(userId: string): Promise<Address[]> {
  const { data, error } = await supabase
    .from('addresses')
    .select('id, user_id, street_address, city, state_province, postal_code, country, is_default_shipping, created_at')
    .eq('user_id', userId)
    .order('is_default_shipping', { ascending: false })
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return data || [];
}

export async function createAddress(addressData: Omit<Address, 'id' | 'created_at'>): Promise<Address> {
  const { data, error } = await supabase
    .from('addresses')
    .insert([addressData])
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

// User profile services
export async function getUserProfile(userId: string): Promise<UserProfile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('user_id, full_name, role, created_at')
    .eq('user_id', userId)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null; // No rows found
    throw new Error(error.message);
  }
  return data;
}

export async function updateUserProfile(userId: string, updateData: Partial<UserProfile>): Promise<UserProfile> {
  const { data, error } = await supabase
    .from('profiles')
    .update(updateData)
    .eq('user_id', userId)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

// Product management functions for admin
export async function createProduct(productData: Omit<Product, 'id' | 'created_at' | 'updated_at'>): Promise<Product> {
  const { data, error } = await supabase
    .from('products')
    .insert([productData])
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function updateProduct(productId: string, updateData: Partial<Product>): Promise<Product> {
  const { data, error } = await supabase
    .from('products')
    .update(updateData)
    .eq('id', productId)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function deleteProduct(productId: string): Promise<void> {
  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', productId);

  if (error) throw new Error(error.message);
}

// Product variant management functions for admin
export async function createProductVariant(variantData: Omit<ProductVariant, 'id' | 'created_at'>): Promise<ProductVariant> {
  const { data, error } = await supabase
    .from('product_variants')
    .insert([variantData])
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function updateProductVariant(variantId: string, updateData: Partial<ProductVariant>): Promise<ProductVariant> {
  const { data, error } = await supabase
    .from('product_variants')
    .update(updateData)
    .eq('id', variantId)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function deleteProductVariant(variantId: string): Promise<void> {
  const { error } = await supabase
    .from('product_variants')
    .delete()
    .eq('id', variantId);

  if (error) throw new Error(error.message);
}

// Category management functions for admin
export async function createCategory(categoryData: Omit<Category, 'id' | 'created_at'>): Promise<Category> {
  const { data, error } = await supabase
    .from('categories')
    .insert([categoryData])
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function updateCategory(categoryId: string, updateData: Partial<Category>): Promise<Category> {
  const { data, error } = await supabase
    .from('categories')
    .update(updateData)
    .eq('id', categoryId)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function deleteCategory(categoryId: string): Promise<void> {
  const { error } = await supabase
    .from('categories')
    .delete()
    .eq('id', categoryId);

  if (error) throw new Error(error.message);
}

// Order management functions for admin
export async function getAllOrders(): Promise<Order[]> {
  const { data, error } = await supabase
    .from('orders')
    .select(`
      id, 
      user_id, 
      status, 
      total_amount, 
      shipping_address, 
      customer_email, 
      tracking_number, 
      created_at, 
      updated_at
    `)
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return data || [];
}

export async function updateOrderStatus(orderId: string, status: string): Promise<Order> {
  const { data, error } = await supabase
    .from('orders')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', orderId)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function addTrackingNumber(orderId: string, trackingNumber: string): Promise<Order> {
  const { data, error } = await supabase
    .from('orders')
    .update({ tracking_number: trackingNumber })
    .eq('id', orderId)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}