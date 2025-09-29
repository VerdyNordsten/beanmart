// Cart service for the Roast & Relish e-commerce platform

import { Cart, CartItem } from '@/types';
import { DEFAULT_VALUES } from '@/lib/constants';

/**
 * Calculate the subtotal of a cart
 */
export const calculateSubtotal = (items: CartItem[]): number => {
  return items.reduce((total, item) => total + (item.variant.price * item.quantity), 0);
};

/**
 * Calculate tax for a cart
 */
export const calculateTax = (subtotal: number): number => {
  return subtotal * DEFAULT_VALUES.TAX_RATE;
};

/**
 * Calculate total for a cart including tax
 */
export const calculateTotal = (subtotal: number): number => {
  return subtotal + calculateTax(subtotal);
};

/**
 * Calculate total quantity of items in a cart
 */
export const calculateTotalQuantity = (items: CartItem[]): number => {
  return items.reduce((total, item) => total + item.quantity, 0);
};

/**
 * Format currency for display
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

/**
 * Add an item to the cart or update quantity if it already exists
 */
export const addItemToCart = (cart: Cart, item: CartItem): Cart => {
  const existingItemIndex = cart.items.findIndex(cartItem => cartItem.variant.id === item.variant.id);
  
  if (existingItemIndex >= 0) {
    const updatedItems = [...cart.items];
    updatedItems[existingItemIndex] = {
      ...updatedItems[existingItemIndex],
      quantity: updatedItems[existingItemIndex].quantity + item.quantity
    };
    
    return {
      items: updatedItems,
      subtotal: calculateSubtotal(updatedItems)
    };
  } else {
    const newItems = [...cart.items, item];
    return {
      items: newItems,
      subtotal: calculateSubtotal(newItems)
    };
  }
};

/**
 * Remove an item from the cart
 */
export const removeItemFromCart = (cart: Cart, variantId: string): Cart => {
  const filteredItems = cart.items.filter(item => item.variant.id !== variantId);
  return {
    items: filteredItems,
    subtotal: calculateSubtotal(filteredItems)
  };
};

/**
 * Update the quantity of an item in the cart
 */
export const updateItemQuantity = (cart: Cart, variantId: string, quantity: number): Cart => {
  if (quantity <= 0) {
    return removeItemFromCart(cart, variantId);
  }
  
  const updatedItems = cart.items.map(item => 
    item.variant.id === variantId
      ? { ...item, quantity }
      : item
  );
  
  return {
    items: updatedItems,
    subtotal: calculateSubtotal(updatedItems)
  };
};

/**
 * Clear all items from the cart
 */
export const clearCart = (): Cart => {
  return { items: [], subtotal: 0 };
};

/**
 * Check if cart is empty
 */
export const isCartEmpty = (cart: Cart): boolean => {
  return cart.items.length === 0;
};

/**
 * Get cart summary
 */
export const getCartSummary = (cart: Cart) => {
  const subtotal = cart.subtotal;
  const tax = calculateTax(subtotal);
  const total = calculateTotal(subtotal);
  const totalQuantity = calculateTotalQuantity(cart.items);
  
  return {
    subtotal,
    tax,
    total,
    totalQuantity,
    formatted: {
      subtotal: formatCurrency(subtotal),
      tax: formatCurrency(tax),
      total: formatCurrency(total),
    }
  };
};