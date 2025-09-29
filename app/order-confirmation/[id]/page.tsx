'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Package, CheckCircle, CreditCard, MapPin, Calendar } from 'lucide-react';

export default function OrderConfirmationPage({ params }: { params: Promise<{ id: string }> }) {
  const [order, setOrder] = useState<any>(null);
  const [orderId, setOrderId] = useState<string | null>(null);

  useEffect(() => {
    // Resolve the params promise
    const resolveParams = async () => {
      const resolvedParams = await params;
      setOrderId(resolvedParams.id);
    };
    
    resolveParams();
  }, [params]);

  useEffect(() => {
    // In a real app, this would fetch order details from the database
    // For now, we'll use mock data
    setOrder({
      id: orderId,
      status: 'pending_payment',
      total_amount: 89.99,
      created_at: new Date().toISOString(),
      shipping_address: {
        street_address: '123 Main St',
        city: 'New York',
        state_province: 'NY',
        postal_code: '10001',
        country: 'USA'
      },
      items: [
        {
          name: 'Ethiopian Single Origin',
          variant: '500g / Whole Bean',
          quantity: 2,
          price: 34.99,
        },
        {
          name: 'Colombian Medium Roast',
          variant: '250g / Whole Bean',
          quantity: 1,
          price: 16.99,
        }
      ]
    });
  }, [orderId]);

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-8 flex justify-center items-center h-64">
        <p>Loading order details...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-2">Order Confirmed!</h1>
          <p className="text-muted-foreground">Thank you for your order</p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Order Details</CardTitle>
              <Badge className="bg-amber-100 text-amber-800 capitalize">
                {order.status.replace('_', ' ')}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-sm text-muted-foreground">Order Number</p>
                <p className="font-medium">#{order.id}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Date</p>
                <p className="font-medium">{new Date(order.created_at).toLocaleDateString()}</p>
              </div>
            </div>

            <div className="space-y-4">
              {order.items.map((item: any, index: number) => (
                <div key={index} className="flex justify-between items-center pb-4 border-b last:border-0 last:pb-0">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-muted-foreground">{item.variant}</p>
                    <p className="text-sm">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 space-y-2 mt-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${order.total_amount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-2 border-t">
                <span>Total</span>
                <span>${order.total_amount.toFixed(2)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <MapPin className="h-5 w-5 mr-2" />
              Shipping Address
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-medium">{order.shipping_address.street_address}</p>
            <p>{order.shipping_address.city}, {order.shipping_address.state_province} {order.shipping_address.postal_code}</p>
            <p>{order.shipping_address.country}</p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <CreditCard className="h-5 w-5 mr-2" />
              Payment Instructions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-amber-50 border border-amber-200 rounded-md p-4">
              <h4 className="font-semibold mb-2">Bank Transfer Required</h4>
              <p className="mb-2">Please transfer the total amount to our bank account:</p>
              <div className="bg-white p-4 rounded border mb-3">
                <p className="font-mono">Bank: Coffee Shop Financial</p>
                <p className="font-mono">Account: 1234567890</p>
                <p className="font-mono">Routing: 987654321</p>
                <p className="font-mono mt-2">Reference: #{order.id}</p>
              </div>
              <p className="text-sm text-muted-foreground">
                After completing your transfer, please keep the receipt for your records. 
                Your order will be processed once payment is confirmed.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/" className="flex-1">
            <Button variant="outline" className="w-full">
              Continue Shopping
            </Button>
          </Link>
          <Link href="/profile" className="flex-1">
            <Button className="w-full bg-amber-600 hover:bg-amber-700">
              View Order History
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}