// Constants for the Roast & Relish e-commerce platform

// App constants
export const APP_NAME = 'Roast & Relish';
export const APP_DESCRIPTION = 'Premium coffee beans sourced from the finest farms around the world';
export const APP_VERSION = '1.0.0';

// Route constants
export const ROUTES = {
  HOME: '/',
  PRODUCTS: '/products',
  PRODUCT_DETAIL: (id: string) => `/products/${id}`,
  CART: '/cart',
  CHECKOUT: '/checkout',
  ORDER_CONFIRMATION: (id: string) => `/order-confirmation/${id}`,
  PROFILE: '/profile',
  ABOUT: '/about',
  CONTACT: '/contact',
  ADMIN: {
    DASHBOARD: '/admin',
    PRODUCTS: '/admin/products',
    PRODUCT_DETAIL: (id: string) => `/admin/products/${id}`,
    PRODUCT_EDIT: (id: string) => `/admin/products/${id}/edit`,
    ORDERS: '/admin/orders',
    ORDER_DETAIL: (id: string) => `/admin/orders/${id}`,
    CUSTOMERS: '/admin/customers',
    SETTINGS: '/admin/settings',
  },
} as const;

// API endpoints
export const API_ENDPOINTS = {
  PRODUCTS: '/api/products',
  CATEGORIES: '/api/categories',
  ORDERS: '/api/orders',
  USERS: '/api/users',
  ADDRESSES: '/api/addresses',
} as const;

// Storage keys
export const STORAGE_KEYS = {
  CART: 'roast_relish_cart',
  USER_PREFERENCES: 'roast_relish_user_preferences',
} as const;

// Default values
export const DEFAULT_VALUES = {
  TAX_RATE: 0.08, // 8%
  FREE_SHIPPING_THRESHOLD: 50, // Free shipping over $50
  ITEMS_PER_PAGE: 12,
} as const;

// Validation patterns
export const VALIDATION = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^\+?[\d\s\-\(\)]+$/,
  ZIP_CODE: /^\d{5}(-\d{4})?$/,
} as const;