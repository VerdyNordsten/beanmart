Of course. Here is the complete, fully-detailed technical specification document, combining all previous information and integrating the revised schema and RLS policies for Clerk authentication.

-----

## **Technical Specification: "Roast & Relish" E-Commerce Platform**

  * **Version:** 1.1 (Clerk Integration)
  * **Date:** September 30, 2025
  * **Project Owner:** Store Owner / Admin
  * **Tech Stack:** Next.js (App Router), shadcn/ui, Clerk (Authentication), Supabase (Database & Storage)

### **1. Project Overview**

This document outlines the technical specifications for "Roast & Relish," a mobile-friendly, modern e-commerce website dedicated to selling coffee products. The platform will consist of a public-facing storefront for customers and a secure admin panel for managing products, orders, and customers. The initial version (MVP) will utilize a manual payment verification system and will be built for integration with Clerk for authentication.

### **2. Core Features**

#### **2.1. Customer-Facing Storefront**

  * **F1: Product Catalog & Discovery**
      * **Product Listing Page:** A grid or list view of all available coffee products.
      * **Filtering & Sorting:** Users can filter products by category (e.g., Single Origin, Blend), roast level (Light, Medium, Dark), and sort by price or name.
      * **Search:** A prominent search bar to find products by name or description.
  * **F2: Product Detail Page (PDP)**
      * **Image Gallery:** Multiple high-resolution images for each product.
      * **Product Information:** Detailed name, description, tasting notes, origin, price.
      * **Variant Selection:** Users can select product variants, such as grind size (Whole Bean, Espresso, French Press) and weight (250g, 500g, 1kg). The price should dynamically update based on the selection.
      * **"Add to Cart" Button:** Clear call-to-action to add the selected variant to the cart.
  * **F3: Shopping Cart**
      * A slide-over or dedicated page to view items added to the cart.
      * Ability to update item quantities or remove items.
      * A clear summary of the subtotal.
  * **F4: User Authentication (via Clerk)**
      * Secure sign-up and sign-in using email/password and social providers (e.g., Google, Facebook).
      * Password reset functionality.
      * User profile page to view order history and manage shipping addresses.
  * **F5: Checkout Process**
      * **Guest & Registered Checkout:** Allow users to check out as a guest or by logging into their account.
      * **Shipping Information:** Form to collect the customer's shipping address.
      * **Order Summary:** Final review of items, total cost, and shipping details.
      * **Manual Payment Instructions:** A clear, final step showing the bank account details for manual transfer and instructions to complete the payment. The order is placed in a "Pending Payment" state.
  * **F6: Order Management (for Users)**
      * **Order History Page:** Logged-in users can view a list of their past and current orders with their status (e.g., Pending Payment, Processing, Shipped).
      * **Order Confirmation:** An automated email is sent to the user upon placing an order.

#### **2.2. Admin Panel**

  * **F7: Secure Admin Dashboard**
      * Protected route accessible only to users with an 'admin' role.
      * Dashboard providing a quick overview: recent orders, total sales, new customers.
  * **F8: Product Management (CRUD)**
      * Create, Read, Update, and Delete products.
      * Manage product details: name, SKU, description, price, categories.
      * Manage product variants (grind, weight) and their respective stock levels.
      * Upload and manage product images.
  * **F9: Order Management**
      * View a list of all orders, sortable and filterable by status.
      * View detailed information for a single order, including customer details, shipping address, and items purchased.
      * **Update Order Status:** Manually update the status of an order (`Pending Payment` -\> `Processing` -\> `Shipped` -\> `Delivered` / `Cancelled`). This is the core of the manual payment workflow.
  * **F10: Category Management**
      * Create, edit, and delete product categories.
  * **F11: User Management**
      * View a list of all registered customers.

### **3. Website Flow**

#### **3.1. New Customer Purchase Flow**

1.  **Landing:** User arrives on the homepage.
2.  **Browsing:** User navigates to the "Shop" page, filters by "Single Origin."
3.  **Selection:** User clicks on a product to view its detail page.
4.  **Configuration:** User selects "250g" and "Whole Bean" variant.
5.  **Add to Cart:** User clicks "Add to Cart."
6.  **Checkout:** User proceeds to checkout from the cart.
7.  **Authentication:** User signs up for a new account using Clerk's modal.
8.  **Shipping:** User fills in their shipping address.
9.  **Confirmation:** User reviews the order details.
10. **Payment:** User is presented with the final page containing bank transfer details and instructions.
11. **Place Order:** User clicks "Confirm Order."
      * The system creates an order in the database with the status `pending_payment`.
      * An email confirmation is sent to the customer.

#### **3.2. Admin Order Fulfillment Flow**

1.  **Notification:** Admin is aware of a new order (e.g., via email or by checking the panel).
2.  **Login:** Admin logs into the secure admin panel.
3.  **View Order:** Admin navigates to the "Orders" page and sees the new order with the `pending_payment` status.
4.  **Payment Verification:** Admin manually checks their bank account for the payment from the customer.
5.  **Update Status:** Once payment is confirmed, the admin finds the order and updates its status to `processing`.
6.  **Fulfillment:** Admin prepares and ships the package.
7.  **Complete Order:** Admin updates the order status to `shipped` and optionally adds a tracking number.

### **4. Database Schema (Supabase - PostgreSQL for Clerk)**

This schema is designed to work with Clerk authentication, where the `user_id` is a `TEXT` value provided by Clerk's JWT.

```sql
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
```

### **5. Security & Row Level Security (RLS)**

Security is enforced at the database level using Supabase's RLS. The policies inspect the JWT provided by Clerk to authorize data access, ensuring users can only access their own data while admins have broader permissions.

#### **Step 1: Create a Helper Function**

This SQL function securely checks the role of the currently logged-in user, which simplifies the policy definitions.

```sql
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
```

#### **Step 2: Define RLS Policies**

These policies must be applied to each specified table.

**For the `profiles` Table:**

```sql
-- Admins can view all profiles, users can only view their own.
CREATE POLICY "Users can view their own profile"
ON public.profiles FOR SELECT TO authenticated
USING (user_id = (select auth.jwt()->>'sub') OR get_my_role() = 'admin');

-- Users can update their own profile. Admins can update any.
CREATE POLICY "Users can update their own profile"
ON public.profiles FOR UPDATE TO authenticated
USING (user_id = (select auth.jwt()->>'sub') OR get_my_role() = 'admin');
```

**For the `orders` Table:**

```sql
-- Admins can view all orders, users can only view their own.
CREATE POLICY "Users can view their own orders"
ON public.orders FOR SELECT TO authenticated
USING (user_id = (select auth.jwt()->>'sub') OR get_my_role() = 'admin');

-- Users can only create orders for themselves.
CREATE POLICY "Users can create their own orders"
ON public.orders FOR INSERT TO authenticated
WITH CHECK (user_id = (select auth.jwt()->>'sub'));
```

**For the `addresses` Table:**

```sql
-- Admins can view all addresses, users can only view their own.
CREATE POLICY "Users can view their own addresses"
ON public.addresses FOR SELECT TO authenticated
USING (user_id = (select auth.jwt()->>'sub') OR get_my_role() = 'admin');

-- Users can only create addresses for themselves.
CREATE POLICY "Users can create their own addresses"
ON public.addresses FOR INSERT TO authenticated
WITH CHECK (user_id = (select auth.jwt()->>'sub'));

-- Users can only update their own addresses.
CREATE POLICY "Users can update their own addresses"
ON public.addresses FOR UPDATE TO authenticated
USING (user_id = (select auth.jwt()->>'sub'));

-- Users can only delete their own addresses.
CREATE POLICY "Users can delete their own addresses"
ON public.addresses FOR DELETE TO authenticated
USING (user_id = (select auth.jwt()->>'sub'));
```

**Important:** RLS must be enabled on the `profiles`, `orders`, and `addresses` tables in the Supabase dashboard for these policies to take effect.