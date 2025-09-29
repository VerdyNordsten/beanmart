# Roast & Relish - Premium Coffee E-Commerce Platform

Welcome to the Roast & Relish e-commerce platform! This is a modern, responsive coffee shop application built with Next.js, Clerk for authentication, and Supabase for database management.

## 🚀 Features

- **Product Catalog**: Browse and search premium coffee products
- **Shopping Cart**: Add, remove, and update items in your cart
- **Secure Checkout**: Complete purchases with manual payment verification
- **User Authentication**: Powered by Clerk (sign up, sign in, profile)
- **Admin Panel**: Manage products, orders, and customers
- **Responsive Design**: Works on all device sizes
- **Modern UI**: Beautiful, intuitive interface

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 (App Router)
- **UI Framework**: shadcn/ui with Tailwind CSS
- **Authentication**: Clerk
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS with custom components
- **Type Safety**: TypeScript

## 📁 Project Structure

```
├── app/                    # Next.js app router pages
│   ├── (auth)/            # Authentication pages
│   ├── admin/             # Admin panel pages
│   ├── products/          # Product pages
│   ├── cart/              # Shopping cart page
│   ├── checkout/          # Checkout flow
│   ├── profile/           # User profile
│   └── ...                # Other pages
├── components/            # Reusable React components
│   ├── ui/               # Base UI components (buttons, cards, etc.)
│   ├── storefront/       # Storefront-specific components
│   ├── admin/            # Admin panel components
│   └── shared/           # Components used across the app
├── lib/                  # Utility functions and services
│   ├── api/              # API client and service functions
│   ├── db/               # Database client and queries
│   ├── services/         # Business logic services
│   ├── utils.ts          # General utility functions
│   └── constants.ts      # App constants
├── stores/               # Global state stores (e.g. cart)
├── types/                # TypeScript type definitions
└── public/               # Static assets
```

## 🏗️ Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd clerk-nextjs-app-quickstart
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory with:
   ```env
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=<your_clerk_publishable_key>
   CLERK_SECRET_KEY=<your_clerk_secret_key>
   NEXT_PUBLIC_SUPABASE_URL=<your_supabase_url>
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<your_supabase_anon_key>
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```
   
   Your app will be available at http://localhost:3000

## 🧪 Running Tests

```bash
npm run test
```

## 🚀 Deployment

This app is ready for deployment on Vercel, Netlify, or any Node.js hosting platform.

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for more details.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support, please contact [support@roastandrelish.com](mailto:support@roastandrelish.com) or open an issue on GitHub.