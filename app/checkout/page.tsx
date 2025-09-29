'use client';

'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/stores/cart';
import { ArrowLeft, CreditCard, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { createOrder } from '@/lib/db/services';
import { useAuth } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const { cart, dispatch } = useCart();
  const router = useRouter();
  const [shippingInfo, setShippingInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'United States',
  });
  const [paymentMethod, setPaymentMethod] = useState('bank-transfer');
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setShippingInfo(prev => ({ ...prev, [name]: value }));
  };

  const { userId } = useAuth();

  const handlePlaceOrder = async () => {
    if (!shippingInfo.firstName || !shippingInfo.email) {
      alert('Please fill in all required fields');
      return;
    }

    setLoading(true);

    try {
      // Create the shipping address object
      const shippingAddress = {
        street_address: shippingInfo.address,
        city: shippingInfo.city,
        state_province: shippingInfo.state,
        postal_code: shippingInfo.postalCode,
        country: shippingInfo.country
      };

      // Create the order in the database
      const orderData = {
        user_id: userId || undefined, // Will be undefined for guest checkout
        total_amount: cart.subtotal + cart.subtotal * 0.08, // subtotal + tax
        shipping_address: shippingAddress,
        customer_email: shippingInfo.email
      };

      const order = await createOrder(orderData);

      // In a real app, we would also create order_items records
      // and potentially send a confirmation email

      // Clear the cart after order
      dispatch({ type: 'CLEAR_CART' });

      // Show success message
      setOrderPlaced(true);
      alert('Order placed successfully! Please complete the payment using the bank details shown.');
      
      // Redirect to order confirmation page after a delay
      setTimeout(() => {
        router.push(`/order-confirmation/${order.id}`);
      }, 2000);
      
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Error placing order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (orderPlaced) {
    return (
      <div className="container mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="mx-auto bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mb-6">
            <div className="text-4xl text-green-600 font-bold">✓</div>
          </div>
          <h1 className="text-3xl font-bold text-amber-900 mb-4">Order Placed Successfully!</h1>
          <p className="text-lg text-muted-foreground mb-6">
            Your order has been received and is pending payment confirmation.
          </p>
          <p className="mb-8 max-w-md mx-auto">
            Please complete your payment using the bank transfer details provided below. 
            Your order will be processed once payment is confirmed.
          </p>
          <Link href="/">
            <Button className="bg-amber-600 hover:bg-amber-700">Continue Shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  const tax = cart.subtotal * 0.08;
  const total = cart.subtotal + tax;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Link href="/cart" className="flex items-center text-amber-600 hover:text-amber-800 mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Return to Cart
        </Link>
        <h1 className="text-3xl font-bold text-amber-900">Checkout</h1>
        <p className="text-muted-foreground mt-2">Complete your purchase with our secure checkout</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Shipping Information */}
        <div>
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-amber-900">Shipping Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName" className="text-amber-800">First Name</Label>
                  <Input 
                    id="firstName" 
                    name="firstName" 
                    value={shippingInfo.firstName} 
                    onChange={handleInputChange} 
                    required 
                    className="border-amber-200 focus:border-amber-500 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <Label htmlFor="lastName" className="text-amber-800">Last Name</Label>
                  <Input 
                    id="lastName" 
                    name="lastName" 
                    value={shippingInfo.lastName} 
                    onChange={handleInputChange} 
                    required 
                    className="border-amber-200 focus:border-amber-500 focus:ring-amber-500"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="email" className="text-amber-800">Email</Label>
                <Input 
                  id="email" 
                  name="email" 
                  type="email" 
                  value={shippingInfo.email} 
                  onChange={handleInputChange} 
                  required 
                  className="border-amber-200 focus:border-amber-500 focus:ring-amber-500"
                />
              </div>
              <div>
                <Label htmlFor="address" className="text-amber-800">Address</Label>
                <Input 
                  id="address" 
                  name="address" 
                  value={shippingInfo.address} 
                  onChange={handleInputChange} 
                  required 
                  className="border-amber-200 focus:border-amber-500 focus:ring-amber-500"
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="city" className="text-amber-800">City</Label>
                  <Input 
                    id="city" 
                    name="city" 
                    value={shippingInfo.city} 
                    onChange={handleInputChange} 
                    required 
                    className="border-amber-200 focus:border-amber-500 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <Label htmlFor="state" className="text-amber-800">State</Label>
                  <Input 
                    id="state" 
                    name="state" 
                    value={shippingInfo.state} 
                    onChange={handleInputChange} 
                    required 
                    className="border-amber-200 focus:border-amber-500 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <Label htmlFor="postalCode" className="text-amber-800">ZIP Code</Label>
                  <Input 
                    id="postalCode" 
                    name="postalCode" 
                    value={shippingInfo.postalCode} 
                    onChange={handleInputChange} 
                    required 
                    className="border-amber-200 focus:border-amber-500 focus:ring-amber-500"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="country" className="text-amber-800">Country</Label>
                <Input 
                  id="country" 
                  name="country" 
                  value={shippingInfo.country} 
                  onChange={handleInputChange} 
                  required 
                  className="border-amber-200 focus:border-amber-500 focus:ring-amber-500"
                />
              </div>
            </CardContent>
          </Card>

          {/* Payment Method */}
          <Card className="mt-6 border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-amber-900">Payment Method</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-4 border border-amber-200 rounded-lg hover:bg-amber-50 transition-colors">
                  <input
                    type="radio"
                    id="bank-transfer"
                    name="paymentMethod"
                    checked={paymentMethod === 'bank-transfer'}
                    onChange={() => setPaymentMethod('bank-transfer')}
                    className="h-4 w-4 text-amber-600 focus:ring-amber-500"
                  />
                  <div className="flex items-center">
                    <CreditCard className="mr-2 h-5 w-5 text-amber-600" />
                    <Label htmlFor="bank-transfer" className="text-amber-800">
                      Bank Transfer (Manual Payment)
                    </Label>
                  </div>
                </div>
                
                {paymentMethod === 'bank-transfer' && (
                  <div className="mt-4 p-4 bg-gradient-to-r from-amber-50 to-amber-100 border border-amber-200 rounded-lg">
                    <h4 className="font-semibold text-amber-800 mb-2">Payment Instructions:</h4>
                    <p className="mb-3 text-amber-700">Please transfer the total amount to our bank account:</p>
                    <div className="bg-white p-4 rounded-lg border border-amber-300 mb-3">
                      <p className="font-mono text-amber-900">Bank: Coffee Shop Financial</p>
                      <p className="font-mono text-amber-900">Account: 1234567890</p>
                      <p className="font-mono text-amber-900">Routing: 987654321</p>
                      <p className="font-mono mt-2 text-amber-900">Reference: #{Date.now().toString().slice(-6)}</p>
                    </div>
                    <p className="text-sm text-amber-700">
                      After completing your transfer, please keep the receipt for your records. 
                      Your order will be processed once payment is confirmed.
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Order Summary */}
        <div>
          <Card className="border-0 shadow-lg h-fit sticky top-8">
            <CardHeader>
              <CardTitle className="text-amber-900">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {cart.items.map((item) => (
                <div key={item.variant.id} className="flex justify-between items-center pb-3 border-b border-amber-100 last:border-0 last:pb-0">
                  <div>
                    <p className="font-medium text-amber-900">{item.product.name}</p>
                    <p className="text-sm text-muted-foreground">{item.variant.name}</p>
                    <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-medium text-amber-700">${(item.variant.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
              
              <div className="pt-4 space-y-3">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${cart.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-3 border-t border-amber-200">
                  <span>Total</span>
                  <span className="text-amber-700">${total.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white py-6 text-lg"
                onClick={handlePlaceOrder}
                disabled={!shippingInfo.firstName || !shippingInfo.email || loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  'Place Order'
                )}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}