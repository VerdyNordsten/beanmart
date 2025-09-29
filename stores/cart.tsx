'use client';

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Cart, CartItem } from '@/types';
import { 
  addItemToCart, 
  removeItemFromCart, 
  updateItemQuantity, 
  clearCart 
} from '@/lib/services/cart';

type CartAction =
  | { type: 'ADD_ITEM'; payload: CartItem }
  | { type: 'REMOVE_ITEM'; payload: { variantId: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { variantId: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_CART'; payload: Cart };

const cartReducer = (state: Cart, action: CartAction): Cart => {
  switch (action.type) {
    case 'ADD_ITEM':
      return addItemToCart(state, action.payload);
      
    case 'REMOVE_ITEM':
      return removeItemFromCart(state, action.payload.variantId);
      
    case 'UPDATE_QUANTITY':
      return updateItemQuantity(state, action.payload.variantId, action.payload.quantity);
      
    case 'CLEAR_CART':
      return clearCart();
      
    case 'SET_CART':
      return action.payload;
      
    default:
      return state;
  }
};

interface CartContextType {
  cart: Cart;
  dispatch: React.Dispatch<CartAction>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, dispatch] = useReducer(cartReducer, { items: [], subtotal: 0 });
  
  return (
    <CartContext.Provider value={{ cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};