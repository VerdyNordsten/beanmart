'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBasket } from 'lucide-react';
import Link from 'next/link';
import { useCart } from '@/stores/cart';

export default function CartPage() {
  const { cart, dispatch } = useCart();

  const updateQuantity = (variantId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      dispatch({ type: 'REMOVE_ITEM', payload: { variantId } });
    } else {
      dispatch({ 
        type: 'UPDATE_QUANTITY', 
        payload: { variantId, quantity: newQuantity } 
      });
    }
  };

  const removeFromCart = (variantId: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { variantId } });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Link href="/products" className="flex items-center text-amber-600 hover:text-amber-800 mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Continue Shopping
        </Link>
        <div className="flex items-center gap-3">
          <ShoppingBasket className="h-8 w-8 text-amber-600" />
          <h1 className="text-3xl font-bold">Your Cart</h1>
        </div>
        <p className="text-muted-foreground mt-2">
          {cart.items.length} {cart.items.length === 1 ? 'item' : 'items'} in your cart
        </p>
      </div>

      {cart.items.length === 0 ? (
        <div className="text-center py-12">
          <div className="mx-auto bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
            <ShoppingBasket className="h-8 w-8 text-amber-600" />
          </div>
          <h3 className="text-xl font-medium mb-2">Your cart is empty</h3>
          <p className="text-muted-foreground mb-6">Looks like you haven't added anything to your cart yet</p>
          <Link href="/products">
            <Button className="bg-amber-600 hover:bg-amber-700">Continue Shopping</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {cart.items.map((item) => (
                <Card key={item.variant.id} className="flex flex-col sm:flex-row border-0 shadow-sm hover:shadow-md transition-shadow">
                  {item.images[0] && (
                    <div className="w-full sm:w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden">
                      <img 
                        src={item.images[0].image_url} 
                        alt={item.images[0].alt_text || item.product.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex-1 flex flex-col p-4 sm:p-6">
                    <div className="flex-1">
                      <CardTitle className="text-lg text-amber-900">{item.product.name}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">{item.variant.name}</p>
                      <p className="text-lg font-bold mt-2 text-amber-700">${item.variant.price.toFixed(2)}</p>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-4 gap-3">
                      <div className="flex items-center border rounded-md">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => updateQuantity(item.variant.id, item.quantity - 1)}
                          className="h-8 w-8"
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="mx-2 w-8 text-center font-medium">{item.quantity}</span>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => updateQuantity(item.variant.id, item.quantity + 1)}
                          className="h-8 w-8"
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      <div className="flex items-center justify-between sm:justify-end gap-4">
                        <p className="font-bold text-amber-700">
                          ${(item.variant.price * item.quantity).toFixed(2)}
                        </p>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeFromCart(item.variant.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
          
          {/* Order Summary */}
          <div>
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-amber-900">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal ({cart.items.reduce((total, item) => total + item.quantity, 0)} items)</span>
                  <span className="font-medium">${cart.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-medium text-green-600">Free</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span className="font-medium">${(cart.subtotal * 0.08).toFixed(2)}</span>
                </div>
                <div className="border-t pt-4 flex justify-between text-lg font-bold border-amber-200">
                  <span>Total</span>
                  <span className="text-amber-700">${(cart.subtotal + cart.subtotal * 0.08).toFixed(2)}</span>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col gap-4">
                <Link href="/checkout" className="w-full">
                  <Button className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white py-6 text-lg">
                    Proceed to Checkout
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  className="w-full border-amber-600 text-amber-700 hover:bg-amber-50"
                  onClick={() => dispatch({ type: 'CLEAR_CART' })}
                >
                  Clear Cart
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}