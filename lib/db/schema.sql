-- Create custom ENUM types for reusable status/role fields
CREATE TYPE order_status AS ENUM ('pending_payment', 'processing', 'shipped', 'delivered', 'cancelled');
CREATE TYPE user_role AS ENUM ('customer', 'admin');

-- 1. `profiles` Table: Stores public user data and application-specific roles.
-- The user_id is the PRIMARY KEY and directly stores Clerk's user ID.
CREATE TABLE profiles (
  user_id TEXT PRIMARY KEY,
  full_name TEXT,
  role user_role DEFAULT 'customer' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. `categories` Table: For organizing products.
CREATE TABLE categories (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. `products` Table: The main product information.
CREATE TABLE products (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description JSONB, -- For rich text descriptions
  category_id BIGINT REFERENCES categories(id) ON DELETE SET NULL,
  is_active BOOLEAN DEFAULT TRUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. `product_variants` Table: Handles different weights, grinds, etc.
CREATE TABLE product_variants (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  name TEXT NOT NULL, -- e.g., "250g / Whole Bean"
  price NUMERIC(10, 2) NOT NULL,
  sku TEXT UNIQUE,
  stock_quantity INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. `product_images` Table: Allows multiple images per product.
CREATE TABLE product_images (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  alt_text TEXT,
  display_order INT DEFAULT 0
);

-- 6. `addresses` Table: Stores shipping addresses linked to a user profile.
CREATE TABLE addresses (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  user_id TEXT NOT NULL REFERENCES profiles(user_id) ON DELETE CASCADE,
  street_address TEXT NOT NULL,
  city TEXT NOT NULL,
  state_province TEXT,
  postal_code TEXT NOT NULL,
  country TEXT NOT NULL,
  is_default_shipping BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. `orders` Table: A record of each purchase.
CREATE TABLE orders (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  user_id TEXT REFERENCES profiles(user_id) ON DELETE SET NULL, -- Null if guest checkout
  status order_status DEFAULT 'pending_payment' NOT NULL,
  total_amount NUMERIC(10, 2) NOT NULL,
  shipping_address JSONB NOT NULL, -- Store a snapshot of the address
  customer_email TEXT NOT NULL, -- For guest checkout communication
  tracking_number TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. `order_items` Table: Links orders to the specific product variants purchased.
CREATE TABLE order_items (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  order_id BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  variant_id BIGINT NOT NULL REFERENCES product_variants(id),
  quantity INT NOT NULL CHECK (quantity > 0),
  price_at_purchase NUMERIC(10, 2) NOT NULL, -- Lock the price at time of order
  CONSTRAINT uq_order_variant UNIQUE (order_id, variant_id)
);

-- Helper function to get the role of the currently authenticated user
CREATE OR REPLACE FUNCTION get_my_role()
RETURNS user_role AS $$
DECLARE
  role user_role;
BEGIN
  SELECT p.role INTO role
  FROM public.profiles p
  WHERE p.user_id = (select auth.jwt()->>'sub');
  RETURN role;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- RLS Policies

-- For the `profiles` Table:
CREATE POLICY "Users can view their own profile"
ON public.profiles FOR SELECT TO authenticated
USING (user_id = (select auth.jwt()->>'sub') OR get_my_role() = 'admin');

CREATE POLICY "Users can update their own profile"
ON public.profiles FOR UPDATE TO authenticated
USING (user_id = (select auth.jwt()->>'sub') OR get_my_role() = 'admin');

-- For the `orders` Table:
CREATE POLICY "Users can view their own orders"
ON public.orders FOR SELECT TO authenticated
USING (user_id = (select auth.jwt()->>'sub') OR get_my_role() = 'admin');

CREATE POLICY "Users can create their own orders"
ON public.orders FOR INSERT TO authenticated
WITH CHECK (user_id = (select auth.jwt()->>'sub'));

-- For the `addresses` Table:
CREATE POLICY "Users can view their own addresses"
ON public.addresses FOR SELECT TO authenticated
USING (user_id = (select auth.jwt()->>'sub') OR get_my_role() = 'admin');

CREATE POLICY "Users can create their own addresses"
ON public.addresses FOR INSERT TO authenticated
WITH CHECK (user_id = (select auth.jwt()->>'sub'));

CREATE POLICY "Users can update their own addresses"
ON public.addresses FOR UPDATE TO authenticated
USING (user_id = (select auth.jwt()->>'sub'));

CREATE POLICY "Users can delete their own addresses"
ON public.addresses FOR DELETE TO authenticated
USING (user_id = (select auth.jwt()->>'sub'));

-- Enable RLS on tables that need it
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE addresses ENABLE ROW LEVEL SECURITY;