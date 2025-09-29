'use client';

import { useState, useEffect } from 'react';
import { useUser } from '@clerk/nextjs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  User,
  Mail,
  MapPin,
  Calendar,
  Package,
  CreditCard,
  Edit3
} from 'lucide-react';
import { Order } from '@/types';

// Mock data for user orders - in a real app this would come from an API
const mockOrders: Order[] = [
  {
    id: '1',
    user_id: 'user_123',
    status: 'delivered',
    total_amount: 89.99,
    shipping_address: {
      street_address: '123 Main St',
      city: 'New York',
      state_province: 'NY',
      postal_code: '10001',
      country: 'USA'
    },
    customer_email: 'user@example.com',
    created_at: '2025-01-15T10:30:00Z',
    updated_at: '2025-01-20T14:45:00Z'
  },
  {
    id: '2',
    user_id: 'user_123',
    status: 'shipped',
    total_amount: 124.50,
    shipping_address: {
      street_address: '123 Main St',
      city: 'New York',
      state_province: 'NY',
      postal_code: '10001',
      country: 'USA'
    },
    customer_email: 'user@example.com',
    tracking_number: 'TRK123456789',
    created_at: '2025-02-01T09:15:00Z',
    updated_at: '2025-02-03T16:20:00Z'
  },
  {
    id: '3',
    user_id: 'user_123',
    status: 'processing',
    total_amount: 67.25,
    shipping_address: {
      street_address: '123 Main St',
      city: 'New York',
      state_province: 'NY',
      postal_code: '10001',
      country: 'USA'
    },
    customer_email: 'user@example.com',
    created_at: '2025-02-10T11:45:00Z',
    updated_at: '2025-02-11T08:30:00Z'
  }
];

export default function ProfilePage() {
  const { user, isLoaded } = useUser();
  const [orders, setOrders] = useState<Order[]>(mockOrders);

  if (!isLoaded) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p>Loading...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p>You need to be signed in to access this page.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Profile</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* User Profile Card */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader className="items-center">
              <div className="relative">
                <img 
                  src={user.imageUrl} 
                  alt={user.fullName || 'User'} 
                  className="w-24 h-24 rounded-full object-cover border-4 border-white shadow"
                />
              </div>
              <CardTitle className="mt-4">{user.fullName || `${user.firstName || ''} ${user.lastName || ''}`.trim()}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-muted-foreground mr-2" />
                <span>{user.primaryEmailAddress?.emailAddress}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="h-5 w-5 text-muted-foreground mr-2" />
                <span>Member since {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Unknown'}</span>
              </div>
              <div className="flex items-center">
                <User className="h-5 w-5 text-muted-foreground mr-2" />
                <Badge variant="outline">Customer</Badge>
              </div>
              
              <Button variant="outline" className="w-full mt-4">
                <Edit3 className="h-4 w-4 mr-2" />
                Edit Profile
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Order History */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Order History</CardTitle>
                <Badge variant="outline">{orders.length} orders</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {orders.length > 0 ? (
                  orders.map((order) => (
                    <div key={order.id} className="border-b pb-6 last:border-0 last:pb-0">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                        <div>
                          <h3 className="font-semibold">Order #{order.id}</h3>
                          <p className="text-sm text-muted-foreground">
                            Placed on {new Date(order.created_at).toLocaleDateString()}
                          </p>
                        </div>
                        <Badge className={`mt-2 sm:mt-0 ${
                          order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                          order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                          order.status === 'processing' ? 'bg-yellow-100 text-yellow-800' :
                          order.status === 'pending_payment' ? 'bg-orange-100 text-orange-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {order.status.replace('_', ' ')}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Total</p>
                          <p className="font-medium">${order.total_amount.toFixed(2)}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Status</p>
                          <p className="font-medium capitalize">{order.status.replace('_', ' ')}</p>
                        </div>
                        
                        {order.tracking_number && (
                          <div className="col-span-2">
                            <p className="text-muted-foreground">Tracking Number</p>
                            <p className="font-medium">{order.tracking_number}</p>
                          </div>
                        )}
                      </div>
                      
                      <div className="mt-4 flex justify-end">
                        <Button variant="outline" size="sm">
                          <Package className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-lg font-medium mb-2">No orders yet</h3>
                    <p className="text-muted-foreground mb-4">
                      You haven't placed any orders yet. Start shopping to see your order history here.
                    </p>
                    <Button>
                      Start Shopping
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}