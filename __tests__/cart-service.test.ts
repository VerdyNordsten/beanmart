// Test to verify cart functionality
import { describe, it, expect, beforeEach } from 'vitest';
import { 
  calculateSubtotal, 
  calculateTax, 
  calculateTotal, 
  addItemToCart, 
  removeItemFromCart, 
  updateItemQuantity, 
  clearCart 
} from '@/lib/services/cart';
import { Cart, CartItem } from '@/types';

describe('Cart Service', () => {
  const mockCartItem: CartItem = {
    variant: {
      id: 'v1',
      product_id: 'p1',
      name: '250g / Whole Bean',
      price: 18.99,
      sku: 'ESO-250-WB',
      stock_quantity: 50,
      created_at: '2025-01-01T00:00:00Z'
    },
    quantity: 1,
    product: {
      id: 'p1',
      name: 'Ethiopian Single Origin',
      slug: 'ethiopian-single-origin',
      description: { content: 'Bright and floral with notes of bergamot and lemon' },
      category_id: '1',
      is_active: true,
      created_at: '2025-01-01T00:00:00Z',
      updated_at: '2025-01-01T00:00:00Z'
    },
    images: []
  };

  let initialCart: Cart;

  beforeEach(() => {
    initialCart = { items: [], subtotal: 0 };
  });

  describe('calculateSubtotal', () => {
    it('should calculate subtotal correctly', () => {
      const items = [mockCartItem];
      const subtotal = calculateSubtotal(items);
      expect(subtotal).toBe(18.99);
    });

    it('should calculate subtotal with multiple items', () => {
      const items = [
        { ...mockCartItem, quantity: 2 },
        { ...mockCartItem, quantity: 1, variant: { ...mockCartItem.variant, price: 15.99 } }
      ];
      const subtotal = calculateSubtotal(items);
      expect(subtotal).toBe(53.97); // (18.99 * 2) + (15.99 * 1)
    });

    it('should return 0 for empty items', () => {
      const subtotal = calculateSubtotal([]);
      expect(subtotal).toBe(0);
    });
  });

  describe('calculateTax', () => {
    it('should calculate tax correctly', () => {
      const tax = calculateTax(100);
      expect(tax).toBe(8); // 8% tax
    });

    it('should calculate tax with decimals', () => {
      const tax = calculateTax(18.99);
      expect(tax).toBeCloseTo(1.52); // 18.99 * 0.08
    });
  });

  describe('calculateTotal', () => {
    it('should calculate total with tax', () => {
      const total = calculateTotal(100);
      expect(total).toBe(108); // 100 + 8% tax
    });
  });

  describe('addItemToCart', () => {
    it('should add a new item to cart', () => {
      const newCart = addItemToCart(initialCart, mockCartItem);
      expect(newCart.items).toHaveLength(1);
      expect(newCart.items[0]).toEqual(mockCartItem);
      expect(newCart.subtotal).toBe(18.99);
    });

    it('should update quantity if item already exists', () => {
      const cartWithItem = addItemToCart(initialCart, mockCartItem);
      const updatedCart = addItemToCart(cartWithItem, { ...mockCartItem, quantity: 2 });
      
      expect(updatedCart.items).toHaveLength(1);
      expect(updatedCart.items[0].quantity).toBe(3); // 1 + 2
      expect(updatedCart.subtotal).toBe(56.97); // 18.99 * 3
    });
  });

  describe('removeItemFromCart', () => {
    it('should remove item from cart', () => {
      const cartWithItem = addItemToCart(initialCart, mockCartItem);
      const newCart = removeItemFromCart(cartWithItem, mockCartItem.variant.id);
      
      expect(newCart.items).toHaveLength(0);
      expect(newCart.subtotal).toBe(0);
    });
  });

  describe('updateItemQuantity', () => {
    it('should update item quantity', () => {
      const cartWithItem = addItemToCart(initialCart, mockCartItem);
      const updatedCart = updateItemQuantity(cartWithItem, mockCartItem.variant.id, 3);
      
      expect(updatedCart.items[0].quantity).toBe(3);
      expect(updatedCart.subtotal).toBe(56.97); // 18.99 * 3
    });

    it('should remove item if quantity is 0 or less', () => {
      const cartWithItem = addItemToCart(initialCart, mockCartItem);
      const updatedCart = updateItemQuantity(cartWithItem, mockCartItem.variant.id, 0);
      
      expect(updatedCart.items).toHaveLength(0);
      expect(updatedCart.subtotal).toBe(0);
    });
  });

  describe('clearCart', () => {
    it('should clear all items from cart', () => {
      const cartWithItem = addItemToCart(initialCart, mockCartItem);
      const clearedCart = clearCart();
      
      expect(clearedCart.items).toHaveLength(0);
      expect(clearedCart.subtotal).toBe(0);
    });
  });
});